package de.fokustube.streaming;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.AtomicFile;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayDeque;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.TreeMap;

/** Die Messung und die Datei dazu. Alles läuft im Haupt-Thread. */
class Speicher {
    static final String NEU_VERBINDEN = "Bitte mit Google verbinden";
    private static final long AUFHEBEN_MS = 60L * 24 * 60 * 60 * 1000;
    private static Speicher einziger;

    final Messung messung = new Messung();
    /** Was die Apps gerade melden (nur zur Anzeige) */
    final TreeMap<String, String> jetzt = new TreeMap<>();
    /** Die letzten Zustandswechsel je App, nur für den Bericht (nicht gespeichert) */
    private final TreeMap<String, ArrayDeque<String>> protokoll = new TreeMap<>();
    private final Map<Integer, String> letzterZustand = new HashMap<>();
    boolean verbunden;
    /** Zählt hoch, sobald es etwas Neues für Drive gibt */
    int aenderungen;
    private int uebergeben;
    private long letzteSumme;
    private final SharedPreferences notiz;
    private final AtomicFile datei;

    static Speicher holen(Context c) {
        if (einziger == null) {
            einziger = new Speicher(c.getApplicationContext());
        }
        return einziger;
    }

    private Speicher(Context c) {
        notiz = c.getSharedPreferences("uebergabe", Context.MODE_PRIVATE);
        datei = new AtomicFile(new File(c.getFilesDir(), "messung.json"));
        if (!datei.getBaseFile().exists()) {
            return;
        }
        try {
            JSONArray liste = new JSONArray(new String(datei.readFully(), StandardCharsets.UTF_8));
            for (int i = 0; i < liste.length(); i++) {
                JSONObject o = liste.getJSONObject(i);
                Messung.Eintrag e = new Messung.Eintrag();
                e.app = o.getString("app");
                e.titel = o.getString("titel");
                e.untertitel = o.getString("untertitel");
                e.start = o.getLong("start");
                e.ende = o.getLong("ende");
                e.gespielt = o.getLong("gespielt");
                e.laenge = o.getLong("laenge");
                e.position = o.getLong("position");
                e.rohdaten = o.getString("rohdaten");
                if (e.gespielt > 0) {
                    messung.eintraege.add(e);
                }
            }
        } catch (Exception fehler) {
            Log.w("Streaming", "Datei nicht lesbar", fehler);
        }
        letzteSumme = summe();
        if (notiz.getBoolean("offen", true) && !messung.eintraege.isEmpty()) {
            aenderungen = 1;
        }
    }

    void protokoll(String app, int sitzung, Messung.Beobachtung b) {
        String neu = b.zustand + " " + b.angaben + " " + b.schlange + " " + b.titel;
        if (neu.equals(letzterZustand.put(sitzung, neu))) {
            return;
        }
        protokollZeile(Dienste.name(app), "Sitzung " + Integer.toHexString(sitzung) + ", Zustand " + b.zustand
                + ", Stelle " + dauer(b.position)
                + ", Angaben " + b.angaben + ", Warteschlange " + b.schlange
                + (b.titel.isEmpty() ? ", ohne Titel" : ""));
    }

    void protokollZeile(String name, String text) {
        ArrayDeque<String> zeilen = protokoll.computeIfAbsent(name, x -> new ArrayDeque<>());
        zeilen.add(new SimpleDateFormat("dd.MM. HH:mm:ss", Locale.GERMANY).format(new Date())
                + " " + text);
        if (zeilen.size() > 30) {
            zeilen.remove();
        }
    }

    /** Übernimmt nachgetragene Zeiten und liefert die Anzahl der neuen Einträge. */
    int nachtragen(List<Messung.Eintrag> neue) {
        int anzahl = 0;
        for (Messung.Eintrag e : neue) {
            if (messung.nachtragen(e)) {
                anzahl++;
            }
        }
        sichern();
        return anzahl;
    }

    private long summe() {
        long summe = 0;
        for (Messung.Eintrag e : messung.eintraege) {
            summe += e.gespielt;
        }
        return summe;
    }

    boolean offen() {
        return aenderungen != uebergeben;
    }

    String fehler() {
        return notiz.getString("fehler", NEU_VERBINDEN);
    }

    long zuletztUebergeben() {
        return notiz.getLong("zuletzt", 0);
    }

    /** stand = was übergeben wurde (-1 = nicht geklappt), fehler = null wenn alles gut ist */
    void uebergabeFertig(int stand, String fehler) {
        SharedPreferences.Editor e = notiz.edit().putString("fehler", fehler == null ? "" : fehler);
        if (stand >= 0) {
            uebergeben = stand;
            e.putLong("zuletzt", System.currentTimeMillis()).putBoolean("offen", offen());
            // Älteres liegt in Drive und muss nicht mehr aufs Handy
            if (!offen()) {
                long grenze = System.currentTimeMillis() - AUFHEBEN_MS;
                messung.eintraege.removeIf(x -> x.ende < grenze);
                sichern();
            }
        }
        e.apply();
    }

    void sichern() {
        long summe = summe();
        if (summe > letzteSumme) {
            aenderungen++;
            notiz.edit().putBoolean("offen", true).apply();
        }
        letzteSumme = summe;
        FileOutputStream aus = null;
        try {
            JSONArray liste = new JSONArray();
            for (Messung.Eintrag e : messung.eintraege) {
                liste.put(new JSONObject()
                        .put("app", e.app)
                        .put("titel", e.titel)
                        .put("untertitel", e.untertitel)
                        .put("start", e.start)
                        .put("ende", e.ende)
                        .put("gespielt", e.gespielt)
                        .put("laenge", e.laenge)
                        .put("position", e.position)
                        .put("rohdaten", e.rohdaten));
            }
            aus = datei.startWrite();
            aus.write(liste.toString().getBytes(StandardCharsets.UTF_8));
            datei.finishWrite(aus);
        } catch (Exception fehler) {
            datei.failWrite(aus);
            Log.w("Streaming", "Speichern fehlgeschlagen", fehler);
        }
    }

    static String dauer(long ms) {
        if (ms < 0) return "unbekannt";
        long s = ms / 1000;
        return s >= 3600
                ? String.format(Locale.GERMANY, "%d:%02d:%02d Std.", s / 3600, s / 60 % 60, s % 60)
                : String.format(Locale.GERMANY, "%d:%02d Min.", s / 60, s % 60);
    }

    String bericht(boolean mitRohdaten) {
        SimpleDateFormat zeit = new SimpleDateFormat("dd.MM. HH:mm", Locale.GERMANY);
        StringBuilder t = new StringBuilder();
        for (int i = messung.eintraege.size() - 1; i >= 0; i--) {
            Messung.Eintrag e = messung.eintraege.get(i);
            t.append(Dienste.name(e.app)).append(" · ").append(zeit.format(new Date(e.start)))
                    .append("\nTitel: ").append(e.titel.isEmpty() ? "nicht gemeldet" : e.titel);
            if (!e.untertitel.isEmpty()) {
                t.append("\nZusatz: ").append(e.untertitel);
            }
            t.append("\nAbgespielt: ").append(dauer(e.gespielt))
                    .append("\nLänge: ").append(dauer(e.laenge))
                    .append("\nStelle: ").append(dauer(e.position));
            if (mitRohdaten) {
                t.append("\nPaket: ").append(e.app).append("\n").append(e.rohdaten);
            }
            t.append("\n\n");
        }
        if (mitRohdaten) {
            for (Map.Entry<String, ArrayDeque<String>> p : protokoll.entrySet()) {
                t.append("Protokoll ").append(p.getKey()).append("\n")
                        .append(String.join("\n", p.getValue())).append("\n\n");
            }
        }
        return t.toString().trim();
    }
}
