package de.fokustube.streaming;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;

import org.json.JSONArray;

/** Schickt die Messungen an Drive, sobald nichts mehr läuft und Internet da ist. */
public class Uebergabe extends JobService {
    private static final int NUMMER = 1;

    static void planen(Context c, boolean gleich) {
        JobInfo.Builder job = new JobInfo.Builder(NUMMER,
                new ComponentName(c, Uebergabe.class))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY);
        // Keine Frist setzen: Neuere Android-Versionen lehnen eine kurze Frist zusammen
        // mit der Internet-Bedingung ab, und die App stürzt ab.
        if (!gleich) {
            job.setMinimumLatency(60 * 1000);
        }
        c.getSystemService(JobScheduler.class).schedule(job.build());
    }

    @Override
    public boolean onStartJob(JobParameters job) {
        Speicher speicher = Speicher.holen(this);
        JSONArray liste;
        try {
            liste = Zusammenfuehren.vomHandy(speicher.messung.eintraege);
        } catch (Exception fehler) {
            speicher.uebergabeFertig(-1, "Fehler: " + fehler.getMessage());
            return false;
        }
        int stand = speicher.aenderungen;
        new Thread(() -> {
            String ergebnis;
            boolean geklappt = false;
            boolean nochmal = false;
            try {
                Drive.uebergeben(getApplicationContext(), liste);
                ergebnis = null;
                geklappt = true;
            } catch (Zugang.BestaetigungNoetig e) {
                ergebnis = Speicher.NEU_VERBINDEN;
            } catch (Throwable e) {
                ergebnis = "Übergabe fehlgeschlagen: " + e.getMessage();
                nochmal = true;
            }
            String text = ergebnis;
            boolean ok = geklappt;
            boolean wieder = nochmal;
            getMainExecutor().execute(() -> {
                speicher.uebergabeFertig(ok ? stand : -1, text);
                jobFinished(job, wieder);
            });
        }).start();
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters job) {
        return true;
    }
}
