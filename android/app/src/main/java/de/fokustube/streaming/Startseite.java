package de.fokustube.streaming;

import android.app.Activity;
import android.app.ActivityManager;
import android.app.AlertDialog;
import android.app.ApplicationExitInfo;
import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ComponentName;
import android.content.Intent;
import android.content.IntentSender;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.util.Base64;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.api.ApiException;

import org.json.JSONArray;
import org.json.JSONException;

import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.Map;

public class Startseite extends Activity {
    private static final int GOOGLE = 1;

    private final Handler takt = new Handler(Looper.getMainLooper());
    private final Runnable anzeigen = this::anzeigen;
    private Speicher speicher;
    private TextView status;
    private TextView liste;
    private Button zugriff;
    private Button google;
    private AlertDialog rueckfrage;
    /** Kennzahl des Nachtrags, über den schon entschieden ist */
    private int beantwortet;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        speicher = Speicher.holen(this);

        LinearLayout seite = new LinearLayout(this);
        seite.setOrientation(LinearLayout.VERTICAL);
        int rand = (int) (20 * getResources().getDisplayMetrics().density);
        seite.setPadding(rand, rand, rand, rand);

        text(seite, 24).setText("Streaming-Tracker");
        status = text(seite, 16);
        zugriff = knopf(seite, "Zugriff erlauben", this::zugriffOeffnen);
        google = knopf(seite, "Mit Google verbinden", this::verbinden);
        knopf(seite, "Bericht kopieren", this::kopieren);
        liste = text(seite, 15);
        liste.setTextIsSelectable(true);

        ScrollView rolle = new ScrollView(this);
        rolle.setFitsSystemWindows(true);
        rolle.addView(seite);
        setContentView(rolle);

        // Android baut die Seite manchmal neu auf (Drehen, Rückkehr). Dann
        // erscheint die Rückfrage wieder, bis sie beantwortet ist.
        beantwortet = b == null ? 0 : b.getInt("beantwortet");
        nachtragPruefen(getIntent());
    }

    /** Die App war schon offen */
    @Override
    protected void onNewIntent(Intent neu) {
        super.onNewIntent(neu);
        setIntent(neu);
        beantwortet = 0;
        nachtragPruefen(neu);
    }

    @Override
    protected void onSaveInstanceState(Bundle b) {
        super.onSaveInstanceState(b);
        b.putInt("beantwortet", beantwortet);
    }

    @Override
    protected void onDestroy() {
        if (rueckfrage != null) {
            rueckfrage.dismiss();
        }
        super.onDestroy();
    }

    private void nachtragPruefen(Intent start) {
        String nachtrag = start.getStringExtra("nachtrag");
        if (nachtrag != null && nachtrag.hashCode() != beantwortet) {
            nachtragen(nachtrag);
        }
    }

    /**
     * Zeiten nachtragen, die vor der Messung lagen. Kommt per USB vom PC:
     * adb shell am start -n de.fokustube.streaming/.Startseite --es nachtrag BASE64
     * Inhalt: [[Paketname, Start, Ende, Titel, Zusatz, gespielt], …], Zeiten in Millisekunden
     */
    private void nachtragen(String base64) {
        List<Messung.Eintrag> neue = new ArrayList<>();
        long summe = 0;
        try {
            JSONArray liste = new JSONArray(new String(
                    Base64.decode(base64, Base64.URL_SAFE), StandardCharsets.UTF_8));
            for (int i = 0; i < liste.length(); i++) {
                JSONArray z = liste.getJSONArray(i);
                Messung.Eintrag e = new Messung.Eintrag();
                e.app = z.getString(0);
                e.start = z.getLong(1);
                e.ende = z.getLong(2);
                e.gespielt = z.getLong(5);
                e.titel = z.optString(3);
                e.untertitel = z.optString(4);
                e.rohdaten = "nachgetragen";
                if (Dienste.name(e.app) == null || e.gespielt <= 0
                        || e.gespielt > e.ende - e.start
                        || e.ende > System.currentTimeMillis()) {
                    throw new JSONException("Zeile " + (i + 1) + " passt nicht");
                }
                summe += e.gespielt;
                neue.add(e);
            }
        } catch (JSONException | IllegalArgumentException fehler) {
            Toast.makeText(this, "Nachtrag nicht lesbar", Toast.LENGTH_LONG).show();
            return;
        }
        if (rueckfrage != null) {
            rueckfrage.dismiss();
        }
        rueckfrage = new AlertDialog.Builder(this)
                .setTitle("Zeiten nachtragen?")
                .setMessage(neue.size() + " Einträge, zusammen " + Speicher.dauer(summe)
                        + "\nSchon gemessene Zeiten werden nicht doppelt gezählt.")
                .setPositiveButton("Nachtragen", (d, w) -> {
                    beantwortet = base64.hashCode();
                    int anzahl = speicher.nachtragen(neue);
                    if (speicher.offen()) {
                        Uebergabe.planen(this, true);
                    }
                    Toast.makeText(this, anzahl + " Einträge nachgetragen",
                            Toast.LENGTH_LONG).show();
                })
                .setNegativeButton("Abbrechen",
                        (d, w) -> beantwortet = base64.hashCode())
                .setCancelable(false)
                .show();
    }

    private TextView text(LinearLayout seite, int groesse) {
        TextView t = new TextView(this);
        t.setTextSize(groesse);
        t.setTextColor(0xFFFFFFFF);
        t.setPadding(0, 0, 0, 24);
        seite.addView(t);
        return t;
    }

    private Button knopf(LinearLayout seite, String name, Runnable aktion) {
        Button k = new Button(this);
        k.setText(name);
        k.setAllCaps(false);
        k.setOnClickListener(v -> aktion.run());
        seite.addView(k);
        return k;
    }

    @Override
    protected void onResume() {
        super.onResume();
        Wach.starten(this);
        // Erst wartende Meldungen ankommen lassen, sie kennen die richtige Zeit
        takt.postDelayed(Lauscher::nachrechnen, 500);
        anzeigen();
    }

    @Override
    protected void onPause() {
        takt.removeCallbacks(anzeigen);
        super.onPause();
    }

    private boolean erlaubt() {
        return getSystemService(NotificationManager.class)
                .isNotificationListenerAccessGranted(new ComponentName(this, Lauscher.class));
    }

    private void anzeigen() {
        boolean ok = erlaubt();
        zugriff.setVisibility(ok ? android.view.View.GONE : android.view.View.VISIBLE);
        StringBuilder t = new StringBuilder();
        if (!ok) {
            t.append("❌ Zugriff fehlt noch. Tippe auf „Zugriff erlauben“.");
        } else if (!speicher.verbunden) {
            t.append("⏳ Zugriff erlaubt, Verbindung wird aufgebaut …");
        } else {
            t.append("✅ Zählt mit, sobald du etwas schaust.");
            for (Map.Entry<String, String> e : speicher.jetzt.entrySet()) {
                t.append("\n").append(e.getKey()).append(": ").append(e.getValue());
            }
        }
        String fehler = speicher.fehler();
        if (!fehler.isEmpty()) {
            t.append("\n\n❌ Google Drive: ").append(fehler);
        } else if (speicher.zuletztUebergeben() > 0) {
            t.append("\n\n✅ Google Drive: zuletzt übergeben ")
                    .append(new SimpleDateFormat("dd.MM. HH:mm", Locale.GERMANY)
                            .format(new Date(speicher.zuletztUebergeben())));
        }
        google.setText(fehler.isEmpty() ? "Jetzt übergeben" : "Mit Google verbinden");
        setzen(status, t.toString());
        String bericht = speicher.bericht(false);
        setzen(liste, bericht.isEmpty() ? "Noch nichts gemessen." : bericht);
        takt.removeCallbacks(anzeigen);
        takt.postDelayed(anzeigen, 1000);
    }

    private static void setzen(TextView t, String neu) {
        if (!neu.contentEquals(t.getText())) {
            t.setText(neu);
        }
    }

    private void zugriffOeffnen() {
        Intent genau = new Intent(Settings.ACTION_NOTIFICATION_LISTENER_DETAIL_SETTINGS)
                .putExtra(Settings.EXTRA_NOTIFICATION_LISTENER_COMPONENT_NAME,
                        new ComponentName(this, Lauscher.class).flattenToString());
        try {
            startActivity(genau);
        } catch (ActivityNotFoundException | SecurityException e) {
            startActivity(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS));
        }
    }

    private void verbinden() {
        Identity.getAuthorizationClient(this).authorize(Zugang.anfrage())
                .addOnSuccessListener(this, r -> {
                    if (!r.hasResolution()) {
                        verbunden();
                        return;
                    }
                    try {
                        startIntentSenderForResult(r.getPendingIntent().getIntentSender(),
                                GOOGLE, null, 0, 0, 0);
                    } catch (IntentSender.SendIntentException e) {
                        googleFehler(e);
                    }
                })
                .addOnFailureListener(this, this::googleFehler);
    }

    @Override
    protected void onActivityResult(int anfrage, int ergebnis, Intent daten) {
        super.onActivityResult(anfrage, ergebnis, daten);
        if (anfrage != GOOGLE) {
            return;
        }
        try {
            Identity.getAuthorizationClient(this).getAuthorizationResultFromIntent(daten);
            verbunden();
        } catch (ApiException e) {
            googleFehler(e);
        }
    }

    private void verbunden() {
        Lauscher.nachrechnen();
        Uebergabe.planen(this, true);
        Toast.makeText(this, "Verbunden, übergebe …", Toast.LENGTH_SHORT).show();
    }

    private void googleFehler(Exception e) {
        speicher.uebergabeFertig(-1, "Verbinden hat nicht geklappt (" + e.getMessage() + ")");
        anzeigen();
    }

    /** Warum Android die App zuletzt beendet hat (Absturz, Speicher, Update …) */
    private String beendet() {
        StringBuilder t = new StringBuilder();
        SimpleDateFormat zeit = new SimpleDateFormat("dd.MM. HH:mm:ss", Locale.GERMANY);
        for (ApplicationExitInfo i : getSystemService(ActivityManager.class)
                .getHistoricalProcessExitReasons(null, 0, 5)) {
            t.append("\n").append(zeit.format(new Date(i.getTimestamp())))
                    .append(" Grund ").append(i.getReason())
                    .append(" ").append(i.getDescription());
        }
        return t.length() == 0 ? "" : "\n\nApp beendet" + t;
    }

    private void kopieren() {
        Lauscher.nachrechnen();
        String kopf = "Fokus-Tube " + BuildConfig.VERSION_NAME + ", Android " + Build.VERSION.RELEASE
                + ", " + Build.MODEL + ", Zugriff: " + (erlaubt() ? "ja" : "nein")
                + ", verbunden: " + (speicher.verbunden ? "ja" : "nein") + "\n\n";
        String inhalt = speicher.bericht(true) + beendet();
        getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText(
                "Streaming-Tracker", kopf + (inhalt.isEmpty() ? "Nichts gemessen." : inhalt)));
        Toast.makeText(this, "Bericht kopiert", Toast.LENGTH_SHORT).show();
    }
}
