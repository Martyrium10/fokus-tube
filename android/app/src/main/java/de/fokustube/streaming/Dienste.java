package de.fokustube.streaming;

/** Welche Apps mitgezählt werden. Alle anderen werden übersprungen. */
class Dienste {
    /** {Teil des Paketnamens, Schlüssel für Fokus-Tube, Anzeigename} */
    private static final String[][] LISTE = {
            {"com.disney.", "disney", "Disney+"},
            {"com.netflix.", "netflix", "Netflix"},
            {"com.amazon.avod", "prime", "Prime Video"},
            {"de.swr.avp.ard", "ard", "ARD Mediathek"},
            {"com.zdf.", "zdf", "ZDFmediathek"},
            {"de.zdf.", "zdf", "ZDFmediathek"},
            {"de.prosiebensat1digital.", "joyn", "Joyn"},
            {"de.rtli.", "rtl", "RTL+"},
    };

    private static String suchen(String paket, int spalte) {
        for (String[] d : LISTE) {
            if (paket.startsWith(d[0])) {
                return d[spalte];
            }
        }
        return null;
    }

    static String schluessel(String paket) {
        return suchen(paket, 1);
    }

    /** null = wird nicht mitgezählt */
    static String name(String paket) {
        return suchen(paket, 2);
    }
}
