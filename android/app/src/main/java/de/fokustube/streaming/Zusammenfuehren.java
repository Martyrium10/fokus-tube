package de.fokustube.streaming;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Der Inhalt von streaming.json in Drive. */
class Zusammenfuehren {
    static final long MINDESTENS_MS = 30 * 1000;

    /** Die Einträge vom Handy im Format für Fokus-Tube (Zeiten in Sekunden) */
    static JSONArray vomHandy(List<Messung.Eintrag> eintraege) throws JSONException {
        JSONArray liste = new JSONArray();
        for (Messung.Eintrag e : eintraege) {
            String dienst = Dienste.schluessel(e.app);
            if (dienst == null || e.gespielt < MINDESTENS_MS) {
                continue; // nur kurz angetippt
            }
            liste.put(new JSONObject()
                    .put("dienst", dienst)
                    .put("titel", e.titel)
                    .put("zusatz", e.untertitel)
                    .put("start", e.start)
                    .put("ende", e.ende)
                    .put("gespielt", Math.round(e.gespielt / 1000.0))
                    .put("laenge", e.laenge > 0 ? Math.round(e.laenge / 1000.0) : 0)
                    .put("geraet", "handy"));
        }
        return liste;
    }

    /** Alles aus Drive bleibt erhalten, gleiche Einträge kommen vom Handy. */
    static JSONObject mitDrive(String ausDrive, JSONArray vomHandy, long jetzt)
            throws JSONException {
        Map<String, JSONObject> alle = new LinkedHashMap<>();
        if (ausDrive != null && !ausDrive.trim().isEmpty()) {
            aufnehmen(alle, new JSONObject(ausDrive).optJSONArray("eintraege"));
        }
        aufnehmen(alle, vomHandy);
        List<JSONObject> sortiert = new ArrayList<>(alle.values());
        sortiert.sort((a, b) -> Long.compare(a.optLong("start"), b.optLong("start")));
        return new JSONObject()
                .put("stand", jetzt)
                .put("eintraege", new JSONArray(sortiert));
    }

    private static void aufnehmen(Map<String, JSONObject> alle, JSONArray liste)
            throws JSONException {
        for (int i = 0; liste != null && i < liste.length(); i++) {
            JSONObject e = liste.getJSONObject(i);
            alle.put(e.getString("dienst") + "_" + e.getLong("start"), e);
        }
    }
}
