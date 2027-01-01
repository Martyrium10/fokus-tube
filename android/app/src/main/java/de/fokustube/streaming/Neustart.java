package de.fokustube.streaming;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Nach dem Einschalten des Handys und nach einem Update gleich wieder mitzählen */
public class Neustart extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        Wach.starten(c);
    }
}
