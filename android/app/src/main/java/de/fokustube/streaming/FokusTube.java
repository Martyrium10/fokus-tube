package de.fokustube.streaming;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.IntentSender;
import android.content.pm.ActivityInfo;
import android.graphics.Bitmap;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Bundle;
import android.os.Message;
import android.os.SystemClock;
import android.util.Log;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.CookieManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.webkit.JavaScriptReplyProxy;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.api.ApiException;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Zeigt Fokus-Tube als eigene App, ohne Browser. Die Seite kommt von GitHub Pages,
 * deshalb gelten Änderungen an der Seite auch hier, ohne neue Installation.
 */
public class FokusTube extends Activity {
    private static final Uri SEITE = Uri.parse(BuildConfig.ADRESSE);
    private static final String YOUTUBE = "com.google.android.youtube";
    private static final int GOOGLE = 1;
    private static final int DATEI = 2;
    /** War die App so lange im Hintergrund, lädt sie die Seite neu (neue Version?) */
    private static final long NEU_LADEN_MS = 6L * 60 * 60 * 1000;

    private final ExecutorService hintergrund = Executors.newSingleThreadExecutor();
    private FrameLayout rahmen;
    private WebView web;
    private View keinNetz;
    private boolean ladefehler;
    private View vollbild;
    private WebChromeClient.CustomViewCallback vollbildEnde;
    private long verlassenUm;
    private long absturzUm = -60_000;
    /** Die Seite wartet auf die Google-Anmeldung */
    private JavaScriptReplyProxy antwortAn;
    private int antwortNr;
    /** Inhalt, der gerade als Datei gespeichert werden soll */
    private String dateiText;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        rahmen = new FrameLayout(this);
        rahmen.setBackgroundColor(0xFF030023);
        // Platz für Statusleiste, Kamera, Navigation und Tastatur. Im Vollbild nicht.
        rahmen.setOnApplyWindowInsetsListener((v, i) -> {
            Insets r = vollbild != null ? Insets.NONE : i.getInsets(
                    WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()
                            | WindowInsets.Type.ime());
            v.setPadding(r.left, r.top, r.right, r.bottom);
            return WindowInsets.CONSUMED;
        });
        setContentView(rahmen);
        webBauen(true);
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void webBauen(boolean laden) {
        web = new WebView(this);
        web.setBackgroundColor(0xFF030023);
        WebSettings e = web.getSettings();
        e.setJavaScriptEnabled(true);
        e.setDomStorageEnabled(true);
        e.setMediaPlaybackRequiresUserGesture(false);
        e.setSupportMultipleWindows(true); // sonst ersetzt „auf YouTube öffnen“ die Seite
        e.setAllowFileAccess(false);
        e.setAllowContentAccess(false);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true); // YouTube-Player
        web.setWebViewClient(new Seite());
        web.setWebChromeClient(new Fenster());
        // Nur Fokus-Tube selbst darf mit der App reden, nicht der YouTube-Player
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            String herkunft = SEITE.getScheme() + "://" + SEITE.getEncodedAuthority();
            WebViewCompat.addWebMessageListener(web, "FokusApp",
                    Collections.singleton(herkunft), (ansicht, nachricht, von, hauptseite, antwort) -> {
                        if (hauptseite) {
                            frage(nachricht.getData(), antwort);
                        }
                    });
        }
        rahmen.addView(web, 0);
        if (laden) {
            web.loadUrl(BuildConfig.ADRESSE);
        }
    }

    private static boolean gehoertZurSeite(Uri u) {
        return SEITE.getScheme().equals(u.getScheme())
                && SEITE.getEncodedAuthority().equals(u.getEncodedAuthority())
                && u.getPath() != null && u.getPath().startsWith(SEITE.getPath());
    }

    /** YouTube-App, Browser usw. */
    private void draussenOeffnen(Uri u) {
        if (!"https".equals(u.getScheme()) && !"http".equals(u.getScheme())) {
            return;
        }
        String host = u.getHost() == null ? "" : u.getHost();
        if (host.equals("youtu.be") || host.equals("youtube.com") || host.endsWith(".youtube.com")) {
            try { // direkt die YouTube-App, auch wenn sonst der Browser solche Links öffnet
                startActivity(new Intent(Intent.ACTION_VIEW, u).setPackage(YOUTUBE));
                return;
            } catch (ActivityNotFoundException keineYoutubeApp) {
                Log.i("FokusTube", "YouTube-App fehlt, nehme den Browser");
            }
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (ActivityNotFoundException keine) {
            Toast.makeText(this, "Keine App zum Öffnen gefunden", Toast.LENGTH_LONG).show();
        }
    }

    private class Seite extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (!r.isForMainFrame() || gehoertZurSeite(r.getUrl())) {
                return false;
            }
            draussenOeffnen(r.getUrl());
            return true;
        }

        @Override
        public void onPageStarted(WebView v, String adresse, Bitmap symbol) {
            ladefehler = false;
        }

        @Override
        public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError fehler) {
            if (r.isForMainFrame()) {
                ladefehler = true;
                keinNetzZeigen(String.valueOf(fehler.getDescription()));
            }
        }

        @Override
        public void onPageFinished(WebView v, String adresse) {
            if (!ladefehler && keinNetz != null) {
                rahmen.removeView(keinNetz);
                keinNetz = null;
            }
        }

        /** Android hat den Seiten-Prozess beendet: neu aufbauen statt abstürzen */
        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail grund) {
            vollbildBeenden();
            rahmen.removeView(web);
            web.destroy();
            boolean schonWieder = SystemClock.elapsedRealtime() - absturzUm < 60_000;
            absturzUm = SystemClock.elapsedRealtime();
            webBauen(!schonWieder);
            if (schonWieder) { // nicht endlos abstürzen und neu laden
                keinNetzZeigen("Die Seite ist zweimal kurz nacheinander abgestürzt.");
            }
            return true;
        }
    }

    private class Fenster extends WebChromeClient {
        /** window.open und Links im YouTube-Player: in der passenden App öffnen */
        @Override
        public boolean onCreateWindow(WebView v, boolean dialog, boolean getippt, Message ziel) {
            if (!getippt) {
                return false;
            }
            WebView neu = new WebView(FokusTube.this);
            neu.setWebViewClient(new WebViewClient() {
                private boolean fertig;

                @Override
                public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                    if (!fertig) {
                        fertig = true;
                        draussenOeffnen(r.getUrl());
                        w.post(w::destroy);
                    }
                    return true;
                }
            });
            ((WebView.WebViewTransport) ziel.obj).setWebView(neu);
            ziel.sendToTarget();
            return true;
        }

        @Override
        public void onShowCustomView(View ansicht, CustomViewCallback ende) {
            if (vollbild != null) {
                ende.onCustomViewHidden();
                return;
            }
            vollbild = ansicht;
            vollbildEnde = ende;
            vollbild.setBackgroundColor(0xFF000000);
            vollbild.setKeepScreenOn(true);
            rahmen.addView(vollbild);
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
            WindowInsetsController leisten = getWindow().getInsetsController();
            leisten.setSystemBarsBehavior(
                    WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            leisten.hide(WindowInsets.Type.systemBars());
            rahmen.requestApplyInsets();
        }

        @Override
        public void onHideCustomView() {
            vollbildBeenden();
        }
    }

    private void vollbildBeenden() {
        if (vollbild == null) {
            return;
        }
        rahmen.removeView(vollbild);
        vollbild = null;
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        getWindow().getInsetsController().show(WindowInsets.Type.systemBars());
        rahmen.requestApplyInsets();
        vollbildEnde.onCustomViewHidden();
        vollbildEnde = null;
    }

    private void keinNetzZeigen(String grund) {
        if (keinNetz != null) {
            rahmen.removeView(keinNetz);
        }
        LinearLayout seite = new LinearLayout(this);
        seite.setOrientation(LinearLayout.VERTICAL);
        seite.setGravity(android.view.Gravity.CENTER);
        seite.setBackgroundColor(0xFF030023);
        TextView t = new TextView(this);
        t.setTextColor(0xFFFFFFFF);
        t.setTextSize(17);
        t.setGravity(android.view.Gravity.CENTER);
        t.setPadding(48, 0, 48, 32);
        t.setText("Fokus-Tube lässt sich gerade nicht laden.\nIst das Internet an?\n\n" + grund);
        Button k = new Button(this);
        k.setAllCaps(false);
        k.setText("Noch einmal versuchen");
        k.setOnClickListener(x -> web.loadUrl(BuildConfig.ADRESSE));
        seite.addView(t);
        seite.addView(k, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT));
        keinNetz = seite;
        rahmen.addView(keinNetz, 1);
    }

    // ----- Fragen der Seite (window.FokusApp in app.js) -----

    private void frage(String text, JavaScriptReplyProxy antwort) {
        try {
            JSONObject f = new JSONObject(text);
            int nr = f.optInt("nr");
            switch (f.optString("aktion")) {
                case "zugang":
                    zugangHolen(antwort, nr,
                            f.isNull("abgelehnt") ? null : f.optString("abgelehnt"));
                    break;
                case "koppeln":
                    anmelden(antwort, nr);
                    break;
                case "tracker":
                    startActivity(new Intent(this, Startseite.class));
                    break;
                case "datei":
                    dateiSpeichern(f.getString("name"), f.getString("text"));
                    break;
                default:
            }
        } catch (JSONException kaputt) {
            Log.w("FokusTube", "Frage nicht lesbar", kaputt);
        }
    }

    private void zugangHolen(JavaScriptReplyProxy antwort, int nr, String abgelehnt) {
        hintergrund.execute(() -> {
            JSONObject a = new JSONObject();
            try {
                try {
                    Zugang z = Zugang.holen(getApplicationContext(), abgelehnt);
                    a.put("token", z.token).put("sekunden", z.sekunden);
                } catch (Zugang.BestaetigungNoetig e) {
                    a.put("fehler", "neu-koppeln");
                } catch (Exception e) {
                    a.put("fehler", "nicht-erreichbar").put("grund", grund(e));
                }
            } catch (JSONException nie) {
                throw new IllegalStateException(nie);
            }
            runOnUiThread(() -> antworten(antwort, nr, a));
        });
    }

    private static String grund(Exception e) {
        Throwable t = e.getCause() != null ? e.getCause() : e;
        return String.valueOf(t.getMessage());
    }

    private static void antworten(JavaScriptReplyProxy an, int nr, JSONObject a) {
        try {
            an.postMessage(a.put("nr", nr).toString());
        } catch (JSONException nie) {
            throw new IllegalStateException(nie);
        }
    }

    private void anmelden(JavaScriptReplyProxy antwort, int nr) {
        antwortAn = antwort;
        antwortNr = nr;
        Identity.getAuthorizationClient(this).authorize(Zugang.anfrage())
                .addOnSuccessListener(this, r -> {
                    if (!r.hasResolution()) {
                        angemeldet();
                        return;
                    }
                    try {
                        startIntentSenderForResult(r.getPendingIntent().getIntentSender(),
                                GOOGLE, null, 0, 0, 0);
                    } catch (IntentSender.SendIntentException e) {
                        anmeldungGescheitert(e);
                    }
                })
                .addOnFailureListener(this, this::anmeldungGescheitert);
    }

    private void angemeldet() {
        Uebergabe.planen(this, true); // der Tracker benutzt dieselbe Anmeldung
        if (antwortAn != null) {
            zugangHolen(antwortAn, antwortNr, null);
            antwortAn = null;
        }
    }

    private void anmeldungGescheitert(Exception e) {
        Log.w("FokusTube", "Google-Anmeldung", e);
        if (antwortAn == null) {
            return;
        }
        try {
            antworten(antwortAn, antwortNr, new JSONObject()
                    .put("fehler", "anmeldung").put("grund", grund(e)));
        } catch (JSONException nie) {
            throw new IllegalStateException(nie);
        }
        antwortAn = null;
    }

    /** „Daten herunterladen“ in der Statistik: du suchst aus, wohin */
    private void dateiSpeichern(String name, String text) {
        dateiText = text;
        startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE)
                .setType("application/json")
                .putExtra(Intent.EXTRA_TITLE, name), DATEI);
    }

    @Override
    protected void onActivityResult(int anfrage, int ergebnis, Intent daten) {
        super.onActivityResult(anfrage, ergebnis, daten);
        if (anfrage == GOOGLE) {
            try {
                Identity.getAuthorizationClient(this).getAuthorizationResultFromIntent(daten);
                angemeldet();
            } catch (ApiException e) {
                anmeldungGescheitert(e);
            }
        } else if (anfrage == DATEI && dateiText != null) {
            String text = dateiText;
            dateiText = null;
            if (ergebnis != RESULT_OK || daten == null || daten.getData() == null) {
                return;
            }
            try (OutputStream aus = getContentResolver().openOutputStream(daten.getData())) {
                aus.write(text.getBytes(StandardCharsets.UTF_8));
                Toast.makeText(this, "Gespeichert", Toast.LENGTH_SHORT).show();
            } catch (Exception e) {
                Toast.makeText(this, "Speichern hat nicht geklappt", Toast.LENGTH_LONG).show();
            }
        }
    }

    // ----- Lebenslauf -----

    @Override
    protected void onStart() {
        super.onStart();
        Wach.starten(this); // Tracker zählt mit, sobald der Zugriff erlaubt ist
        web.onResume();
        if (verlassenUm > 0 && SystemClock.elapsedRealtime() - verlassenUm > NEU_LADEN_MS) {
            web.reload();
        }
        verlassenUm = 0;
    }

    @Override
    protected void onStop() {
        verlassenUm = SystemClock.elapsedRealtime();
        web.onPause();
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        hintergrund.shutdown();
        rahmen.removeAllViews();
        web.destroy();
        super.onDestroy();
    }

    /** Zurück: erst raus aus dem Vollbild, sonst App nur verstecken (Video bleibt geladen) */
    @Override
    public void onBackPressed() {
        if (vollbild != null) {
            vollbildBeenden();
        } else {
            moveTaskToBack(true);
        }
    }
}
