package de.fokustube.streaming;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/** Rechnet aus einzelnen Beobachtungen die Abspielzeit aus. Ohne Android, damit testbar. */
class Messung {
    static final long NEUER_EINTRAG_NACH_MS = 10 * 60 * 1000;

    static class Eintrag {
        String app;
        String titel = "";
        String untertitel = "";
        long start;
        long ende;
        long gespielt;
        long laenge = -1;
        long position = -1;
        String rohdaten = "";
    }

    static class Beobachtung {
        int zustand = -1;
        boolean spielt;
        String titel = "";
        String untertitel = "";
        long laenge = -1;
        long position = -1;
        /** Anzahl der Metadaten und der Titel in der Warteschlange, nur für den Bericht */
        int angaben;
        int schlange;
        String rohdaten = "";
    }

    private static class Stand {
        boolean spielte;
        long zuletzt;
        Eintrag eintrag;
    }

    final List<Eintrag> eintraege = new ArrayList<>();
    private final Map<String, Stand> staende = new HashMap<>();

    /**
     * @param laufzeit Zeit seit Gerätestart (läuft immer gleichmäßig)
     * @param uhrzeit  normale Uhrzeit
     * @param b        was die App gerade meldet, oder null, wenn sie nichts mehr meldet
     */
    void melden(String app, long laufzeit, long uhrzeit, Beobachtung b) {
        Stand s = staende.get(app);
        if (s == null) {
            s = new Stand();
            // Nach einem Neustart der App den letzten Eintrag fortsetzen
            for (Eintrag e : eintraege) {
                if (e.app.equals(app) && uhrzeit - e.ende <= NEUER_EINTRAG_NACH_MS) {
                    s.eintrag = e;
                }
            }
            staende.put(app, s);
        }
        // Die Zeit seit der letzten Beobachtung gehört noch zum alten Eintrag
        if (s.spielte && s.eintrag != null) {
            s.eintrag.gespielt += Math.max(0, laufzeit - s.zuletzt);
            s.eintrag.ende = uhrzeit;
        }
        s.zuletzt = laufzeit;
        s.spielte = b != null && b.spielt;
        if (b == null) {
            return;
        }

        Eintrag e = s.eintrag;
        boolean andererTitel = e != null && !e.titel.isEmpty() && !b.titel.isEmpty()
                && !(e.titel.equals(b.titel) && Objects.equals(e.untertitel, b.untertitel));
        boolean langePause = e != null && b.spielt
                && uhrzeit - e.ende > NEUER_EINTRAG_NACH_MS;
        if (e == null || andererTitel || langePause) {
            if (!b.spielt) {
                s.eintrag = null;
                return; // erst eintragen, wenn wirklich etwas läuft
            }
            e = new Eintrag();
            e.app = app;
            e.start = uhrzeit;
            e.ende = uhrzeit;
            s.eintrag = e;
            eintraege.add(e);
        }
        if (!b.titel.isEmpty()) {
            e.titel = b.titel;
            e.untertitel = b.untertitel;
        }
        if (b.laenge > 0) {
            e.laenge = b.laenge;
        }
        if (b.position >= 0) {
            e.position = b.position;
        }
        if (!b.rohdaten.isEmpty()) {
            e.rohdaten = b.rohdaten;
        }
    }

    /**
     * Wie melden, aber für einen Zeitpunkt in der Vergangenheit.
     *
     * @return false, wenn danach schon etwas anderes beobachtet wurde
     */
    boolean nachholen(String app, long laufzeit, long uhrzeit, Beobachtung b) {
        Stand s = staende.get(app);
        if (s != null && laufzeit <= s.zuletzt) {
            return false;
        }
        melden(app, laufzeit, uhrzeit, b);
        return true;
    }

    /**
     * Trägt eine Zeit nach, die nicht gemessen wurde.
     *
     * @return false, wenn sich die Zeit mit einem Eintrag derselben App überschneidet
     */
    boolean nachtragen(Eintrag neu) {
        for (Eintrag e : eintraege) {
            if (e.app.equals(neu.app) && neu.start < e.ende && e.start < neu.ende) {
                return false;
            }
        }
        eintraege.add(neu);
        eintraege.sort((a, b) -> Long.compare(a.start, b.start));
        return true;
    }

    boolean spieltEtwas() {
        for (Stand s : staende.values()) {
            if (s.spielte) {
                return true;
            }
        }
        return false;
    }

}
