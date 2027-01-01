package de.fokustube.streaming;

import android.content.Context;
import android.net.Uri;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/** Schreibt streaming.json in denselben versteckten App-Ordner wie Fokus-Tube. */
class Drive {
    static final String DATEI = "streaming.json";
    private static final String DATEIEN = "https://www.googleapis.com/drive/v3/files";
    private static final String HOCHLADEN = "https://www.googleapis.com/upload/drive/v3/files/";

    private static class Abgelaufen extends IOException {
    }

    /** Nicht im Haupt-Thread aufrufen */
    static void uebergeben(Context c, JSONArray vomHandy) throws Exception {
        String token = Zugang.holen(c, null).token;
        try {
            abgleichen(token, vomHandy);
        } catch (Abgelaufen e) {
            abgleichen(Zugang.holen(c, token).token, vomHandy);
        }
    }

    private static void abgleichen(String token, JSONArray vomHandy) throws Exception {
        String suche = DATEIEN + "?spaces=appDataFolder&fields=files(id)&q="
                + Uri.encode("name = '" + DATEI + "'");
        JSONArray gefunden = new JSONObject(senden(token, "GET", suche, null))
                .getJSONArray("files");
        String id;
        String bisher = null;
        if (gefunden.length() > 0) {
            id = gefunden.getJSONObject(0).getString("id");
            bisher = senden(token, "GET", DATEIEN + "/" + id + "?alt=media", null);
        } else {
            JSONObject neu = new JSONObject()
                    .put("name", DATEI)
                    .put("parents", new JSONArray().put("appDataFolder"))
                    .put("mimeType", "application/json");
            id = new JSONObject(senden(token, "POST", DATEIEN + "?fields=id", neu.toString()))
                    .getString("id");
        }
        JSONObject inhalt = Zusammenfuehren.mitDrive(
                bisher, vomHandy, System.currentTimeMillis());
        senden(token, "PATCH", HOCHLADEN + id + "?uploadType=media", inhalt.toString());
    }

    private static String senden(String token, String methode, String adresse, String inhalt)
            throws IOException {
        HttpURLConnection v = (HttpURLConnection) new URL(adresse).openConnection();
        try {
            v.setConnectTimeout(20000);
            v.setReadTimeout(30000);
            v.setRequestMethod(methode);
            v.setRequestProperty("Authorization", "Bearer " + token);
            if (inhalt != null) {
                v.setDoOutput(true);
                v.setRequestProperty("Content-Type", "application/json; charset=utf-8");
                try (OutputStream aus = v.getOutputStream()) {
                    aus.write(inhalt.getBytes(StandardCharsets.UTF_8));
                }
            }
            int status = v.getResponseCode();
            if (status == 401) {
                throw new Abgelaufen();
            }
            if (status >= 300) {
                throw new IOException("Drive-Fehler " + status + ": " + lesen(v.getErrorStream()));
            }
            return lesen(v.getInputStream());
        } finally {
            v.disconnect();
        }
    }

    private static String lesen(InputStream ein) throws IOException {
        if (ein == null) {
            return "";
        }
        ByteArrayOutputStream aus = new ByteArrayOutputStream();
        byte[] teil = new byte[8192];
        int n;
        while ((n = ein.read(teil)) > 0) {
            aus.write(teil, 0, n);
        }
        return aus.toString("UTF-8");
    }
}
