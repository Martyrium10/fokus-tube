package de.fokustube.streaming;

import android.content.Context;

import com.google.android.gms.auth.api.identity.AuthorizationClient;
import com.google.android.gms.auth.api.identity.AuthorizationRequest;
import com.google.android.gms.auth.api.identity.AuthorizationResult;
import com.google.android.gms.auth.api.identity.ClearTokenRequest;
import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.api.Scope;
import com.google.android.gms.tasks.Tasks;

import java.util.Collections;

/**
 * Der Google-Zugang der App. Android verwaltet die Anmeldung selbst, deshalb
 * braucht es weder einen Browser noch das Google-Skript. Tracker und Fokus-Tube
 * benutzen denselben Zugang.
 */
class Zugang {
    /** So lange gilt ein Zugang bei Google */
    private static final long GUELTIG_MS = 60L * 60 * 1000;
    private static final long RESERVE_MS = 10L * 60 * 1000;

    private static String letzter;
    private static long seit;

    /** Google möchte, dass du die Verbindung in der App (neu) bestätigst */
    static class BestaetigungNoetig extends Exception {
    }

    final String token;
    final long sekunden;

    private Zugang(String token, long sekunden) {
        this.token = token;
        this.sekunden = sekunden;
    }

    static AuthorizationRequest anfrage() {
        return AuthorizationRequest.builder()
                .setRequestedScopes(Collections.singletonList(
                        new Scope("https://www.googleapis.com/auth/drive.appdata")))
                .build();
    }

    /**
     * Nicht im Haupt-Thread aufrufen.
     *
     * @param abgelehnt Zugang, den Google nicht mehr annimmt (sonst null)
     */
    static synchronized Zugang holen(Context c, String abgelehnt) throws Exception {
        AuthorizationClient client = Identity.getAuthorizationClient(c);
        String token = fragen(client);
        // Android merkt sich den Zugang und gibt auch einen alten wieder heraus
        boolean alt = token.equals(letzter)
                && System.currentTimeMillis() - seit > GUELTIG_MS - RESERVE_MS;
        if (alt || token.equals(abgelehnt)) {
            Tasks.await(client.clearToken(ClearTokenRequest.builder().setToken(token).build()));
            token = fragen(client);
        }
        if (!token.equals(letzter)) {
            letzter = token;
            seit = System.currentTimeMillis();
        }
        return new Zugang(token, (seit + GUELTIG_MS - System.currentTimeMillis()) / 1000);
    }

    private static String fragen(AuthorizationClient client) throws Exception {
        AuthorizationResult r = Tasks.await(client.authorize(anfrage()));
        if (r.hasResolution() || r.getAccessToken() == null) {
            throw new BestaetigungNoetig();
        }
        return r.getAccessToken();
    }
}
