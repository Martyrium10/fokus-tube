package de.fokustube.streaming;

import android.app.ForegroundServiceStartNotAllowedException;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.IBinder;
import android.util.Log;

/**
 * Hält die App im Hintergrund wach. Ohne diesen Dienst friert Android sie ein, und
 * Meldungen der Streaming-Apps kommen erst an, wenn man sie wieder öffnet.
 * Er rechnet selbst nichts und fragt nichts regelmäßig ab.
 */
public class Wach extends Service {
    static boolean laeuft;

    static void starten(Context c) {
        if (laeuft || !c.getSystemService(NotificationManager.class)
                .isNotificationListenerAccessGranted(new ComponentName(c, Lauscher.class))) {
            return;
        }
        try {
            c.startForegroundService(new Intent(c, Wach.class));
        } catch (ForegroundServiceStartNotAllowedException verboten) {
            // Klappt beim nächsten Öffnen der App
            Log.w("Streaming", "Dienst darf gerade nicht starten", verboten);
        }
    }

    @Override
    public int onStartCommand(Intent i, int flags, int nummer) {
        getSystemService(NotificationManager.class).createNotificationChannel(
                new NotificationChannel("wach", "Zählt mit", NotificationManager.IMPORTANCE_MIN));
        startForeground(1, new Notification.Builder(this, "wach")
                .setSmallIcon(R.drawable.symbol)
                .setContentTitle("Zählt deine Streaming-Zeit mit")
                .build());
        laeuft = true;
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        laeuft = false;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent i) {
        return null;
    }
}
