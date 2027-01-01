package de.fokustube.streaming;

import android.app.NotificationManager;
import android.content.ComponentName;
import android.content.Intent;
import android.media.MediaDescription;
import android.media.MediaMetadata;
import android.media.session.MediaController;
import android.media.session.MediaSession;
import android.media.session.MediaSessionManager;
import android.media.session.PlaybackState;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.service.notification.NotificationListenerService;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Beobachtet, was die Streaming-Apps abspielen (Liste in Dienste). Andere Apps werden übersprungen.
 * Android meldet sich bei Start, Pause und Titelwechsel, die App fragt nicht regelmäßig nach.
 * Benachrichtigungen werden nicht gelesen (siehe disabled_filter_types im Manifest).
 */
public class Lauscher extends NotificationListenerService {
    private static Lauscher aktiv;

    private final Handler haupt = new Handler(Looper.getMainLooper());
    private final Map<MediaSession.Token, MediaController> steuerungen = new HashMap<>();
    private final Map<MediaSession.Token, Meldung> meldungen = new HashMap<>();
    private final Set<String> bekannt = new HashSet<>();
    /** Sitzungen ohne Titel, die schon einmal später nachgelesen wurden */
    private final Set<MediaSession.Token> nachgelesen = new HashSet<>();
    private boolean pruefungGeplant;
    private MediaSessionManager verwaltung;
    private Speicher speicher;

    private class Meldung extends MediaController.Callback {
        private final MediaController quelle;

        Meldung(MediaController quelle) {
            this.quelle = quelle;
        }

        @Override
        public void onPlaybackStateChanged(PlaybackState state) {
            long jetzt = SystemClock.elapsedRealtime();
            long verspaetet = state == null || state.getLastPositionUpdateTime() <= 0
                    ? 0 : jetzt - state.getLastPositionUpdateTime();
            if (verspaetet > 2_000) {
                nachholen(quelle, state, verspaetet);
            }
            gleichPruefen();
        }

        @Override
        public void onMetadataChanged(MediaMetadata metadata) {
            gleichPruefen();
        }

        @Override
        public void onQueueChanged(List<MediaSession.QueueItem> queue) {
            gleichPruefen();
        }

        @Override
        public void onSessionDestroyed() {
            sitzungenHolen();
        }
    }

    private final MediaSessionManager.OnActiveSessionsChangedListener geaendert =
            this::sitzungenSetzen;

    @Override
    public void onListenerConnected() {
        speicher = Speicher.holen(this);
        speicher.verbunden = true;
        aktiv = this;
        verwaltung = getSystemService(MediaSessionManager.class);
        verwaltung.removeOnActiveSessionsChangedListener(geaendert);
        verwaltung.addOnActiveSessionsChangedListener(
                geaendert, new ComponentName(this, Lauscher.class));
        speicher.protokollZeile("App", "zählt mit");
        Wach.starten(this);
        sitzungenHolen();
    }

    @Override
    public void onListenerDisconnected() {
        if (speicher != null) {
            speicher.protokollZeile("App", "von Android getrennt");
        }
        aufhoeren();
        ComponentName ich = new ComponentName(this, Lauscher.class);
        if (getSystemService(NotificationManager.class).isNotificationListenerAccessGranted(ich)) {
            requestRebind(ich);
        } else {
            stopService(new Intent(this, Wach.class));
        }
    }

    @Override
    public void onDestroy() {
        aufhoeren();
        super.onDestroy();
    }

    private void aufhoeren() {
        if (verwaltung == null) {
            return;
        }
        verwaltung.removeOnActiveSessionsChangedListener(geaendert);
        sitzungenSetzen(new ArrayList<>());
        speicher.verbunden = false;
        aktiv = null;
        verwaltung = null;
    }

    private void sitzungenHolen() {
        if (verwaltung == null) {
            return;
        }
        try {
            sitzungenSetzen(verwaltung.getActiveSessions(new ComponentName(this, Lauscher.class)));
        } catch (SecurityException keinZugriff) {
            sitzungenSetzen(new ArrayList<>());
        }
    }

    private void sitzungenSetzen(List<MediaController> neu) {
        Map<MediaSession.Token, MediaController> da = new HashMap<>();
        if (neu != null) {
            for (MediaController m : neu) {
                if (Dienste.name(m.getPackageName()) != null) {
                    da.put(m.getSessionToken(), m);
                }
            }
        }
        for (MediaSession.Token t : new ArrayList<>(steuerungen.keySet())) {
            if (!da.containsKey(t)) {
                steuerungen.remove(t).unregisterCallback(meldungen.remove(t));
                nachgelesen.remove(t);
            }
        }
        for (Map.Entry<MediaSession.Token, MediaController> e : da.entrySet()) {
            if (!steuerungen.containsKey(e.getKey())) {
                Meldung meldung = new Meldung(e.getValue());
                meldungen.put(e.getKey(), meldung);
                e.getValue().registerCallback(meldung, haupt);
                steuerungen.put(e.getKey(), e.getValue());
            }
        }
        pruefen();
    }

    /**
     * Eine Meldung kam zu spät an, zum Beispiel weil Android die App eingefroren hatte.
     * Sie zählt ab dem Zeitpunkt, den die Streaming-App selbst dazu nennt.
     */
    private void nachholen(MediaController m, PlaybackState zustand, long verspaetet) {
        if (speicher == null) {
            return;
        }
        Messung.Beobachtung b = beobachten(m, zustand);
        if (speicher.messung.nachholen(m.getPackageName(),
                SystemClock.elapsedRealtime() - verspaetet,
                System.currentTimeMillis() - verspaetet, b)) {
            bekannt.add(m.getPackageName());
            speicher.protokollZeile(Dienste.name(m.getPackageName()), "Zustand "
                    + b.zustand + " kam " + verspaetet / 1000 + " s zu spät an");
        }
    }

    /**
     * Kurz warten, damit nach dem Aufwachen erst alle verspäteten Meldungen mit ihrer
     * eigenen Zeit zählen. Mehrere Meldungen auf einmal werden zusammengefasst.
     */
    private void gleichPruefen() {
        if (!pruefungGeplant) {
            pruefungGeplant = true;
            haupt.postDelayed(() -> {
                pruefungGeplant = false;
                pruefen();
            }, 300);
        }
    }

    private void pruefen() {
        if (speicher == null) {
            return;
        }
        // Meldet eine App mehrere Sitzungen, zählt die, in der etwas läuft
        Map<String, Messung.Beobachtung> proApp = new HashMap<>();
        for (MediaController m : steuerungen.values()) {
            Messung.Beobachtung b = beobachten(m, m.getPlaybackState());
            speicher.protokoll(m.getPackageName(), m.getSessionToken().hashCode(), b);
            // Joyn liefert seine Angaben erst nach dem Start
            if (b.spielt && b.titel.isEmpty() && nachgelesen.add(m.getSessionToken())) {
                haupt.postDelayed(this::pruefen, 5_000);
                haupt.postDelayed(this::pruefen, 60_000);
            }
            Messung.Beobachtung vorher = proApp.get(m.getPackageName());
            if (vorher == null || (b.spielt && !vorher.spielt)) {
                proApp.put(m.getPackageName(), b);
            }
        }
        bekannt.addAll(proApp.keySet());
        speicher.jetzt.clear();
        for (String paket : bekannt) {
            Messung.Beobachtung b = proApp.get(paket);
            speicher.messung.melden(
                    paket, SystemClock.elapsedRealtime(), System.currentTimeMillis(), b);
            if (b != null) {
                speicher.jetzt.put(Dienste.name(paket), b.spielt ? "spielt ab" : "pausiert");
            }
        }
        speicher.sichern();
        if (speicher.offen() && !speicher.messung.spieltEtwas()) {
            Uebergabe.planen(this, false);
        }
    }

    /** Beim Öffnen der App einmal die laufende Zeit nachrechnen */
    static void nachrechnen() {
        if (aktiv != null) {
            aktiv.pruefen();
        }
    }

    private static Messung.Beobachtung beobachten(MediaController m, PlaybackState zustand) {
        Messung.Beobachtung b = new Messung.Beobachtung();
        StringBuilder roh = new StringBuilder();

        if (zustand == null) {
            roh.append("Zustand: keiner");
        } else {
            b.zustand = zustand.getState();
            b.spielt = zustand.getState() == PlaybackState.STATE_PLAYING;
            b.position = zustand.getPosition();
            if (b.spielt && b.position >= 0 && zustand.getLastPositionUpdateTime() > 0) {
                b.position += (long) ((SystemClock.elapsedRealtime()
                        - zustand.getLastPositionUpdateTime()) * zustand.getPlaybackSpeed());
            }
            roh.append("Zustand: ").append(zustand.getState())
                    .append(", Tempo ").append(zustand.getPlaybackSpeed());
        }

        MediaMetadata daten = m.getMetadata();
        if (daten == null) {
            roh.append("\nMetadaten: keine");
        } else {
            b.angaben = daten.size();
            b.titel = erster(daten, MediaMetadata.METADATA_KEY_TITLE,
                    MediaMetadata.METADATA_KEY_DISPLAY_TITLE);
            b.untertitel = erster(daten, MediaMetadata.METADATA_KEY_DISPLAY_SUBTITLE,
                    MediaMetadata.METADATA_KEY_ARTIST, MediaMetadata.METADATA_KEY_ALBUM);
            b.laenge = daten.getLong(MediaMetadata.METADATA_KEY_DURATION);
            for (String name : daten.keySet()) {
                CharSequence text = daten.getText(name);
                String wert = text != null ? kurz(text) : String.valueOf(daten.getLong(name));
                roh.append("\n").append(name.replace("android.media.metadata.", ""))
                        .append(" = ").append(wert);
            }
        }
        warteschlange(m, zustand, b, roh);
        // ARD: "Folge 8 · Staffel 5 | Babylon Berlin", Zusatz "Babylon Berlin"
        String serie = " | " + b.untertitel;
        if (!b.untertitel.isEmpty() && b.titel.endsWith(serie)
                && b.titel.length() > serie.length()) {
            String folge = b.titel.substring(0, b.titel.length() - serie.length());
            b.titel = b.untertitel;
            b.untertitel = folge;
        }
        Bundle extras = m.getExtras();
        if (extras != null && !extras.isEmpty()) {
            roh.append("\nExtras: ").append(extras.keySet());
        }
        b.rohdaten = roh.toString();
        return b;
    }

    /** Joyn meldet keinen Titel. Vielleicht steht er in der Warteschlange. */
    private static void warteschlange(MediaController m, PlaybackState zustand,
                                      Messung.Beobachtung b, StringBuilder roh) {
        List<MediaSession.QueueItem> schlange = m.getQueue();
        if (schlange == null || schlange.isEmpty()) {
            roh.append("\nWarteschlange: leer");
            return;
        }
        b.schlange = schlange.size();
        roh.append("\nWarteschlange: ").append(schlange.size());
        MediaSession.QueueItem laeuft = schlange.size() == 1 ? schlange.get(0) : null;
        for (MediaSession.QueueItem q : schlange) {
            if (zustand != null && q.getQueueId() == zustand.getActiveQueueItemId()) {
                laeuft = q;
            }
        }
        if (laeuft == null) {
            return;
        }
        MediaDescription d = laeuft.getDescription();
        roh.append(", Titel ").append(d.getTitle()).append(", Zusatz ").append(d.getSubtitle())
                .append(", Text ").append(d.getDescription())
                .append(", ID ").append(d.getMediaId())
                .append(", Adresse ").append(d.getMediaUri() == null ? "keine" : "vorhanden");
        if (d.getExtras() != null) {
            roh.append(", Extras ").append(d.getExtras().keySet());
        }
        if (b.titel.isEmpty() && d.getTitle() != null) {
            b.titel = d.getTitle().toString().trim();
            b.untertitel = d.getSubtitle() == null ? "" : d.getSubtitle().toString().trim();
        }
    }

    private static String erster(MediaMetadata daten, String... namen) {
        for (String name : namen) {
            CharSequence t = daten.getText(name);
            if (t != null && !t.toString().trim().isEmpty()) {
                return t.toString().trim();
            }
        }
        return "";
    }

    private static String kurz(CharSequence t) {
        return t.length() > 200 ? t.subSequence(0, 200) + "…" : t.toString();
    }
}
