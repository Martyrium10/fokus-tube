// ===== 1. EINSTELLUNGEN =====

// Dein API-Schlüssel aus der Google Cloud Console
const API_SCHLUESSEL = "AIzaSyAlja7QyN3Q3NV3aIukl4mYXGBfA2--nr0";

// Client-ID für den Google-Login (darf öffentlich sein)
const GOOGLE_CLIENT_ID =
  "517234073856-u9pj75tgenbkvuadfdv5ngc94m51rkqb.apps.googleusercontent.com";

// Adresse deines Google-Skripts für die dauerhafte Anmeldung (darf öffentlich
// sein). Leer = wie früher: Anmeldung gilt ca. 1 Stunde, dann ein Klick nötig.
const GOOGLE_SKRIPT =
  "https://script.google.com/macros/s/AKfycbxRD7zvPjJos8XR6zB27qgJKG9aSaiLf138UEYafnGYCUD4sOmM5PsAXNtBQtOvxoAB/exec";

// So oft schaut die offene Seite nach Neuem von deinen anderen Geräten
const ABGLEICH_MINUTEN = 2;

// Wie viele Tage zurück sollen Videos angezeigt werden?
const TAGE_ZURUECK = 7; // normaler Zeitraum
const TAGE_ERWEITERT = 10; // für den Knopf "Letzte 10 Tage"
let tageAktuell = TAGE_ZURUECK; // welcher Zeitraum gerade geladen ist

// Deine Kanäle. Die Filter sind freiwillig:
//   mussEnthalten:  ALLE diese Wörter müssen im Titel stehen
//   einsDavon:      MINDESTENS EINS dieser Wörter muss im Titel stehen
//   mindestMinuten: das Video muss mindestens so lang sein
const KANAELE = [
  {
    handle: "@NFL",
    mussEnthalten: ["Highlights"],
    einsDavon: ["Chiefs", "Bills", "Vikings"],
    extern: true,
  },
  { handle: "@sportstudiofussball", einsDavon: ["Eintracht Frankfurt"] },
  { handle: "@Simplicissimus" },
  { handle: "@veritasium" },
  { handle: "@Ididathing" },
  { handle: "@SpaceGaming" },
  { handle: "@Jules1" },
  { handle: "@spacefrogs" },
  { handle: "@fern-tv" },
  { handle: "@unsympathischtv" },
  { handle: "@AliciaJoe" },
  { handle: "@DashcamDriversGermany" },
  { handle: "@rctestflight" },
  { handle: "@2BoredGuysOfficial" },
  { handle: "@dave_" },
  { handle: "@MarkRober" },
  { handle: "@MaxFosh" },
  { handle: "@LanterneRougeCycling" },
  { handle: "@imsorrywhatcomedy" },
  { handle: "@heuteshow", mussEnthalten: ["heute-show vom"] },
  { handle: "@AverageRob" },
  { handle: "@RobBubble" },
  { handle: "@Micro-Econ-YT" },
  { handle: "@colinfurze" },
  { handle: "@StuffMadeHere" },
  { handle: "@DerHeider" },
  { handle: "@tomatolix" },
  { handle: "@ZabelRick" },
  { handle: "@hubikoch", mussEnthalten: ["FULL DOKU"] },
  { handle: "@SaschaHellinger" },
  { handle: "@neinmarius" },
  { handle: "@halfasinteresting" },
  { handle: "@100SekundenPhysik" },
  { handle: "@hoog-youtube" },
  { handle: "@MrWissen2go" },
  { handle: "@martifischer" },
  { handle: "@dudeperfect" },
  { handle: "@KurzgesagtDE" },
  { handle: "@TomScottGo" },
  { handle: "@coldmirror" },
  { handle: "@TheBackyardScientist" },
  { handle: "@TheRealLifeGuys" },
  { handle: "@_reidolson" },
  { handle: "@Wendoverproductions" },
  { handle: "@neoexplains" },
  { handle: "@AndreasVenzl" },
  { handle: "@shiey" },
  { handle: "@IMPERIALYT" },
  { handle: "@GIFGAS" },
  { handle: "@mikeybrockmann" },
  { handle: "@TomStantonEngineering" },
  { handle: "@TomGrossiComedy", mussEnthalten: ["Fan", "Reaction"] },
  { handle: "@Annikazion" },
  { handle: "@billwurtz" },
  { handle: "@CGPGrey" },
  { handle: "@DerBiograph" },
  { handle: "@DieDaOben" },
  { handle: "@DIYPerks" },
  { handle: "@DuCinema1" },
  { handle: "@wibmerfabio" },
  { handle: "@JaDroppingScience" },
  { handle: "@JaredOwen" },
  { handle: "@jetlagthegame" },
  { handle: "@JLaservideo" },
  { handle: "@maithinkx" },
  { handle: "@MinutePhysics" },
  { handle: "@PlzDontSueColdmirror" },
  { handle: "@SethEverman" },
  { handle: "@thinkflight" },
  { handle: "@TommysLehrreicheLehrfilme" },
  { handle: "@Ultralativ" },
  { handle: "@williamosman" },
  { handle: "@DrZye" },
  { handle: "@Good__News" },
  { handle: "@xkcd_whatif" },
  { handle: "@vollmarcant" },
  {
    handle: "@Formula1",
    einsDavon: [
      "Race Highlights",
      "Qualifying Highlights",
      "Sprint Highlights",
      "Sprinthighlights",
      "Extended Highlights",
    ],
    darfNichtEnthalten: ["F2", "F3", "Academy", "Pre-Season", "Shakedown"],
    nurAktuellesJahr: true,
    extern: true,
  },
];

// Themen für die Ansicht "Nach Themen". Reihenfolge hier = Reihenfolge auf der Seite.
// Kanäle, die hier nicht stehen, landen automatisch unter "Sonstiges".
const THEMEN = {
  Sport: ["@NFL", "@sportstudiofussball", "@Formula1", "@LanterneRougeCycling"],
  Wissen: [
    "@Simplicissimus",
    "@AliciaJoe",
    "@Micro-Econ-YT",
    "@halfasinteresting",
    "@100SekundenPhysik",
    "@MrWissen2go",
    "@KurzgesagtDE",
    "@TomScottGo",
    "@Wendoverproductions",
    "@neoexplains",
    "@tomatolix",
    "@RobBubble",
    "@fern-tv",
    "@hoog-youtube",
    "@AndreasVenzl",
    "@IMPERIALYT",
    "@veritasium",
    "@CGPGrey",
    "@DerBiograph",
    "@DieDaOben",
    "@JaDroppingScience",
    "@JaredOwen",
    "@maithinkx",
    "@MinutePhysics",
    "@Ultralativ",
    "@DrZye",
    "@Good__News",
    "@xkcd_whatif",
  ],
  "Bastel-Stuff": [
    "@rctestflight",
    "@MarkRober",
    "@colinfurze",
    "@StuffMadeHere",
    "@TheBackyardScientist",
    "@TheRealLifeGuys",
    "@TomStantonEngineering",
    "@Ididathing",
    "@DIYPerks",
    "@JLaservideo",
    "@thinkflight",
    "@williamosman",
  ],
  Unterhaltung: [
    "@heuteshow",
    "@MaxFosh",
    "@dudeperfect",
    "@TomGrossiComedy",
    "@imsorrywhatcomedy",
    "@coldmirror",
    "@DashcamDriversGermany",
    "@unsympathischtv",
    "@martifischer",
    "@2BoredGuysOfficial",
    "@AverageRob",
    "@ZabelRick",
    "@Jules1",
    "@spacefrogs",
    "@dave_",
    "@DerHeider",
    "@SaschaHellinger",
    "@neinmarius",
    "@_reidolson",
    "@mikeybrockmann",
    "@SpaceGaming",
    "@Annikazion",
    "@vollmarcant",
    "@billwurtz",
    "@DuCinema1",
    "@wibmerfabio",
    "@jetlagthegame",
    "@PlzDontSueColdmirror",
    "@SethEverman",
    "@TommysLehrreicheLehrfilme",
  ],
  Filme: ["@GIFGAS", "@shiey", "@hubikoch"],
};

// Archiv-Kanäle: stehen als Logos am linken Rand.
// Ein Klick zeigt ALLE Videos des Kanals (egal wie alt).
// Sie dürfen zusätzlich in KANAELE stehen, dann kommen neue Videos
// weiterhin auch in die normale Liste.
const ARCHIV_KANAELE = [
  "@GIFGAS",
  "@shiey",
  "@100SekundenPhysik",
  "@veritasium",
];

// Nach wie vielen Tagen beim Öffnen eines Archiv-Kanals
// nach neuen Videos geschaut wird (kostet dann meist nur 1–2 Einheiten)
const ARCHIV_NACHLADEN_TAGE = 7;

// Wie viele Archiv-Videos zu Beginn angezeigt werden
// und wie viele ein Klick auf "Mehr anzeigen" dazuholt
const ARCHIV_ANZAHL_START = 12;
const ARCHIV_ANZAHL_MEHR = 24;

// ===== 2. KANAL-INFOS (mit Zwischenspeicher) =====

// Hier merken wir uns den letzten Fehler von YouTube, um ihn auf der Seite anzuzeigen
let letzterFehler = null;

// Holt Name und Upload-Playlist eines Kanals.
// Gefundene Kanäle merken wir uns im localStorage,
// damit wir YouTube nicht bei jedem Neuladen fragen müssen.
// mitLogo = true: Kanäle, die noch ohne Logo gespeichert sind, neu abfragen
// (braucht die Archiv-Leiste, kostet einmalig 1 Einheit pro Kanal)
async function kanalInfoHolen(handle, mitLogo = false) {
  const speicherName = "kanal_" + handle;
  const gespeichert = localStorage.getItem(speicherName);

  if (gespeichert) {
    const info = JSON.parse(gespeichert);
    if (!mitLogo || info.logo) {
      return info;
    }
  }

  const adresse =
    "https://www.googleapis.com/youtube/v3/channels" +
    "?part=snippet,contentDetails" +
    "&forHandle=" +
    encodeURIComponent(handle) +
    "&key=" +
    API_SCHLUESSEL;

  const antwort = await fetch(adresse);
  const daten = await antwort.json();

  if (!antwort.ok) {
    console.error("Fehler bei " + handle + ":", daten.error.message);
    letzterFehler = daten.error.message;
    return null;
  }

  if (!daten.items || daten.items.length === 0) {
    console.warn("Kanal nicht gefunden:", handle);
    return null;
  }

  const kanal = daten.items[0];
  const info = {
    handle: handle,
    name: kanal.snippet.title,
    uploadPlaylist: kanal.contentDetails.relatedPlaylists.uploads,
    logo: kanal.snippet.thumbnails.default.url,
  };

  localStorage.setItem(speicherName, JSON.stringify(info));
  return info;
}

// ===== 3. NEUE VIDEOS EINES KANALS HOLEN =====

// Holt aus einer Upload-Playlist alle Videos der letzten TAGE_ZURUECK Tage.
// YouTube liefert höchstens 50 Videos pro Anfrage ("Seite").
// Die Playlist ist nach Datum sortiert (neueste zuerst). Darum hören wir auf,
// sobald wir auf ein älteres Video stoßen.
async function neueVideosHolen(playlistId) {
  const grenze = new Date();
  grenze.setDate(grenze.getDate() - tageAktuell);

  const videos = [];
  let seitenToken = "";
  let seitenZahl = 0;
  let weiterSuchen = true;

  while (weiterSuchen) {
    const adresse =
      "https://www.googleapis.com/youtube/v3/playlistItems" +
      "?part=snippet,contentDetails" +
      "&maxResults=50" +
      "&playlistId=" +
      playlistId +
      "&pageToken=" +
      seitenToken +
      "&key=" +
      API_SCHLUESSEL;

    const antwort = await fetch(adresse);
    const daten = await antwort.json();
    seitenZahl = seitenZahl + 1;

    if (!antwort.ok) {
      console.warn(
        "Playlist nicht abrufbar: " +
          playlistId +
          " (" +
          daten.error.message +
          ")",
      );
      if (antwort.status !== 404) {
        letzterFehler = daten.error.message;
      }
      return null;
    }

    for (const eintrag of daten.items) {
      const datumText = eintrag.contentDetails.videoPublishedAt;

      // Private oder gelöschte Videos haben kein Datum -> überspringen
      if (!datumText) {
        continue;
      }

      const datum = new Date(datumText);

      if (datum < grenze) {
        weiterSuchen = false;
      } else {
        videos.push({
          id: eintrag.contentDetails.videoId,
          titel: eintrag.snippet.title,
          datum: datum,
        });
      }
    }

    // Keine weitere Seite da, oder Sicherheitsgrenze erreicht -> aufhören
    if (!daten.nextPageToken || seitenZahl >= 6) {
      weiterSuchen = false;
    }
    seitenToken = daten.nextPageToken;
  }

  return videos;
}

// Erledigt alles für einen Kanal: erst die Infos, dann die neuen Videos.
async function kanalVerarbeiten(eintrag) {
  const info = await kanalInfoHolen(eintrag.handle);
  if (!info) {
    return [];
  }

  // Versteckte Playlist nur mit "normalen" Videos (ohne Shorts und Livestreams):
  // aus "UUabc..." wird "UULFabc..."
  const playlistOhneShorts = "UULF" + info.uploadPlaylist.slice(2);
  let videos = await neueVideosHolen(playlistOhneShorts);

  // Falls es die nicht gibt: normale Upload-Playlist als Ersatz nehmen
  if (videos === null) {
    console.warn("Ersatz: normale Uploads für " + info.name);
    videos = await neueVideosHolen(info.uploadPlaylist);
  }

  if (videos === null) {
    return [];
  }

  // Jedem Video merken wir uns den Kanalnamen und die Filter-Einstellungen
  for (const video of videos) {
    video.kanal = info.name;
    video.kanalEintrag = eintrag;
  }

  return videos;
}
// ===== 4. VIDEO-DETAILS HOLEN =====

// Fragt bei YouTube Länge, Live-Status, Vorschaubild und Einbett-Erlaubnis ab.
// Bis zu 50 Videos passen in eine Anfrage (kostet 1 Einheit).
// Alle 50er-Gruppen werden gleichzeitig abgefragt (schneller als nacheinander).
async function videoDetailsHolen(videos) {
  const gruppen = [];
  for (let i = 0; i < videos.length; i = i + 50) {
    gruppen.push(videos.slice(i, i + 50));
  }
  await Promise.all(gruppen.map(gruppenDetailsHolen));
}

// Holt die Details für eine Gruppe von bis zu 50 Videos
async function gruppenDetailsHolen(gruppe) {
  const ids = gruppe.map((video) => video.id).join(",");

  const adresse =
    "https://www.googleapis.com/youtube/v3/videos" +
    "?part=contentDetails,status,snippet,statistics" +
    "&id=" +
    ids +
    "&key=" +
    API_SCHLUESSEL;

  const antwort = await fetch(adresse);
  const daten = await antwort.json();

  if (!antwort.ok) {
    console.error("Fehler bei den Video-Details:", daten.error.message);
    letzterFehler = daten.error.message;
    return;
  }

  for (const details of daten.items) {
    const video = gruppe.find((v) => v.id === details.id);
    video.sekunden = dauerInSekunden(details.contentDetails.duration);
    video.einbettbar = details.status.embeddable;
    video.live = details.snippet.liveBroadcastContent; // "none", "live" oder "upcoming"
    const bilder = details.snippet.thumbnails;
    const bestesBild = bilder.standard || bilder.high || bilder.medium;
    video.bild = bestesBild.url;
    // Aufrufe (für "Beliebteste zuerst" im Archiv)
    if (details.statistics) {
      video.aufrufe = Number(details.statistics.viewCount) || 0;
    } else {
      video.aufrufe = 0;
    }
  }
}

// Wandelt die YouTube-Dauer (z. B. "PT1H2M30S") in Sekunden um
function dauerInSekunden(text) {
  if (!text) {
    return undefined;
  }
  const teile = text.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!teile) {
    return 0;
  }
  const stunden = Number(teile[1] || 0);
  const minuten = Number(teile[2] || 0);
  const sekunden = Number(teile[3] || 0);
  return stunden * 3600 + minuten * 60 + sekunden;
}

// Macht aus Sekunden einen lesbaren Text, z. B. 754 -> "12:34"
function dauerAlsText(sekunden) {
  if (sekunden === undefined) {
    return "?";
  }
  const h = Math.floor(sekunden / 3600);
  const m = Math.floor((sekunden % 3600) / 60);
  const s = String(sekunden % 60).padStart(2, "0");

  if (h > 0) {
    return h + ":" + String(m).padStart(2, "0") + ":" + s;
  }
  return m + ":" + s;
}

// ===== 5. FILTER =====

// Entscheidet für ein Video: anzeigen (true) oder aussortieren (false)
function videoPasst(video) {
  // Keine Details bekommen (z. B. gelöscht oder privat) -> weg
  if (video.sekunden === undefined) {
    return false;
  }

  // Darf nicht eingebettet werden, oder ist (noch) live -> weg
  if (!video.einbettbar || video.live !== "none") {
    return false;
  }

  const filter = video.kanalEintrag;
  const titel = video.titel.toLowerCase();

  // mussEnthalten: ALLE Wörter müssen im Titel stehen
  if (filter.mussEnthalten) {
    for (const wort of filter.mussEnthalten) {
      if (!titel.includes(wort.toLowerCase())) {
        return false;
      }
    }
  }

  // einsDavon: MINDESTENS EIN Wort muss im Titel stehen
  if (filter.einsDavon) {
    const treffer = filter.einsDavon.some((wort) =>
      titel.includes(wort.toLowerCase()),
    );
    if (!treffer) {
      return false;
    }
  }

  // darfNichtEnthalten: KEINES dieser Wörter darf im Titel stehen
  if (filter.darfNichtEnthalten) {
    const treffer = filter.darfNichtEnthalten.some((wort) =>
      titel.includes(wort.toLowerCase()),
    );
    if (treffer) {
      return false;
    }
  }

  // nurAktuellesJahr: das aktuelle Jahr (z. B. 2026) muss im Titel stehen
  if (filter.nurAktuellesJahr) {
    const jahr = String(new Date().getFullYear());
    if (!titel.includes(jahr)) {
      return false;
    }
  }

  // mindestMinuten: Video muss mindestens so lang sein
  if (filter.mindestMinuten && video.sekunden < filter.mindestMinuten * 60) {
    return false;
  }

  return true;
}

// ===== 5b. GESEHEN-SPEICHER =====

// Alles rund um "schon gesehen" läuft NUR über diese Funktionen.
// Gespeichert wird: Video-ID -> Zeitpunkt, wann es als gesehen markiert wurde.
// Beispiel: { "abc123": 1764100000000, "def456": 1764200000000 }

function gesehenLaden() {
  const text = localStorage.getItem("gesehen");
  if (!text) {
    return {};
  }
  return JSON.parse(text);
}

function istGesehen(videoId) {
  const gesehen = gesehenLaden();
  return gesehen[videoId] !== undefined;
}

function alsGesehenMarkieren(videoId) {
  gesehenAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
  const gesehen = gesehenLaden();
  gesehen[videoId] = Date.now();
  localStorage.setItem("gesehen", JSON.stringify(gesehen));
}

// Löscht Einträge, die älter als doppelt TAGE_ZURUECK sind. Diese Videos
// fallen sowieso aus dem Zeitraum, der Speicher bleibt so klein.
function alteEintraegeAufraeumen() {
  const gesehen = gesehenLaden();
  const tage = Math.max(TAGE_ZURUECK, TAGE_ERWEITERT) * 2;
  const grenze = Date.now() - tage * 24 * 60 * 60 * 1000;

  for (const videoId in gesehen) {
    if (gesehen[videoId] < grenze) {
      delete gesehen[videoId];
    }
  }

  localStorage.setItem("gesehen", JSON.stringify(gesehen));
}

// ===== 5c. MERKLISTE UND WATCH LATER =====

// Zwei Listen mit gleichem Aufbau. Gespeichert werden die kompletten
// Video-Infos (Titel, Länge, Bild usw.), damit beim Laden keine
// YouTube-Abfrage nötig ist (0 Einheiten). "datum" = Zeitpunkt des Hinzufügens.
//   📌 merkliste:  steht zusätzlich oben in der normalen Liste
//   🕒 watchLater: steht NUR in der Seitenleiste
const LISTEN = {
  merkliste: {
    titel: "📌 Merkliste",
    symbol: "📌",
    handle: "Merkliste", // so heißt sie in THEMEN
    datei: "merkliste.json",
  },
  watchLater: {
    titel: "🕒 Watch Later",
    symbol: "🕒",
    handle: "WatchLater",
    datei: "watch-later.json",
  },
};

// Gibt "merkliste", "watchLater" oder null zurück (null = Kanal-Video)
function listeVonHandle(handle) {
  for (const name in LISTEN) {
    if (LISTEN[name].handle === handle) {
      return name;
    }
  }
  return null;
}

function listeLaden(name) {
  const text = localStorage.getItem(name);
  if (!text) {
    return [];
  }
  const videos = JSON.parse(text);
  for (const video of videos) {
    video.datum = new Date(video.datum); // Text wieder in ein Datum umwandeln
    // Nicht einbettbare Videos direkt auf YouTube öffnen
    video.kanalEintrag = {
      handle: LISTEN[name].handle,
      extern: video.extern === true || !video.einbettbar,
    };
  }
  return videos;
}

function listeSpeichern(name, videos) {
  // kanalEintrag nicht mitspeichern, der wird beim Laden neu gebaut
  const ohneEintrag = videos.map((v) => {
    const kopie = Object.assign({}, v);
    delete kopie.kanalEintrag;
    return kopie;
  });
  localStorage.setItem(name, JSON.stringify(ohneEintrag));
}

// Wann wurde welches Video aus einer Liste herausgenommen?
// Wichtig für den Drive-Abgleich, sonst käme es von dort wieder zurück.
function entferntLaden(name) {
  return JSON.parse(localStorage.getItem(name + "_entfernt") || "{}");
}

function entferntSpeichern(name, entfernt) {
  // Einträge älter als 60 Tage werden nicht mehr gebraucht
  const grenze = Date.now() - 60 * 24 * 60 * 60 * 1000;
  for (const id in entfernt) {
    if (entfernt[id] < grenze) {
      delete entfernt[id];
    }
  }
  localStorage.setItem(name + "_entfernt", JSON.stringify(entfernt));
}

function ausListeEntfernen(name, videoId) {
  const liste = listeLaden(name);
  if (!liste.some((v) => v.id === videoId)) {
    return; // war gar nicht drin
  }
  listeSpeichern(
    name,
    liste.filter((v) => v.id !== videoId),
  );
  const entfernt = entferntLaden(name);
  entfernt[videoId] = Date.now();
  entferntSpeichern(name, entfernt);
}

// In welcher Liste steht ein Video gerade? ("merkliste", "watchLater" oder null)
function inWelcherListe(videoId) {
  for (const name in LISTEN) {
    if (listeLaden(name).some((v) => v.id === videoId)) {
      return name;
    }
  }
  return null;
}

// Soll ein Video angezeigt werden, also gilt es als "noch nicht gesehen"?
// Videos aus den Listen zählen als ungesehen, wenn sie NACH dem letzten
// "Gesehen" (erneut) hinzugefügt wurden.
function istUngesehen(video) {
  const gesehenAm = gesehenLaden()[video.id];
  if (gesehenAm === undefined) {
    return true; // nie als gesehen markiert
  }
  const ausListe = listeVonHandle(video.kanalEintrag.handle) !== null;
  return ausListe && video.datum.getTime() > gesehenAm;
}

// Baut aus einem Video den Eintrag, der in einer Liste gespeichert wird
function listenEintragBauen(video) {
  return {
    id: video.id,
    titel: video.titel,
    kanal: video.kanal,
    datum: new Date(), // Zeitpunkt des Hinzufügens
    sekunden: video.sekunden,
    einbettbar: video.einbettbar,
    live: video.live,
    bild: video.bild,
    extern: video.kanalEintrag.extern === true, // z. B. Formel 1
    hochgeladen: statHochgeladen(video), // für die Statistik
    // Von welchem Kanal es kommt (wichtig fürs Archiv-Gesehen)
    kanalHandle: video.kanalHandle || video.kanalEintrag.handle,
    kanalId: video.kanalId, // nur bei Videos per Link
  };
}

// 📌- und 🕒-Knopf: Video in eine Liste legen, in die andere verschieben
// oder (wenn es schon drin ist) wieder herausnehmen
function listeUmschalten(name, video) {
  const liste = listeLaden(name);

  if (liste.some((v) => v.id === video.id)) {
    ausListeEntfernen(name, video.id); // war schon drin -> herausnehmen
  } else {
    for (const andere in LISTEN) {
      ausListeEntfernen(andere, video.id); // höchstens in einer Liste
    }
    liste.push(listenEintragBauen(video));
    listeSpeichern(name, liste);
    statStartseiteErgebnis(video.id, name); // Statistik: von 🏠 in eine Liste
  }

  for (const n in LISTEN) {
    listeAbgleichen(n); // läuft im Hintergrund
  }
  hauptlisteZusammenstellen();
  seitenAnsichtAnzeigen();
}

// Holt die Video-ID aus einem Link, z. B. aus
// https://www.youtube.com/watch?v=dQw4w9WgXcQ oder https://youtu.be/dQw4w9WgXcQ
function videoIdAusLink(text) {
  const treffer = text.match(
    /(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/,
  );
  if (treffer) {
    return treffer[1];
  }
  // Vielleicht wurde direkt nur die ID eingefügt
  if (/^[\w-]{11}$/.test(text)) {
    return text;
  }
  return null;
}

// Läuft, wenn du auf "📌 Merken" / "🕒 Später" klickst oder Enter drückst
// (Enter = die Liste, die gerade offen ist)
let linkPerEnter = false; // wurde das Feld mit Enter abgeschickt?

async function videoMerken(ereignis) {
  ereignis.preventDefault(); // sonst lädt das Formular die Seite neu
  const feld = document.getElementById("merken-feld");
  const status = document.getElementById("status");
  const id = videoIdAusLink(feld.value.trim());

  let name = istListenAnsicht() ? seitenAnsicht : "merkliste";
  if (!linkPerEnter && ereignis.submitter && ereignis.submitter.dataset.liste) {
    name = ereignis.submitter.dataset.liste;
  }
  linkPerEnter = false;

  if (!id) {
    status.textContent = "Das sieht nicht wie ein YouTube-Link aus.";
    return;
  }

  if (listeLaden(name).some((v) => v.id === id)) {
    status.textContent = "Dieses Video steht schon in " + LISTEN[name].titel;
    return;
  }

  const adresse =
    "https://www.googleapis.com/youtube/v3/videos" +
    "?part=snippet,contentDetails,status" +
    "&id=" +
    id +
    "&key=" +
    API_SCHLUESSEL;

  try {
    const antwort = await fetch(adresse);
    const daten = await antwort.json();

    if (!antwort.ok || daten.items.length === 0) {
      status.textContent = "Video nicht gefunden (gelöscht oder privat?).";
      return;
    }

    const details = daten.items[0];
    const bilder = details.snippet.thumbnails;
    const video = {
      id: id,
      titel: details.snippet.title,
      kanal: details.snippet.channelTitle,
      sekunden: dauerInSekunden(details.contentDetails.duration) || 0,
      einbettbar: details.status.embeddable,
      live: details.snippet.liveBroadcastContent,
      bild: (bilder.standard || bilder.high || bilder.medium).url,
      hochgeladen: details.snippet.publishedAt,
      kanalEintrag: { handle: "Link", extern: !details.status.embeddable },
      kanalId: details.snippet.channelId,
    };
    // Ist es einer unserer Kanäle? Dann zählt es in der Statistik dort mit
    const bekannt = bekanntenKanalFinden(video.kanalId, video.kanal);
    if (bekannt) {
      video.kanalHandle = bekannt;
    }

    feld.value = "";
    listeUmschalten(name, video); // speichert, gleicht ab und zeigt neu an
    status.textContent = "✓ Gespeichert in " + LISTEN[name].titel;
  } catch (problem) {
    console.error(problem);
    status.textContent = "Keine Verbindung zu YouTube.";
  }
}

document.getElementById("merken-form").addEventListener("submit", videoMerken);
document
  .getElementById("merken-feld")
  .addEventListener("keydown", (ereignis) => {
    linkPerEnter = ereignis.key === "Enter";
  });

// ===== 5d. STATISTIK: DATEN SAMMELN =====

// Hier wird mitgeschrieben, was du schaust. Die Daten liegen NUR in diesem
// Browser (localStorage) und in deinem versteckten Drive-App-Ordner
// (statistik.json). Ins GitHub-Repo kommt davon nichts.
//   statVerlauf:    eine Zeile pro Abspielen bzw. pro gesehenem Video
//   statStartseite: jedes Video, das auf 🏠 aufgetaucht ist, und wie es endete
//                   ("gesehen", "abgehakt", "merkliste", "watchLater",
//                    "verpasst" oder null = noch da). Aus 📌/🕒 wieder
//                   herausgenommen = wieder null, "zurueckAm" sagt wann
//   statSitzung:    das Video, das gerade läuft (wird alle paar Sekunden gesichert)

const TAG_MS = 24 * 60 * 60 * 1000;

function statVerlaufLaden() {
  return JSON.parse(localStorage.getItem("statVerlauf") || "[]");
}

// Speichert den Verlauf (vorher werden Abbrüche zusammengefasst, siehe unten)
// und gibt den gespeicherten Verlauf zurück
function statVerlaufSpeichern(verlauf) {
  const zusammen = statVerlaufZusammenfassen(
    statLinkKanaeleZuordnen(statGeloeschteEntfernen(verlauf)),
  );
  try {
    localStorage.setItem("statVerlauf", JSON.stringify(zusammen));
  } catch (problem) {
    console.warn("Statistik konnte nicht gespeichert werden:", problem);
  }
  return zusammen;
}

// --- Von Hand gelöschte Einträge (✕ im Verlauf) ---

// localStorage "statGeloescht" und Drive "statistik-geloescht.json":
// { Schlüssel: wann gelöscht }. Nur aus der Liste nehmen reicht nicht, sonst
// bringen Drive, das andere Gerät, die Handy-App oder die Erweiterung den
// Eintrag beim nächsten Abgleich zurück.
//   YouTube:   "yt_" + Video-ID + "_" + Start
//   Streaming: "st_" + Dienst + "_" + Start
function statGeloeschtLaden() {
  return JSON.parse(localStorage.getItem("statGeloescht") || "{}");
}

function statGeloeschteEntfernen(verlauf) {
  const geloescht = statGeloeschtLaden();
  return verlauf.filter(
    (e) => geloescht["yt_" + e.id + "_" + e.start] === undefined,
  );
}

// Kleines ✕ vor dem Datum. schluessel: alle Schlüssel, die verschwinden sollen
function statLoeschZelle(e, titel, schluessel) {
  const zelle = { text: statUhrzeit(e.start), wert: e.start };
  const laeuftGerade =
    statSitzung && statSitzung.id === e.id && statSitzung.start === e.start;
  if (statBeispiel || laeuftGerade) {
    return zelle;
  }
  const huelle = statElement("span", "stat-loesch-zelle");
  const knopf = statElement("button", "stat-loeschen", "✕");
  knopf.type = "button";
  knopf.title = "Aus der Statistik löschen";
  knopf.setAttribute("aria-label", "„" + titel + "“ aus der Statistik löschen");
  knopf.addEventListener("click", () => {
    const sicher = confirm(
      "Bist du sicher?\n\n„" +
        titel +
        "“ (" +
        zelle.text +
        ") wird aus der Statistik gelöscht, auf allen Geräten.",
    );
    if (sicher) {
      statEintragLoeschen(schluessel);
    }
  });
  huelle.append(knopf, zelle.text);
  return { element: huelle, wert: zelle.wert };
}

function statEintragLoeschen(schluessel) {
  const geloescht = statGeloeschtLaden();
  for (const s of schluessel) {
    geloescht[s] = Date.now();
  }
  localStorage.setItem("statGeloescht", JSON.stringify(geloescht));
  statVerlaufSpeichern(statVerlaufLaden()); // nimmt Gelöschtes heraus

  const hoehe = window.scrollY; // beim Neuzeichnen an derselben Stelle bleiben
  statistikAnzeigen();
  window.scrollTo({ top: hoehe, behavior: "instant" });
  statistikAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
}

// Gelöscht bleibt gelöscht: beide Seiten zusammen
async function statGeloeschtAbgleichen() {
  const ausDrive = await driveLesen("statistik-geloescht.json", {});
  const zusammen = { ...ausDrive, ...statGeloeschtLaden() };
  localStorage.setItem("statGeloescht", JSON.stringify(zusammen));
  if (Object.keys(zusammen).length > Object.keys(ausDrive).length) {
    await driveSchreiben("statistik-geloescht.json", zusammen);
  }
}

// Ein Video wird oft in mehreren Anläufen geschaut: Seite neu geladen,
// App am Handy von Android geschlossen, Video nochmal angetippt …
// Jeder Anlauf endet dann als "abgebrochen". Wird dasselbe Video danach
// (innerhalb von 3 Tagen) fertig geschaut oder abgehakt, werden die
// Abbrüche in diesen Eintrag eingerechnet und verschwinden als eigene Zeile.
// "zusammengefasst" merkt sich, welche schon drin sind (falls Drive sie
// zurückbringt, werden sie nicht doppelt gezählt).
function statVerlaufZusammenfassen(verlauf) {
  verlauf.sort((a, b) => a.start - b.start);
  const weg = new Set();
  for (let i = 0; i < verlauf.length; i++) {
    const fertig = verlauf[i];
    if (!fertig.fertig) {
      continue;
    }
    for (let j = 0; j < i; j++) {
      const abbruch = verlauf[j];
      if (weg.has(j) || abbruch.fertig || abbruch.id !== fertig.id) {
        continue;
      }
      if (fertig.start - abbruch.ende > 3 * TAG_MS) {
        continue;
      }
      weg.add(j);
      const schluessel = abbruch.id + "_" + abbruch.start;
      fertig.zusammengefasst = fertig.zusammengefasst || [];
      if (fertig.zusammengefasst.includes(schluessel)) {
        continue; // schon eingerechnet
      }
      fertig.zusammengefasst.push(schluessel);
      // Wann jeder Anlauf lief (für die Pausen zwischen den Anläufen)
      fertig.anlaeufe = fertig.anlaeufe || [];
      fertig.anlaeufe.push({ start: abbruch.start, ende: abbruch.ende });
      fertig.gespielt += abbruch.gespielt;
      fertig.inhalt += abbruch.inhalt;
      fertig.position = Math.max(fertig.position || 0, abbruch.position || 0);
      fertig.vor = (fertig.vor || 0) + (abbruch.vor || 0);
      fertig.vorSek = (fertig.vorSek || 0) + (abbruch.vorSek || 0);
      fertig.zurueck = (fertig.zurueck || 0) + (abbruch.zurueck || 0);
      fertig.zurueckSek = (fertig.zurueckSek || 0) + (abbruch.zurueckSek || 0);
      // Erst geschaut, dann auf der Karte abgehakt = "✓ nach dem Schauen"
      if (fertig.art === "markiert" && abbruch.gespielt > 0) {
        fertig.art = "knopf";
      }
    }
  }
  return verlauf.filter((e, nr) => !weg.has(nr));
}

function statStartseiteLaden() {
  return JSON.parse(localStorage.getItem("statStartseite") || "{}");
}

function statStartseiteSpeichern(daten) {
  try {
    localStorage.setItem("statStartseite", JSON.stringify(daten));
  } catch (problem) {
    console.warn("Statistik konnte nicht gespeichert werden:", problem);
  }
}

// "handy" oder "pc" (Touch-Bildschirm = Handy)
// Fest eingestellt über die Statistik-Seite ("standpc", "laptop", "handy").
// Sonst: Touch = Handy, alles andere "pc" = PC oder Laptop (nicht festgelegt)
function statGeraet() {
  const fest = localStorage.getItem("geraet");
  if (fest) {
    return fest;
  }
  return window.matchMedia("(pointer: coarse)").matches ? "handy" : "pc";
}

const STAT_GERAETE = {
  standpc: { text: "🖥️ PC", farbe: "#338ced" },
  laptop: { text: "💻 Laptop", farbe: "#00a888" },
  handy: { text: "📱 Handy", farbe: "#e76624" },
  pc: { text: "PC oder Laptop (nicht festgelegt)", farbe: "#8a8a8a" },
};

// Von welchem Kanal kommt das Video? (auch bei Videos aus 📌/🕒)
function statHandle(video) {
  if (video.kanalHandle) {
    return video.kanalHandle;
  }
  return video.kanalEintrag ? video.kanalEintrag.handle : "?";
}

// Per Link hinzugefügte Videos: gehört der Kanal zu unseren Kanälen?
// Vergleicht die Kanal-ID (Upload-Playlist "UU…" = Kanal-ID "UC…")
// oder, wenn keine ID bekannt ist, den Kanalnamen mit den gespeicherten
// Kanal-Infos. Gibt den Handle zurück (z. B. "@vollmarcant") oder null.
function bekanntenKanalFinden(kanalId, name) {
  for (const handle of KANAELE.map((k) => k.handle).concat(ARCHIV_KANAELE)) {
    const info = JSON.parse(localStorage.getItem("kanal_" + handle) || "null");
    if (!info) {
      continue;
    }
    const idPasst =
      kanalId && info.uploadPlaylist
        ? info.uploadPlaylist.slice(2) === kanalId.slice(2)
        : false;
    if (idPasst || (!kanalId && name && info.name === name)) {
      return handle;
    }
  }
  return null;
}

// Alte Verlauf-Zeilen mit Handle "Link" dem echten Kanal zuordnen
function statLinkKanaeleZuordnen(verlauf) {
  for (const e of verlauf) {
    if (e.handle !== "Link") {
      continue;
    }
    const handle = bekanntenKanalFinden(e.kanalId, e.kanal);
    if (handle) {
      e.handle = handle;
      e.thema = statThema(handle);
    }
  }
  return verlauf;
}

// Thema zu einem Kanal-Handle (wie themaVon, nur mit dem Handle)
function statThema(handle) {
  for (const thema in THEMEN) {
    if (THEMEN[thema].includes(handle)) {
      return thema;
    }
  }
  return "Sonstiges";
}

// Woher wurde das Video gestartet? "home", "themen", "merkliste", "watchLater", "archiv"
function statQuelle(video) {
  if (video.quelle === "archiv") {
    return "archiv";
  }
  const liste = video.kanalEintrag
    ? listeVonHandle(video.kanalEintrag.handle)
    : null;
  if (liste) {
    return liste;
  }
  return seitenAnsicht === "themen" ? "themen" : "home";
}

// Wann wurde das Video hochgeladen? (Zeitpunkt in ms oder null)
// Achtung: In 📌/🕒 ist "datum" der Zeitpunkt des Hinzufügens.
function statHochgeladen(video) {
  if (video.hochgeladen) {
    return new Date(video.hochgeladen).getTime();
  }
  const ausListe =
    video.kanalEintrag && listeVonHandle(video.kanalEintrag.handle) !== null;
  if (ausListe || !video.datum) {
    return null;
  }
  return new Date(video.datum).getTime();
}

// Baut eine neue Zeile für den Verlauf
function statEintragBauen(video, art) {
  const handle = statHandle(video);
  const liste = video.kanalEintrag
    ? listeVonHandle(video.kanalEintrag.handle)
    : null;
  const jetzt = Date.now();
  return {
    id: video.id,
    titel: video.titel,
    kanal: video.kanal || handle,
    handle: handle,
    kanalId: video.kanalId, // nur bei Videos per Link (siehe bekanntenKanalFinden)
    thema: statThema(handle),
    sek: video.sekunden || 0, // Länge des Videos
    hochgeladen: statHochgeladen(video),
    hinzugefuegt: liste ? new Date(video.datum).getTime() : null, // in 📌/🕒 gelegt
    quelle: statQuelle(video),
    geraet: statGeraet(),
    start: jetzt,
    ende: jetzt,
    gespielt: 0, // echte Sekunden, die das Video lief
    inhalt: 0, // Video-Sekunden (bei 2x doppelt so viele wie gespielt)
    position: 0, // weiteste Stelle im Video (Sekunden)
    vor: 0, // wie oft vorgespult (z. B. Doppeltipp rechts)
    vorSek: 0, // wie viele Sekunden dabei übersprungen
    zurueck: 0, // wie oft zurückgespult
    zurueckSek: 0, // wie viele Sekunden zurück
    tempo: gewaehltesTempo,
    art: art, // "ende", "knopf", "markiert", "extern" oder "abgebrochen"
    fertig: false, // als gesehen markiert?
  };
}

// --- Das Video, das gerade im Player läuft ---

let statSitzung = JSON.parse(localStorage.getItem("statSitzung") || "null");
let statLetzterTick = Date.now();
let statTickZaehler = 0;
// Für die Tempo-Messung: Stelle im Video beim letzten Tick (null = lief nicht)
let statLetztePosition = null;
// Gemessenes Tempo der letzten Sekunden (für die 1x-Korrektur in Abschnitt 8)
let gemesseneTempi = [];

function statSitzungSichern() {
  if (statSitzung) {
    localStorage.setItem("statSitzung", JSON.stringify(statSitzung));
  } else {
    localStorage.removeItem("statSitzung");
  }
}

// Beendet das laufende Video und schreibt es in den Verlauf.
// art: wie es endete, fertig: wurde es als gesehen markiert?
function statSitzungBeenden(art, fertig) {
  if (!statSitzung) {
    return;
  }
  const eintrag = statSitzung;
  statSitzung = null;
  statSitzungSichern();

  eintrag.art = art;
  eintrag.fertig = fertig;
  if (art === "ende") {
    eintrag.position = eintrag.sek;
  }
  // Nur kurz angeklickt und gleich weg: nicht mitzählen
  if (!fertig && eintrag.gespielt < 5) {
    return;
  }
  const verlauf = statVerlaufLaden();
  verlauf.push(eintrag);
  statVerlaufSpeichern(verlauf);
}

// Wird beim Start eines Videos im Player aufgerufen
function statSitzungStarten(video) {
  statSitzungBeenden("abgebrochen", false); // vorheriges Video nicht fertig geschaut
  statSitzung = statEintragBauen(video, "abgebrochen");
  statLetzterTick = Date.now();
  statLetztePosition = null;
  statSitzungSichern();
}

// Ein Sprung im Video: sekunden > 0 = vorgespult, < 0 = zurückgespult
// (mehrere Doppeltipps innerhalb einer Sekunde zählen als ein Sprung)
function statSpulenZaehlen(sekunden) {
  if (statSitzung.vor === undefined) {
    statSitzung.vor = 0;
    statSitzung.vorSek = 0;
    statSitzung.zurueck = 0;
    statSitzung.zurueckSek = 0;
  }
  if (sekunden > 0) {
    statSitzung.vor++;
    statSitzung.vorSek += sekunden;
  } else {
    statSitzung.zurueck++;
    statSitzung.zurueckSek += -sekunden;
  }
}

// Läuft jede Sekunde: zählt, wie lange der Player wirklich spielt
function statTick() {
  const jetzt = Date.now();
  // Im Hintergrund prüft der Browser seltener, deshalb die echte Zeit nehmen
  // (höchstens 70 Sek., z. B. nach dem Aufwachen aus dem Ruhezustand)
  const vergangen = Math.min((jetzt - statLetzterTick) / 1000, 70);
  statLetzterTick = jetzt;

  if (player === null || !player.getPlayerState || !player.getCurrentTime) {
    return;
  }
  // Beim Spulen springt der Player kurz auf "lädt" (BUFFERING). Darum die
  // Stelle im Video auch dann weiter beobachten, sonst geht der Sprung verloren.
  if (playerUmzug) {
    // Player zieht ins Pop-up oder zurück: Stelle neu messen, kein Spulen zählen
    statLetztePosition = null;
    return;
  }
  const zustand = player.getPlayerState();
  const spielt = zustand === YT.PlayerState.PLAYING;
  const hatVideo =
    spielt ||
    zustand === YT.PlayerState.PAUSED ||
    zustand === YT.PlayerState.BUFFERING;
  if (!hatVideo) {
    statLetztePosition = null;
    gemesseneTempi = [];
    return;
  }

  // Tempo messen: wie weit ist das Video in dieser Zeit vorangekommen?
  // So zählt auch das gedrückt gehaltene 2x mit, das YouTube nicht meldet.
  // Spulen (Sprung nach vorne oder zurück) wird nicht als Tempo gewertet.
  const knopfTempo = player.getPlaybackRate ? player.getPlaybackRate() : 1;
  const position = player.getCurrentTime();
  let schritt = spielt ? vergangen * knopfTempo : 0; // Ersatz, falls nicht messbar
  if (statLetztePosition !== null && vergangen > 0) {
    const gemessen = position - statLetztePosition;
    const hoechstens = spielt ? vergangen * 2 + 0.6 : 0.6;
    if (gemessen >= -0.3 && gemessen <= hoechstens) {
      if (spielt) {
        schritt = Math.max(gemessen, 0);
        gemesseneTempi.push(schritt / vergangen);
        gemesseneTempi = gemesseneTempi.slice(-3); // die letzten 3 Sekunden
      }
    } else {
      gemesseneTempi = []; // gespult
      const sprung = gemessen - schritt;
      // Erst ab 2 Sekunden als Spulen zählen (kleine Ruckler ignorieren)
      if (statSitzung && Math.abs(sprung) >= 2) {
        statSpulenZaehlen(sprung);
      }
    }
  }
  statLetztePosition = position;

  if (!spielt) {
    gemesseneTempi = [];
    return;
  }
  if (!statSitzung) {
    return;
  }
  statSitzung.gespielt += vergangen;
  statSitzung.inhalt += schritt;
  statSitzung.tempo = knopfTempo;
  statSitzung.ende = jetzt;
  statSitzung.position = Math.max(statSitzung.position, position);

  statTickZaehler = statTickZaehler + 1;
  if (statTickZaehler % 10 === 0) {
    statSitzungSichern(); // alle 10 Sekunden, falls das Fenster zugeht
  }
}

setInterval(statTick, 1000);
window.addEventListener("pagehide", statSitzungSichern);

// Lief beim letzten Schließen noch ein Video? Dann als abgebrochen eintragen.
statSitzungBeenden("abgebrochen", false);

// Ab wann die Statistik gilt: Merge von Pull Request #3 (17.12.2026, 22:48 Uhr).
// Alles davor wird gelöscht (auch was der Drive-Abgleich zurückbringen würde).
// Startseiten-Videos, die schon vorher hochgeladen wurden, fallen auch raus,
// weil ihre 7 Tage auf 🏠 nicht komplett erfasst sind.
const STATISTIK_SEIT = 1797544136000;

function statAlteDatenEntfernen(verlauf, startseite) {
  const neuerVerlauf = verlauf.filter((e) => e.start >= STATISTIK_SEIT);
  for (const id in startseite) {
    const e = startseite[id];
    if (
      e.hochgeladen < STATISTIK_SEIT ||
      e.erstmals < STATISTIK_SEIT ||
      (e.endeAm && e.endeAm < STATISTIK_SEIT)
    ) {
      delete startseite[id];
    }
  }
  return neuerVerlauf;
}

statVerlaufSpeichern(
  statAlteDatenEntfernen(statVerlaufLaden(), statStartseiteLaden()),
);
(() => {
  const startseite = statStartseiteLaden();
  statAlteDatenEntfernen([], startseite);
  statStartseiteSpeichern(startseite);
})();

// --- Externe Videos (NFL, F1 …): wann auf YouTube geöffnet ---

function statExternMerken(video) {
  const extern = JSON.parse(localStorage.getItem("statExtern") || "{}");
  extern[video.id] = Date.now();
  // Nach 7 Tagen vergessen
  for (const id in extern) {
    if (extern[id] < Date.now() - 7 * TAG_MS) {
      delete extern[id];
    }
  }
  localStorage.setItem("statExtern", JSON.stringify(extern));
}

// Wird bei JEDEM "gesehen" aufgerufen (Ende, ✓ Fertig, ✓ auf der Karte)
function statErledigt(video, art) {
  if (statSitzung && statSitzung.id === video.id) {
    statSitzungBeenden(art || "knopf", true);
    statStartseiteErgebnis(video.id, "gesehen");
  } else {
    const extern = JSON.parse(localStorage.getItem("statExtern") || "{}");
    const eintrag = statEintragBauen(
      video,
      extern[video.id] ? "extern" : "markiert",
    );
    eintrag.fertig = true;
    if (extern[video.id]) {
      // Auf YouTube geschaut: das zählt mit der vollen Länge (Tempo unbekannt)
      eintrag.start = extern[video.id];
      eintrag.gespielt = eintrag.sek;
      eintrag.inhalt = eintrag.sek;
      eintrag.position = eintrag.sek;
      eintrag.tempo = 1;
    }
    const verlauf = statVerlaufLaden();
    verlauf.push(eintrag);
    statVerlaufSpeichern(verlauf);
    statStartseiteErgebnis(
      video.id,
      eintrag.art === "markiert" ? "abgehakt" : "gesehen",
    );
  }
  statistikAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
}

// --- Startseite: was kam, was wurde geschaut, was verpasst ---

// Trägt ein, wie ein Video von der Startseite verschwunden ist
function statStartseiteErgebnis(videoId, ergebnis) {
  const daten = statStartseiteLaden();
  const eintrag = daten[videoId];
  if (!eintrag) {
    return; // war nie auf 🏠 (z. B. Archiv oder Link)
  }
  const inListe = eintrag.ende in LISTEN;
  if (inListe && ergebnis === "gesehen") {
    eintrag.spaeterGesehen = Date.now(); // erst in 📌/🕒, dann geschaut
  } else if (
    inListe &&
    ergebnis === "abgehakt" &&
    !eintrag.spaeterGesehen // schon geschaut bleibt geschaut
  ) {
    eintrag.ende = "abgehakt"; // in 📌/🕒 ohne Schauen abgehakt
    eintrag.endeAm = Date.now();
  } else if (!eintrag.ende || eintrag.ende === "verpasst") {
    eintrag.ende = ergebnis;
    eintrag.endeAm = Date.now();
  } else {
    return;
  }
  statStartseiteSpeichern(daten);
}

// Steht ein Video in der Statistik noch als "in 📌/🕒 gelegt", obwohl es bis
// "zurueckAm" ungeschaut herausgenommen wurde?
function statListeVeraltet(eintrag, zurueckAm) {
  return (
    eintrag.ende in LISTEN &&
    !eintrag.spaeterGesehen &&
    eintrag.endeAm <= zurueckAm
  );
}

// Aus 📌/🕒 herausgenommene Videos: ungeschaut = wieder offen (und nach
// 7 Tagen "verpasst"), mit ✓ abgehakt = "abgehakt". Liest das aus den
// "_entfernt"-Listen, gilt deshalb auch für andere Geräte und für früher
// herausgenommene Videos.
function statHerausgenommeneZuruecksetzen(daten) {
  const drin = new Set();
  const entferntAm = {}; // Video-ID -> wann zuletzt herausgenommen
  for (const name in LISTEN) {
    for (const video of listeLaden(name)) {
      drin.add(video.id);
    }
    const entfernt = entferntLaden(name);
    for (const id in entfernt) {
      entferntAm[id] = Math.max(entferntAm[id] || 0, entfernt[id]);
    }
  }
  const betroffen = Object.keys(daten).filter(
    (id) =>
      !drin.has(id) && // nur verschoben oder wieder hineingelegt
      entferntAm[id] !== undefined &&
      statListeVeraltet(daten[id], entferntAm[id]),
  );
  if (betroffen.length === 0) {
    return;
  }

  const verlauf = statVerlaufLaden();
  const geloescht = Object.keys(statGeloeschtLaden());
  const gesehen = gesehenLaden();
  for (const id of betroffen) {
    const eintrag = daten[id];
    const erledigt = verlauf.find(
      (e) => e.id === id && e.fertig && e.start >= eintrag.endeAm,
    );
    if (erledigt) {
      if (erledigt.art === "markiert") {
        eintrag.ende = "abgehakt";
        eintrag.endeAm = erledigt.start;
      }
      continue;
    }
    // Gesehen, aber die Zeile im Verlauf fehlt (gelöscht oder noch nicht
    // abgeglichen): dann ist unklar, was war -> nichts ändern
    if (
      gesehen[id] >= eintrag.endeAm ||
      geloescht.some((s) => s.startsWith("yt_" + id + "_"))
    ) {
      continue;
    }
    eintrag.ende = null;
    eintrag.endeAm = null;
    eintrag.zurueckAm = entferntAm[id];
  }
}

// Wird bei jedem Aufbau der Startseite aufgerufen (hauptlisteZusammenstellen)
function statStartseiteAktualisieren(passende, ungesehen) {
  const daten = statStartseiteLaden();
  const gesehen = gesehenLaden();
  const jetzt = Date.now();

  // Neu aufgetauchte Videos eintragen (nur aus den normalen 7 Tagen)
  for (const video of ungesehen) {
    const hochgeladen = video.datum.getTime();
    let eintrag = daten[video.id];
    if (!eintrag) {
      if (
        hochgeladen < jetzt - TAGE_ZURUECK * TAG_MS ||
        hochgeladen < STATISTIK_SEIT
      ) {
        continue;
      }
      const handle = video.kanalEintrag.handle;
      eintrag = {
        titel: video.titel,
        kanal: video.kanal,
        handle: handle,
        thema: statThema(handle),
        sek: video.sekunden || 0,
        hochgeladen: hochgeladen,
        erstmals: jetzt,
        zuletzt: jetzt,
        ende: null,
        endeAm: null,
      };
      daten[video.id] = eintrag;
    }
    eintrag.zuletzt = jetzt;
  }

  statHerausgenommeneZuruecksetzen(daten);

  // Inzwischen gesehen (z. B. auf dem anderen Gerät)?
  for (const video of passende) {
    const eintrag = daten[video.id];
    const offen = eintrag && (!eintrag.ende || eintrag.ende === "verpasst");
    if (offen && gesehen[video.id] !== undefined) {
      eintrag.ende = "gesehen";
      eintrag.endeAm = gesehen[video.id];
    }
  }

  // Nach 7 Tagen nicht geschaut = verpasst
  for (const id in daten) {
    const eintrag = daten[id];
    const ablauf = eintrag.hochgeladen + TAGE_ZURUECK * TAG_MS;
    if (!eintrag.ende && ablauf < jetzt) {
      eintrag.ende = "verpasst";
      // Erst nach Ablauf aus 📌/🕒 genommen: verpasst ab dann
      eintrag.endeAm = Math.max(ablauf, eintrag.zurueckAm || 0);
    }
  }

  statStartseiteSpeichern(daten);
}

// --- Abgleich mit Google Drive (statistik.json) ---

// Welches Ergebnis gewinnt, wenn zwei Geräte etwas anderes sagen?
const STAT_ERGEBNIS_RANG = {
  gesehen: 4,
  abgehakt: 3,
  merkliste: 2,
  watchLater: 2,
  verpasst: 1,
};

function statStartseiteZusammenfuehren(lokal, ausDrive) {
  for (const id in ausDrive) {
    const fremd = ausDrive[id];
    const eigen = lokal[id];
    if (!eigen) {
      lokal[id] = fremd;
      continue;
    }
    eigen.erstmals = Math.min(eigen.erstmals, fremd.erstmals);
    eigen.zuletzt = Math.max(eigen.zuletzt, fremd.zuletzt);
    // Aus 📌/🕒 herausgenommen: "in der Liste" von davor gilt nicht mehr
    // (sonst brächte der höhere Rang es immer wieder zurück)
    const zurueckAm = Math.max(eigen.zurueckAm || 0, fremd.zurueckAm || 0);
    if (zurueckAm) {
      eigen.zurueckAm = zurueckAm;
      for (const seite of [eigen, fremd]) {
        if (statListeVeraltet(seite, zurueckAm)) {
          seite.ende = null;
          seite.endeAm = null;
        }
      }
    }
    // Von Hand "Extern gesehen" gesetzt oder zurückgenommen: das Neueste gilt
    const externEigen = eigen.externAm || 0;
    const externFremd = fremd.externAm || 0;
    if (externEigen !== externFremd) {
      if (externFremd > externEigen) {
        eigen.ende = fremd.ende;
        eigen.endeAm = fremd.endeAm;
        eigen.spaeterGesehen = fremd.spaeterGesehen;
        eigen.externAm = fremd.externAm;
      }
      continue;
    }
    const rangEigen = STAT_ERGEBNIS_RANG[eigen.ende] || 0;
    const rangFremd = STAT_ERGEBNIS_RANG[fremd.ende] || 0;
    if (rangFremd > rangEigen) {
      eigen.ende = fremd.ende;
      eigen.endeAm = fremd.endeAm;
    }
    if (fremd.spaeterGesehen && !eigen.spaeterGesehen) {
      eigen.spaeterGesehen = fremd.spaeterGesehen;
    }
  }
  return lokal;
}

// Gleiche Zeile auf zwei Seiten: Welches Gerät gilt? Die neueste Zuordnung
// von Hand (geraetAm), sonst ein festes Gerät statt "pc" (nicht festgelegt)
function statGeraetGewinner(eigen, fremd) {
  const amEigen = eigen.geraetAm || 0;
  const amFremd = fremd.geraetAm || 0;
  const nimmFremd =
    amFremd > amEigen || (amFremd === amEigen && eigen.geraet === "pc");
  const gewinner = nimmFremd ? fremd : eigen;
  return gewinner.geraetAm
    ? { geraet: gewinner.geraet, geraetAm: gewinner.geraetAm }
    : { geraet: gewinner.geraet };
}

// Verlauf-Tabelle: einen Eintrag von Hand PC oder Laptop zuordnen
function statGeraetZuordnen(eintrag, geraet) {
  const neu = { geraet: geraet, geraetAm: Date.now() };
  const passt = (e) => e.id === eintrag.id && e.start === eintrag.start;
  if (statSitzung && passt(statSitzung)) {
    Object.assign(statSitzung, neu); // das Video läuft gerade noch
    statSitzungSichern();
  }
  const verlauf = statVerlaufLaden();
  for (const e of verlauf.filter(passt)) {
    Object.assign(e, neu);
  }
  statVerlaufSpeichern(verlauf);

  const hoehe = window.scrollY; // beim Neuzeichnen an derselben Stelle bleiben
  statistikAnzeigen();
  window.scrollTo({ top: hoehe, behavior: "instant" });
  statistikAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
}

// Spalte "Gerät": Knöpfe PC / Laptop bei Einträgen ohne festes Gerät (und bei
// von Hand zugeordneten, falls man sich verklickt hat), sonst nur der Text
function statGeraetZelle(e) {
  if (statBeispiel || (e.geraet !== "pc" && !e.geraetAm)) {
    return (STAT_GERAETE[e.geraet] || STAT_GERAETE.pc).text;
  }
  const wahl = statElement("div", "stat-geraet-wahl");
  for (const g of ["standpc", "laptop"]) {
    const knopf = statElement("button", "archiv-knopf", STAT_GERAETE[g].text);
    knopf.classList.toggle("aktiv", e.geraet === g);
    knopf.addEventListener("click", () => statGeraetZuordnen(e, g));
    wahl.append(knopf);
  }
  return { element: wahl };
}

// --- Abgehakte Videos von Hand als "extern gesehen" markieren ---

// Macht aus einer Verlauf-Zeile "extern" (zählt mit voller Länge, wie NFL/F1)
// oder nimmt das wieder zurück. externAm = wann geändert (für den Abgleich)
function statExternAnwenden(e, extern, am) {
  if (extern !== (e.art === "extern")) {
    const dazu = extern ? e.sek : -e.sek;
    e.gespielt = Math.max(0, e.gespielt + dazu);
    e.inhalt = Math.max(0, e.inhalt + dazu);
    e.position = extern ? e.sek : 0;
    if (extern) {
      e.tempo = 1;
      e.art = "extern";
    } else {
      e.art = e.gespielt > 0 ? "knopf" : "markiert";
    }
  }
  e.externAm = am;
}

// Dasselbe für 🏠: "abgehakt" wird "gesehen" bzw. "in 📌/🕒 gelegt und
// später geschaut", wenn das Video in einer Liste lag
function statStartseiteExtern(e, extern, am) {
  const daten = statStartseiteLaden();
  const eintrag = daten[e.id];
  if (!eintrag) {
    return; // war nie auf 🏠 (z. B. Archiv oder Link)
  }
  if (extern && eintrag.ende === "abgehakt") {
    if (e.quelle in LISTEN) {
      eintrag.ende = e.quelle;
      eintrag.endeAm = e.hinzugefuegt || e.start;
      eintrag.spaeterGesehen = e.start;
    } else {
      eintrag.ende = "gesehen";
      eintrag.endeAm = e.start;
    }
  } else if (!extern && eintrag.externAm) {
    eintrag.ende = "abgehakt";
    eintrag.endeAm = e.start;
    delete eintrag.spaeterGesehen;
  } else {
    return;
  }
  eintrag.externAm = am;
  statStartseiteSpeichern(daten);
}

function statExternSetzen(eintrag, extern) {
  const jetzt = Date.now();
  const verlauf = statVerlaufLaden();
  for (const e of verlauf) {
    if (e.id === eintrag.id && e.start === eintrag.start) {
      statExternAnwenden(e, extern, jetzt);
      statStartseiteExtern(e, extern, jetzt);
    }
  }
  statVerlaufSpeichern(verlauf);

  const hoehe = window.scrollY; // beim Neuzeichnen an derselben Stelle bleiben
  statistikAnzeigen();
  window.scrollTo({ top: hoehe, behavior: "instant" });
  statistikAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
}

// Spalte "Wie": bei nur abgehakten Videos ein Knopf "Extern gesehen",
// bei von Hand markierten ein ↩ zum Zurücknehmen, sonst nur der Text
function statWieZelle(e) {
  const text = STAT_ARTEN[e.art] || e.art;
  if (statBeispiel || (e.art !== "markiert" && !e.externAm)) {
    return text;
  }
  const extern = e.art === "extern";
  const zelle = statElement("div", "stat-wie-zelle");
  const knopf = statElement(
    "button",
    "archiv-knopf",
    extern ? "↩" : "Extern gesehen",
  );
  knopf.type = "button";
  knopf.title = extern
    ? "Zurücknehmen: doch nicht extern gesehen"
    : "Woanders geschaut: zählt als geschaut, mit voller Videolänge";
  knopf.setAttribute("aria-label", knopf.title + " („" + e.titel + "“)");
  knopf.addEventListener("click", () => statExternSetzen(e, !extern));
  zelle.append(extern ? "Extern gesehen" : text, knopf);
  return { element: zelle };
}

let statAbgleichLaeuft = false;
let statAbgleichNochmal = false;

async function statistikAbgleichen() {
  if (googleZugang === null) {
    return; // nicht verbunden -> nichts zu tun
  }
  if (statAbgleichLaeuft) {
    statAbgleichNochmal = true;
    return;
  }
  statAbgleichLaeuft = true;

  try {
    await statGeloeschtAbgleichen(); // zuerst, damit nichts zurückkommt
    await streamingTitelAbgleichen();
    const ausDrive = await driveLesen("statistik.json", {});

    // Verlauf: alle Zeilen beider Seiten (gleiche Zeile = gleiches Video + gleicher Start)
    // Gibt es eine Zeile auf beiden Seiten, gewinnt die mit mehr
    // eingerechneten Abbrüchen bzw. die zuletzt geänderte.
    const verlauf = statVerlaufLaden();
    const nachSchluessel = new Map(
      verlauf.map((e, nr) => [e.id + "_" + e.start, nr]),
    );
    for (const eintrag of ausDrive.verlauf || []) {
      const nr = nachSchluessel.get(eintrag.id + "_" + eintrag.start);
      if (nr === undefined) {
        verlauf.push(eintrag);
        continue;
      }
      const eigen = verlauf[nr];
      const geraet = statGeraetGewinner(eigen, eintrag);
      const mehrDrin =
        (eintrag.zusammengefasst || []).length >
        (eigen.zusammengefasst || []).length;
      if (mehrDrin || (eintrag.fertig && !eigen.fertig)) {
        verlauf[nr] = eintrag;
      }
      Object.assign(verlauf[nr], geraet);
      // Von Hand "Extern gesehen": die neueste Änderung gilt
      const extern =
        (eintrag.externAm || 0) > (eigen.externAm || 0) ? eintrag : eigen;
      if (extern.externAm && verlauf[nr] !== extern) {
        statExternAnwenden(
          verlauf[nr],
          extern.art === "extern",
          extern.externAm,
        );
      }
    }
    const startseite = statStartseiteZusammenfuehren(
      statStartseiteLaden(),
      ausDrive.startseite || {},
    );
    const bereinigt = statVerlaufSpeichern(
      statAlteDatenEntfernen(verlauf, startseite),
    );
    statStartseiteSpeichern(startseite);

    await driveSchreiben("statistik.json", {
      verlauf: bereinigt,
      startseite: startseite,
    });
    console.log(
      "Statistik mit Drive abgeglichen:",
      verlauf.length,
      "Verlauf-Zeilen,",
      Object.keys(startseite).length,
      "Startseiten-Videos",
    );
  } catch (problem) {
    console.error("Statistik-Abgleich fehlgeschlagen:", problem);
  } finally {
    statAbgleichLaeuft = false;
    if (statAbgleichNochmal) {
      statAbgleichNochmal = false;
      statistikAbgleichen();
    }
  }
}

// ===== 6. ANZEIGE =====

let angezeigteVideos = []; // die Videos, die gerade auf der Seite stehen
let ansicht = "neueste"; // "neueste" (🏠) oder "themen" (🗂️), umgeschaltet über die Seitenleiste
let zugeklappteThemen = JSON.parse(localStorage.getItem("zugeklappt") || "[]");

// Macht aus einem Datum einen Text wie "vor 3 Stunden" oder "vor 2 Tagen"
function wieLangeHer(datum) {
  const stunden = Math.floor((new Date() - datum) / (1000 * 60 * 60));

  if (stunden < 1) {
    return "gerade eben";
  }
  if (stunden === 1) {
    return "vor 1 Stunde";
  }
  if (stunden < 24) {
    return "vor " + stunden + " Stunden";
  }

  const tage = Math.floor(stunden / 24);
  if (tage === 1) {
    return "vor 1 Tag";
  }
  if (tage < 30) {
    return "vor " + tage + " Tagen";
  }

  // Für alte Archiv-Videos: Monate und Jahre
  const monate = Math.floor(tage / 30);
  if (monate === 1) {
    return "vor 1 Monat";
  }
  if (monate < 12) {
    return "vor " + monate + " Monaten";
  }
  const jahre = Math.floor(tage / 365);
  if (jahre === 1) {
    return "vor 1 Jahr";
  }
  return "vor " + jahre + " Jahren";
}

// Macht aus einer Aufrufzahl einen kurzen Text, z. B. 1234567 -> "1,2 Mio. Aufrufe"
function aufrufeAlsText(zahl) {
  if (zahl >= 1000000) {
    return (zahl / 1000000).toFixed(1).replace(".", ",") + " Mio. Aufrufe";
  }
  if (zahl >= 1000) {
    return Math.round(zahl / 1000) + " Tsd. Aufrufe";
  }
  return zahl + " Aufrufe";
}

// Macht aus Sekunden einen Text wie "1 Std. 9 Min." oder "42 Min."
function gesamtdauerAlsText(sekunden) {
  const stunden = Math.floor(sekunden / 3600);
  const minuten = Math.floor((sekunden % 3600) / 60);
  if (stunden > 0) {
    return stunden + " Std. " + minuten + " Min.";
  }
  return minuten + " Min.";
}

// Sucht das Thema eines Videos in THEMEN (sonst "Sonstiges")
function themaVon(video) {
  for (const thema in THEMEN) {
    if (THEMEN[thema].includes(video.kanalEintrag.handle)) {
      return thema;
    }
  }
  return "Sonstiges";
}

// Baut die Karte für ein einzelnes Video
function karteBauen(video) {
  const karte = document.createElement("li");
  karte.className = "video-karte";
  karte.dataset.id = video.id;

  const bild = document.createElement("img");
  bild.className = "vorschaubild";
  bild.src = video.bild;
  bild.alt = "";
  bild.loading = "lazy";

  const info = document.createElement("div");
  info.className = "video-info";

  const titel = document.createElement("h3");
  titel.className = "video-titel";
  titel.textContent = video.titel;

  const unten = document.createElement("div");
  unten.className = "video-unten";

  const meta = document.createElement("p");
  meta.className = "video-meta";
  meta.textContent =
    video.kanal +
    " · " +
    wieLangeHer(video.datum) +
    " · " +
    dauerAlsText(video.sekunden);

  // Im Archiv zusätzlich die Aufrufe zeigen
  if (video.quelle === "archiv") {
    meta.textContent += " · " + aufrufeAlsText(video.aufrufe || 0);
  }
  const knopf = document.createElement("button");
  knopf.className = "gesehen-knopf";
  knopf.textContent = "✓ Gesehen";
  knopf.title = "Als gesehen markieren";
  knopf.addEventListener("click", (ereignis) => {
    ereignis.stopPropagation(); // sonst würde der Klick auch das Video starten
    videoErledigt(video);
  });

  unten.append(meta);

  // 📌 Merkliste und 🕒 Watch Later. Steht das Video schon in der Liste,
  // ist der Knopf hell, und ein Klick nimmt es wieder heraus.
  const inListe = inWelcherListe(video.id);
  for (const name in LISTEN) {
    const listenKnopf = document.createElement("button");
    listenKnopf.className = "gesehen-knopf listen-knopf";
    listenKnopf.textContent = LISTEN[name].symbol;
    if (inListe === name) {
      listenKnopf.classList.add("aktiv");
      listenKnopf.title = "Aus " + LISTEN[name].titel + " herausnehmen";
    } else {
      listenKnopf.title = "In " + LISTEN[name].titel + " legen";
    }
    listenKnopf.addEventListener("click", (ereignis) => {
      ereignis.stopPropagation(); // sonst würde der Klick auch das Video starten
      listeUmschalten(name, video);
    });
    unten.append(listenKnopf);
  }

  unten.append(knopf);
  info.append(titel, unten);
  karte.append(bild, info);
  kartenBalkenSetzen(karte, video.id); // Weiterschauen: wie weit schon geschaut
  karte.addEventListener("click", () => videoAbspielen(video));
  return karte;
}

// Baut eine Liste (Raster) aus mehreren Karten
function listeBauen(videos) {
  const liste = document.createElement("ul");
  liste.className = "video-liste";
  for (const video of videos) {
    liste.append(karteBauen(video));
  }
  return liste;
}

// Baut einen auf- und zuklappbaren Abschnitt für ein Thema
function abschnittBauen(thema, videos) {
  const abschnitt = document.createElement("details");
  abschnitt.className = "thema-abschnitt";
  abschnitt.open = !zugeklappteThemen.includes(thema);

  let sekunden = 0;
  for (const video of videos) {
    sekunden = sekunden + video.sekunden;
  }

  let anzahlText = videos.length + " Videos";
  if (videos.length === 1) {
    anzahlText = "1 Video";
  }

  const kopf = document.createElement("summary");
  kopf.textContent =
    thema + " · " + anzahlText + " · " + gesamtdauerAlsText(sekunden);

  // Merken, welche Abschnitte zugeklappt sind
  abschnitt.addEventListener("toggle", () => {
    if (abschnitt.open) {
      zugeklappteThemen = zugeklappteThemen.filter((t) => t !== thema);
    } else if (!zugeklappteThemen.includes(thema)) {
      zugeklappteThemen.push(thema);
    }
    localStorage.setItem("zugeklappt", JSON.stringify(zugeklappteThemen));
  });

  abschnitt.append(kopf, listeBauen(videos));
  return abschnitt;
}

// Zeigt die Videos an: als eine Liste oder nach Themen sortiert
function videosAnzeigen(videos) {
  angezeigteVideos = videos;

  const bereich = document.getElementById("video-bereich");
  bereich.innerHTML = ""; // erst einmal leeren

  if (ansicht === "neueste") {
    bereich.append(listeBauen(videos));
  } else {
    const reihenfolge = Object.keys(THEMEN).concat(["Sonstiges"]);
    for (const thema of reihenfolge) {
      const videosImThema = videos.filter((video) => themaVon(video) === thema);
      if (videosImThema.length > 0) {
        bereich.append(abschnittBauen(thema, videosImThema));
      }
    }
  }

  statusAktualisieren();
}

// Markiert ein Video als gesehen und nimmt es aus der Anzeige
// art (für die Statistik): "ende", "knopf" oder leer (✓ auf der Karte)
function videoErledigt(video, art) {
  statErledigt(video, art);
  alsGesehenMarkieren(video.id);
  fortschrittEntfernen(video.id); // Weiterschauen: fertig, also von vorn
  // Video eines Archiv-Kanals -> auch dauerhaft in der Archiv-Liste merken
  const kanal = video.kanalHandle || video.kanalEintrag.handle;
  if (video.quelle === "archiv" || ARCHIV_KANAELE.includes(kanal)) {
    archivGesehenMarkieren(video.id);
  }
  for (const name in LISTEN) {
    ausListeEntfernen(name, video.id);
    listeAbgleichen(name); // läuft im Hintergrund
  }
  gesehenAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
  hauptlisteZusammenstellen();
  seitenAnsichtAnzeigen(); // falls rechts gerade eine Liste/ein Archiv offen ist
}

let kanalVideos = []; // passende Kanal-Videos vom letzten Laden

// Baut die normale Liste (🏠 und 🗂️): Kanal-Videos ohne Gesehenes
// und ohne alles, was in 📌 oder 🕒 liegt. Neueste zuerst.
function hauptlisteZusammenstellen() {
  const gemerkt = listeLaden("merkliste");
  const spaeter = listeLaden("watchLater");
  const inEinerListe = (video) =>
    gemerkt.some((m) => m.id === video.id) ||
    spaeter.some((s) => s.id === video.id);

  const passende = kanalVideos.filter((video) => !inEinerListe(video));
  const ungesehen = passende.filter(istUngesehen);
  ungesehen.sort((a, b) => b.datum - a.datum);
  statStartseiteAktualisieren(passende, ungesehen);
  videosAnzeigen(ungesehen);
  hauptlisteStand = listenStand();
  return { passende: passende, ungesehen: ungesehen };
}

// Wovon die Hauptliste abhängt. Der Abgleich baut sie nur neu auf, wenn sich
// das seit dem letzten Anzeigen geändert hat.
let hauptlisteStand = null;

function listenStand() {
  return ["gesehen", "merkliste", "watchLater"]
    .map((name) => localStorage.getItem(name))
    .join("|");
}

// Zeigt oben an, wie viele Videos noch übrig sind
function statusAktualisieren() {
  const anzahl = angezeigteVideos.length;
  const status = document.getElementById("status");

  if (anzahl === 0) {
    status.textContent = "Alles gesehen. Zeit für etwas anderes!";
  } else if (anzahl === 1) {
    status.textContent = "1 neues Video";
  } else {
    status.textContent = anzahl + " neue Videos";
  }
  // Zeigen, dass gerade der längere Zeitraum zu sehen ist
  if (tageAktuell !== TAGE_ZURUECK) {
    status.textContent += " (letzte " + tageAktuell + " Tage)";
  }
}

// ===== 7. PLAYER =====

let player = null; // der YouTube-Player (wird beim ersten Klick erstellt)
let playerApiBereit = false; // ist die YouTube-Bibliothek schon geladen?
let aktuellesVideo = null; // welches Video gerade läuft

// Diese Funktion ruft die YouTube-Bibliothek von selbst auf, sobald sie geladen ist.
// Der Name ist von YouTube vorgegeben und darf nicht geändert werden.
function onYouTubeIframeAPIReady() {
  playerApiBereit = true;
  // Player schon jetzt (ohne Video) im Hintergrund vorbereiten. Dann lädt
  // YouTube seine Player-Dateien, bevor du klickst, und der Klick startet
  // nur noch das Video statt erst den ganzen Player aufzubauen.
  setTimeout(playerVorbereiten, 1500);
}

let playerBereit = false; // hat YouTube den Player fertig aufgebaut (onReady)?
let wartendesVideo = null; // Klick kam, bevor der Player bereit war

function playerVorbereiten() {
  if (player !== null) {
    return;
  }
  playerErstellen(document.getElementById("player"), null);
}

// Baut einen YouTube-Player in ziel (ein Element, auch im Pop-up-Fenster).
// laden: { videoId, startSeconds } oder null (Player ohne Video vorbereiten)
function playerErstellen(ziel, laden) {
  playerBereit = false;
  wartendesVideo = laden;
  player = new YT.Player(ziel, {
    playerVars: {
      autoplay: 1,
      rel: 0,
      fs: 0, // YouTubes Vollbild-Knopf aus, wir haben einen eigenen (⛶)
      playsinline: 1,
      origin: window.location.origin,
    },
    events: {
      onReady: playerIstBereit,
      onStateChange: playerStatusGeaendert,
      onPlaybackRateChange: tempoPruefenGleich,
      onError: playerFehler,
    },
  });
}

function playerIstBereit() {
  playerBereit = true;
  if (wartendesVideo) {
    const v = wartendesVideo;
    wartendesVideo = null;
    const laden = { videoId: v.videoId, startSeconds: v.startSeconds };
    // Umzug ins Pop-up oder zurück: Lautstärke mitnehmen
    if (typeof v.lautstaerke === "number") {
      player.setVolume(v.lautstaerke);
      if (v.stumm) {
        player.mute();
      }
    }
    if (v.pausiert) {
      player.cueVideoById(laden); // war pausiert: an der Stelle warten
    } else {
      player.loadVideoById(laden);
    }
  }
}

// --- Vorschau über dem Player: Vorschaubild + Ladekreis statt Schwarz ---
let vorschauZeitgeber = null;

function vorschauLaden(video) {
  const vorschau = document.getElementById("player-vorschau");
  vorschau.style.backgroundImage = video.bild ? 'url("' + video.bild + '")' : "";
  vorschau.querySelector(".vorschau-text").hidden = true;
  vorschau.querySelector(".lade-kreis").hidden = false;
  vorschau.hidden = false;
  // Spätestens nach 6 Sekunden den Player zeigen, falls YouTube z. B. den
  // automatischen Start blockiert und auf einen Tipp auf ▶ wartet
  clearTimeout(vorschauZeitgeber);
  vorschauZeitgeber = setTimeout(vorschauAusblenden, 6000);
}

function vorschauAusblenden() {
  clearTimeout(vorschauZeitgeber);
  document.getElementById("player-vorschau").hidden = true;
}

// Tipp auf die Vorschau: Video direkt starten
document.getElementById("player-vorschau").addEventListener("click", () => {
  if (aktuellesVideo === null || player === null || !player.playVideo) {
    return;
  }
  player.playVideo();
  vorschauAusblenden();
});

// --- NFL, F1 …: auf YouTube öffnen oder im eigenen Player? (⚙) ---
// localStorage "externImPlayer": Liste der Handles, die trotz extern: true
// im Player laufen sollen (zum Ausprobieren, ob es dort geht)
function externImPlayerLaden() {
  return JSON.parse(localStorage.getItem("externImPlayer") || "[]");
}

// Öffnet das Video auf YouTube statt im Player?
function videoExtern(video) {
  const handle = externHandle(video);
  const kanal = KANAELE.find((k) => k.handle === handle);
  if (!video.kanalEintrag.extern && !kanal?.extern) {
    return false;
  }
  // Nicht einbettbar: geht nie im Player
  if (video.einbettbar === false) {
    return true;
  }
  return !externImPlayerLaden().includes(handle);
}

// Von welchem Kanal ist das Video wirklich? Per Link gespeicherte Videos
// tragen selbst kein "extern", auch wenn sie von NFL oder F1 sind.
function externHandle(video) {
  const handle = video.kanalHandle || video.kanalEintrag.handle;
  return handle.startsWith("@")
    ? handle
    : bekanntenKanalFinden(video.kanalId, video.kanal) || handle;
}

function externSchalterBauen() {
  const bereich = document.getElementById("extern-schalter");
  bereich.innerHTML = "";
  const imPlayer = externImPlayerLaden();
  for (const kanal of KANAELE.filter((k) => k.extern)) {
    const info = JSON.parse(
      localStorage.getItem("kanal_" + kanal.handle) || "null",
    );
    const zeile = document.createElement("label");
    zeile.className = "schalter-zeile";
    const text = document.createElement("span");
    text.textContent =
      (info ? info.name : kanal.handle.replace("@", "")) + " im Player";
    const kasten = document.createElement("input");
    kasten.type = "checkbox";
    kasten.checked = imPlayer.includes(kanal.handle);
    kasten.addEventListener("change", () => {
      const liste = externImPlayerLaden().filter((h) => h !== kanal.handle);
      if (kasten.checked) {
        liste.push(kanal.handle);
      }
      localStorage.setItem("externImPlayer", JSON.stringify(liste));
    });
    const schalter = document.createElement("span");
    schalter.className = "schalter";
    zeile.append(text, kasten, schalter);
    bereich.append(zeile);
  }
}

// Player meldet einen Fehler (z. B. 101/150: Einbetten nicht erlaubt).
// Für die Statistik merken, bei NFL/F1 & Co. einen Hinweis zeigen.
function playerFehler(ereignis) {
  const video = aktuellesVideo;
  if (!video) {
    return;
  }
  const fehler = JSON.parse(localStorage.getItem("statPlayerFehler") || "{}");
  fehler[video.id] = {
    handle: video.kanalHandle || video.kanalEintrag.handle,
    code: ereignis.data,
    zeit: Date.now(),
  };
  // Nach 60 Tagen vergessen
  for (const id in fehler) {
    if (fehler[id].zeit < Date.now() - 60 * TAG_MS) {
      delete fehler[id];
    }
  }
  localStorage.setItem("statPlayerFehler", JSON.stringify(fehler));
  console.warn("Player-Fehler", ereignis.data, "bei", video.id);
  const kanal = KANAELE.find((k) => k.handle === externHandle(video));
  if (video.kanalEintrag.extern || kanal?.extern) {
    document.getElementById("status").textContent =
      "Dieses Video lässt sich im Player nicht abspielen (Fehler " +
      ereignis.data +
      "). In ⚙ kannst du den Kanal wieder auf YouTube umstellen.";
  }
}

// Spielt ein Video im Player oben auf der Seite ab
function videoAbspielen(video) {
  if (videoExtern(video)) {
    statExternMerken(video); // Statistik: zählt, sobald du ✓ Gesehen drückst
    const adresse = "https://www.youtube.com/watch?v=" + video.id;
    if (inDerApp) {
      // Die Android-App fängt den Wechsel ab und öffnet YouTube,
      // Fokus-Tube selbst bleibt dabei offen
      location.href = adresse;
    } else {
      window.open(adresse, "_blank");
    }
    return;
  }
  if (!playerApiBereit) {
    document.getElementById("status").textContent =
      "Der Player lädt noch, bitte gleich noch einmal klicken.";
    return;
  }

  fortschrittMerken(); // Stand des bisherigen Videos sichern
  aktuellesVideo = video;
  statSitzungStarten(video); // Statistik: ab jetzt wird die Zeit gemessen
  document.getElementById("player-titel").textContent = video.titel;
  document.getElementById("player-vollbild-knopf").hidden = false;
  document.getElementById("player-popup-knopf").hidden = !popupMoeglich;

  // Weiterschauen: dort starten, wo du zuletzt aufgehört hast
  const stand = fortschrittVon(video.id);
  const startSekunden = stand ? Math.floor(stand.sek) : 0;
  weiterHinweisZeigen(startSekunden);

  vorschauLaden(video);
  const laden = { videoId: video.id, startSeconds: startSekunden };
  if (player === null) {
    // Player war noch nicht vorbereitet: jetzt erstellen, Video folgt in onReady
    playerErstellen(document.getElementById("player"), laden);
  } else if (!playerBereit) {
    wartendesVideo = laden; // Player baut sich noch auf
  } else {
    player.loadVideoById(laden);
  }

  // Nach oben zum Player scrollen
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Wird von YouTube aufgerufen, wenn sich der Zustand ändert (Start, Pause, Ende …)
function playerStatusGeaendert(ereignis) {
  // Sobald das Video läuft (oder wartet), die Vorschau wegnehmen
  if (
    aktuellesVideo !== null &&
    (ereignis.data === YT.PlayerState.PLAYING ||
      ereignis.data === YT.PlayerState.PAUSED ||
      ereignis.data === YT.PlayerState.CUED)
  ) {
    vorschauAusblenden();
  }
  // Beim Start eines Videos unser gewähltes Tempo setzen
  // (YouTube setzt es bei einem neuen Video sonst auf 1 zurück)
  // Nach dem Wechsel aus einer anderen App: Tempo erzwingen (siehe tempoErzwingen)
  if (ereignis.data === YT.PlayerState.PLAYING) {
    playerUmzug = false; // läuft wieder (nach dem Umzug ins Pop-up oder zurück)
    if (tempoNachHintergrund) {
      tempoNachHintergrund = false;
      tempoErzwingen();
    } else {
      player.setPlaybackRate(gewaehltesTempo);
    }
  }

  if (ereignis.data === YT.PlayerState.PAUSED) {
    fortschrittMerken();
    fortschrittBaldAbgleichen();
  }

  if (ereignis.data === YT.PlayerState.ENDED) {
    videoBeendet(aktuellesVideo, "ende");
  }
}

// Wird aufgerufen, wenn ein Video fertig ist: am Ende ODER per "Fertig"-Knopf.
// Später kommt hier noch die Google-Tasks-Anzeige dazu.
// art (für die Statistik): "ende" = bis zum Schluss, "knopf" = ✓ Fertig gesehen
function videoBeendet(video, art) {
  if (video === null) {
    return; // nichts zu tun, z. B. bei doppelter Ende-Meldung von YouTube
  }

  aktuellesVideo = null;
  eigenesVollbildBeenden(); // falls am Handy im Vollbild geschaut

  // Player anhalten, damit keine YouTube-Vorschläge erscheinen
  if (player !== null && player.stopVideo) {
    player.stopVideo();
  }

  videoErledigt(video, art);
  document.getElementById("player-titel").textContent = "✓ " + video.titel;
}

// "Fertig gesehen"-Knopf
function videoVorzeitigFertig() {
  videoBeendet(aktuellesVideo, "knopf");
}

document
  .getElementById("fertig-knopf")
  .addEventListener("click", videoVorzeitigFertig);
// ===== 7b. WEITERSCHAUEN =====
// Merkt sich pro Video, bis wohin du geschaut hast (localStorage "fortschritt"
// und Drive "fortschritt.json"). Beim nächsten Start geht es dort weiter.
// Eintrag: { sek, dauer, zeit } oder { weg: true, zeit } (= wieder von vorn,
// damit ein anderes Gerät den alten Stand beim Abgleich nicht zurückbringt)

const FORTSCHRITT_MIN_SEK = 30; // erst ab 30 Sek. gesehen merken
const FORTSCHRITT_REST_SEK = 60; // in der letzten Minute: wieder von vorn
const FORTSCHRITT_TAGE = 30; // ältere Stände vergessen

function fortschrittLaden() {
  return JSON.parse(localStorage.getItem("fortschritt") || "{}");
}

function fortschrittSpeichern(alle) {
  // Alte Einträge aufräumen
  const grenze = Date.now() - FORTSCHRITT_TAGE * 24 * 60 * 60 * 1000;
  for (const id in alle) {
    if (alle[id].zeit < grenze) {
      delete alle[id];
    }
  }
  localStorage.setItem("fortschritt", JSON.stringify(alle));
}

// Gemerkter Stand eines Videos oder null
function fortschrittVon(id) {
  const stand = fortschrittLaden()[id];
  if (!stand || stand.weg) {
    return null;
  }
  return stand;
}

// Merkt sich die Stelle des laufenden Videos (alle 10 Sek., bei Pause,
// beim Wechsel zu einem anderen Video und beim Schließen)
function fortschrittMerken() {
  if (aktuellesVideo === null || player === null || !player.getCurrentTime) {
    return;
  }
  const zustand = player.getPlayerState();
  if (
    zustand !== YT.PlayerState.PLAYING &&
    zustand !== YT.PlayerState.PAUSED
  ) {
    return; // lädt noch: die Stelle stimmt noch nicht
  }
  const id = aktuellesVideo.id;
  const sek = player.getCurrentTime();
  const dauer = aktuellesVideo.sekunden || player.getDuration();
  if (!dauer || sek < FORTSCHRITT_MIN_SEK) {
    return;
  }
  const alle = fortschrittLaden();
  if (sek > dauer - FORTSCHRITT_REST_SEK) {
    if (alle[id] && !alle[id].weg) {
      alle[id] = { weg: true, zeit: Date.now() };
    }
  } else {
    alle[id] = { sek: Math.floor(sek), dauer: dauer, zeit: Date.now() };
  }
  fortschrittSpeichern(alle);
  kartenBalkenAktualisieren(id);
}

// Video fertig oder "↺ Von vorn": Stand löschen
function fortschrittEntfernen(id) {
  const alle = fortschrittLaden();
  if (!alle[id] || alle[id].weg) {
    return;
  }
  alle[id] = { weg: true, zeit: Date.now() };
  fortschrittSpeichern(alle);
  kartenBalkenAktualisieren(id);
  fortschrittBaldAbgleichen();
}

setInterval(fortschrittMerken, 10000);
window.addEventListener("pagehide", fortschrittMerken);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    fortschrittMerken();
    fortschrittAbgleichen();
  }
});

// --- Dünner Balken unter dem Vorschaubild ---

function kartenBalkenSetzen(karte, id) {
  const alt = karte.querySelector(".karten-fortschritt");
  if (alt) {
    alt.remove();
  }
  const stand = fortschrittVon(id);
  if (!stand) {
    return;
  }
  const balken = document.createElement("div");
  balken.className = "karten-fortschritt";
  balken.title = "Weiter ab " + dauerAlsText(stand.sek);
  const fuellung = document.createElement("span");
  fuellung.style.width = Math.min(100, (stand.sek / stand.dauer) * 100) + "%";
  balken.append(fuellung);
  karte.querySelector(".vorschaubild").after(balken);
}

function kartenBalkenAktualisieren(id) {
  for (const karte of document.querySelectorAll(".video-karte")) {
    if (karte.dataset.id === id) {
      kartenBalkenSetzen(karte, id);
    }
  }
}

// --- "Weiter ab 12:34 · ↺ Von vorn" unter dem Player ---

function weiterHinweisZeigen(sekunden) {
  const hinweis = document.getElementById("weiter-hinweis");
  hinweis.hidden = sekunden <= 0;
  document.getElementById("weiter-zeit").textContent = dauerAlsText(sekunden);
}

document.getElementById("von-vorn-knopf").addEventListener("click", () => {
  if (aktuellesVideo === null || player === null || !player.seekTo) {
    return;
  }
  statLetztePosition = null; // Statistik: zählt nicht als Zurückspulen
  player.seekTo(0, true);
  fortschrittEntfernen(aktuellesVideo.id);
  weiterHinweisZeigen(0);
});

// --- Abgleich mit Google Drive (fortschritt.json) ---

let fortschrittAbgleichLaeuft = false;
let fortschrittAbgleichTimer = null;

// Nach Pause oder Fertig: kurz warten, dann abgleichen (nicht bei jedem Klick)
function fortschrittBaldAbgleichen() {
  clearTimeout(fortschrittAbgleichTimer);
  fortschrittAbgleichTimer = setTimeout(fortschrittAbgleichen, 5000);
}

async function fortschrittAbgleichen() {
  if (googleZugang === null || fortschrittAbgleichLaeuft) {
    return;
  }
  fortschrittAbgleichLaeuft = true;
  try {
    const ausDrive = await driveLesen("fortschritt.json", {});
    const lokal = fortschrittLaden();
    // Pro Video gewinnt der neuere Stand
    for (const id in ausDrive) {
      if (!lokal[id] || ausDrive[id].zeit > lokal[id].zeit) {
        lokal[id] = ausDrive[id];
      }
    }
    // Was inzwischen als gesehen markiert ist, braucht keinen Stand mehr
    const gesehen = gesehenLaden();
    for (const id in lokal) {
      if (!lokal[id].weg && gesehen[id] >= lokal[id].zeit) {
        lokal[id] = { weg: true, zeit: gesehen[id] };
      }
    }
    fortschrittSpeichern(lokal);
    await driveSchreiben("fortschritt.json", fortschrittLaden());
    for (const karte of document.querySelectorAll(".video-karte")) {
      kartenBalkenSetzen(karte, karte.dataset.id);
    }
  } catch (problem) {
    console.error("Abgleich Weiterschauen fehlgeschlagen:", problem);
  } finally {
    fortschrittAbgleichLaeuft = false;
  }
}

// ===== 8. TEMPO =====

// Zuletzt gewähltes Tempo aus dem Speicher holen (sonst 1)
let gewaehltesTempo = Number(localStorage.getItem("tempo")) || 1;

function tempoSetzen(tempo) {
  gewaehltesTempo = tempo;
  localStorage.setItem("tempo", tempo);

  if (player !== null && player.setPlaybackRate) {
    player.setPlaybackRate(tempo);
    console.log(
      "Mögliche Tempi bei diesem Video:",
      player.getAvailablePlaybackRates(),
    );
  }

  tempoKnoepfeMarkieren();
}

// Hebt den Knopf des gewählten Tempos hervor
function tempoKnoepfeMarkieren() {
  for (const knopf of document.querySelectorAll(".tempo-knopf")) {
    if (Number(knopf.dataset.tempo) === gewaehltesTempo) {
      knopf.classList.add("aktiv");
    } else {
      knopf.classList.remove("aktiv");
    }
  }
}

// Jeden Tempo-Knopf anklickbar machen
for (const knopf of document.querySelectorAll(".tempo-knopf")) {
  knopf.addEventListener("click", () =>
    tempoSetzen(Number(knopf.dataset.tempo)),
  );
}
tempoKnoepfeMarkieren();

// --- Tempo zurückholen, wenn YouTube es auf 1x zurücksetzt ---
// (z. B. nach dem Wechsel aus einer anderen App). Nur 1x wird korrigiert,
// damit das gedrückt gehaltene 2x weiter funktioniert.
function tempoPruefen() {
  if (gewaehltesTempo === 1 || player === null || !player.getPlayerState) {
    return;
  }
  if (player.getPlayerState() !== YT.PlayerState.PLAYING) {
    return;
  }
  // Läuft es gemessen seit 3 Sekunden mit ca. 1x, oder meldet der Player 1x?
  const gemessenEinfach =
    gemesseneTempi.length === 3 &&
    gemesseneTempi.every((t) => t > 0.85 && t < 1.15);
  if (gemessenEinfach) {
    tempoErzwingen(); // Player meldet das richtige Tempo, spielt aber 1x
  } else if (player.getPlaybackRate() === 1) {
    player.setPlaybackRate(gewaehltesTempo);
    gemesseneTempi = [];
  }
}

// Nach dem Wechsel aus einer anderen App spielt das Video auf Android oft
// mit 1x, obwohl der YouTube-Player selbst noch "1,5x" glaubt. Dann ist
// setPlaybackRate(1,5) für ihn "nichts zu tun". Deshalb kurz auf ein
// anderes Tempo und gleich wieder zurück, das setzt es wirklich.
let tempoNachHintergrund = false;

function tempoErzwingen() {
  if (player === null || !player.setPlaybackRate) {
    return;
  }
  gemesseneTempi = [];
  const anderes = gewaehltesTempo === 1 ? 1.25 : 1;
  player.setPlaybackRate(anderes);
  setTimeout(() => {
    player.setPlaybackRate(gewaehltesTempo);
    gemesseneTempi = [];
  }, 250);
}

// YouTube meldet ein neues Tempo: kurz warten, dann prüfen
function tempoPruefenGleich() {
  setTimeout(tempoPruefen, 300);
}

setInterval(tempoPruefen, 1000);

// Zurück in der App / im Tab: Tempo sofort neu setzen
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") {
    tempoNachHintergrund = true; // beim nächsten Play erzwingen
    return;
  }
  // Läuft das Video schon (ohne Play-Druck), gleich erzwingen
  setTimeout(() => {
    if (
      player !== null &&
      player.getPlayerState &&
      aktuellesVideo &&
      player.getPlayerState() === YT.PlayerState.PLAYING
    ) {
      tempoNachHintergrund = false;
      tempoErzwingen();
    }
  }, 500);
});

// ===== 8b. KINOMODUS =====

function kinomodusSetzen(an) {
  const knopf = document.getElementById("kino-knopf");

  if (an) {
    document.body.classList.add("kino");
    knopf.textContent = "▭ Normal";
  } else {
    document.body.classList.remove("kino");
    knopf.textContent = "▭ Kinomodus";
  }

  localStorage.setItem("kino", an);
}

document.getElementById("kino-knopf").addEventListener("click", () => {
  const istAn = document.body.classList.contains("kino");
  kinomodusSetzen(!istAn);
});

// Beim Laden der Seite den zuletzt gewählten Modus wiederherstellen
kinomodusSetzen(localStorage.getItem("kino") === "true");

// ===== 8c. HANDY: VOLLBILD IM QUERFORMAT =====

// Geht der YouTube-Player in den Vollbildmodus, drehen wir den Bildschirm
// ins Querformat. Klappt auf Android. Das iPhone erlaubt das Websites nicht,
// dort einfach das Handy drehen (Ausrichtungssperre aus).
async function vollbildGeaendert() {
  if (!screen.orientation || !screen.orientation.lock) {
    return; // Browser kann das nicht (z. B. iPhone)
  }
  const imVollbild =
    document.fullscreenElement || document.webkitFullscreenElement;
  try {
    if (imVollbild) {
      await screen.orientation.lock("landscape");
    } else {
      screen.orientation.unlock();
    }
  } catch (problem) {
    // Am PC normal: dort gibt es nichts zu drehen
    console.log("Bildschirm drehen nicht möglich:", problem.message);
  }
}

document.addEventListener("fullscreenchange", vollbildGeaendert);
document.addEventListener("webkitfullscreenchange", vollbildGeaendert);

// --- Eigener Vollbildmodus (Handy) ---
// Der ganze Player-Bereich geht ins Vollbild (dreht dank vollbildGeaendert()
// ins Querformat). Rechts daneben wird die Tempo-Leiste zur schmalen Spalte.

function imEigenenVollbild() {
  const element =
    document.fullscreenElement || document.webkitFullscreenElement;
  return element === document.querySelector(".player-bereich");
}

async function eigenesVollbildStarten() {
  const bereich = document.querySelector(".player-bereich");
  try {
    if (bereich.requestFullscreen) {
      await bereich.requestFullscreen({ navigationUI: "hide" });
    } else if (bereich.webkitRequestFullscreen) {
      bereich.webkitRequestFullscreen();
    }
  } catch (problem) {
    console.log("Vollbild nicht möglich:", problem.message);
  }
}

function eigenesVollbildBeenden() {
  if (!imEigenenVollbild()) {
    return;
  }
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
}

function vollbildKnopfZeigen() {
  const imVollbild = imEigenenVollbild();
  document.getElementById("vollbild-knopf").textContent = imVollbild
    ? "✕"
    : "⛶ Vollbild";
  // Der ⛶-Knopf im Player wird im Vollbild zum ✕ (am Handy, siehe style.css)
  document.getElementById("player-vollbild-knopf").textContent = imVollbild
    ? "✕"
    : "⛶";
}

document.getElementById("vollbild-knopf").addEventListener("click", () => {
  if (imEigenenVollbild()) {
    eigenesVollbildBeenden();
  } else {
    eigenesVollbildStarten();
  }
});
document.addEventListener("fullscreenchange", vollbildKnopfZeigen);
document.addEventListener("webkitfullscreenchange", vollbildKnopfZeigen);

// --- Eigener ⛶-Knopf unten rechts im Player ---
// YouTubes eigener Vollbild-Knopf ist aus (playerVars fs: 0), weil der
// Browser den Wechsel von YouTubes Vollbild in unseres nicht immer erlaubt.
// An seiner Stelle sitzt dieser Knopf und öffnet direkt unser Vollbild.
// --- Vollbild: ✕ nur nach Tipp aufs Video (Handy) bzw. Mausbewegung (PC) ---
// Ein Tipp ins Video landet im YouTube-iframe, die Seite selbst bekommt davon
// keinen Klick. Sie merkt aber, dass das iframe den Fokus bekommt ("blur" am
// Fenster). Dann zeigen wir ✕ für 3 Sekunden und holen den Fokus zurück,
// damit der nächste Tipp wieder bemerkt wird.
const STEUERUNG_SEKUNDEN = 3;
let steuerungTimer = null;

function steuerungZeigen() {
  const bereich = document.querySelector(".player-bereich");
  bereich.classList.add("steuerung-sichtbar");
  clearTimeout(steuerungTimer);
  steuerungTimer = setTimeout(() => {
    bereich.classList.remove("steuerung-sichtbar");
  }, STEUERUNG_SEKUNDEN * 1000);
}

window.addEventListener("blur", () => {
  const element = document.activeElement;
  if (!imEigenenVollbild() || !element || element.tagName !== "IFRAME") {
    return;
  }
  steuerungZeigen();
  // Fokus zurück zur Seite, sonst meldet der nächste Tipp nichts mehr
  setTimeout(() => {
    if (document.activeElement === element) {
      element.blur();
    }
  }, 100);
});

// PC: Mausbewegung im Vollbild zeigt ✕ (über dem schwarzen Rand und der
// Spalte direkt, über dem Video über die unsichtbare Fläche #maus-faenger)
document.querySelector(".player-bereich").addEventListener("mousemove", () => {
  if (imEigenenVollbild()) {
    steuerungZeigen();
  }
});

// Klick auf die Fläche (Maus stand still, ✕ war weg): wie bei YouTube
// Pause bzw. weiter abspielen
document.getElementById("maus-faenger").addEventListener("click", () => {
  steuerungZeigen();
  if (player === null || !player.getPlayerState) {
    return;
  }
  if (player.getPlayerState() === YT.PlayerState.PLAYING) {
    player.pauseVideo();
  } else {
    player.playVideo();
  }
});

// Beim Öffnen des Vollbilds kurz zeigen, damit man weiß, wo ✕ ist
document.addEventListener("fullscreenchange", () => {
  if (imEigenenVollbild()) {
    steuerungZeigen();
  }
});

document
  .getElementById("player-vollbild-knopf")
  .addEventListener("click", () => {
    if (imEigenenVollbild()) {
      eigenesVollbildBeenden();
    } else {
      eigenesVollbildStarten();
    }
  });

// ===== 8e. POP-UP-PLAYER (nur PC, z. B. Brave/Chrome) =====
// Document Picture-in-Picture: ein kleines Fenster, das immer über allen
// anderen liegt. Das Video im YouTube-iframe kommen wir nicht ran, darum
// wird der Player im Pop-up neu aufgebaut und läuft an derselben Stelle weiter.
// Beim Schließen kommt er genauso zurück auf die Seite.

const popupMoeglich =
  "documentPictureInPicture" in window &&
  window.matchMedia("(hover: hover)").matches;
let popupFenster = null;
let popupInnen = null; // Fenster von popup.html im Pop-up
let popupGroesse = null; // letzte Größe, um zu sehen, welche Seite gezogen wurde
let popupFormatTimer = null;
let playerUmzug = false; // Player wird gerade neu aufgebaut (Statistik pausiert)

function imPopup() {
  return popupFenster !== null;
}

// Stelle und Video des laufenden Players merken, dann den Player abbauen
function playerAbbauen() {
  let laden = null;
  if (aktuellesVideo !== null && player !== null && player.getCurrentTime) {
    fortschrittMerken();
    laden = {
      videoId: aktuellesVideo.id,
      startSeconds: Math.floor(player.getCurrentTime() || 0),
      pausiert: player.getPlayerState() === YT.PlayerState.PAUSED,
      lautstaerke: player.getVolume ? player.getVolume() : undefined,
      stumm: player.isMuted ? player.isMuted() : false,
    };
  }
  if (laden) {
    playerUmzug = true;
  }
  if (player !== null && player.destroy) {
    player.destroy();
  }
  player = null;
  playerBereit = false;
  return laden;
}

// Leeren Platz für den Player in der Seite sicherstellen
function playerPlatzAufSeite() {
  let platz = document.getElementById("player");
  if (platz && platz.ownerDocument !== document) {
    platz.remove();
    platz = null;
  }
  if (!platz) {
    platz = document.createElement("div");
    platz.id = "player";
    document.querySelector(".player-rahmen").prepend(platz);
  }
  return platz;
}

async function popupOeffnen() {
  if (!popupMoeglich || imPopup()) {
    return;
  }
  if (imEigenenVollbild()) {
    eigenesVollbildBeenden();
  }
  const rahmen = document.querySelector(".player-rahmen");
  const breite = Math.min(640, Math.round(window.screen.availWidth / 3));
  let fenster;
  try {
    fenster = await documentPictureInPicture.requestWindow({
      width: breite,
      height: Math.round((breite * 9) / 16),
    });
  } catch (fehler) {
    document.getElementById("status").textContent =
      "Pop-up ging nicht auf: " + fehler.message;
    return;
  }
  popupFenster = fenster;
  fenster.document.title = aktuellesVideo ? aktuellesVideo.titel : "Fokus-Tube";
  const stil = fenster.document.createElement("style");
  stil.textContent =
    "html,body{margin:0;height:100%;background:#000;overflow:hidden}" +
    "iframe{display:block;width:100%;height:100%;border:0}";
  fenster.document.head.append(stil);
  fenster.addEventListener("pagehide", popupGeschlossen);

  // Das Pop-up selbst hat keine Adresse (about:blank). Ein YouTube-Player
  // direkt darin schickt deshalb keinen Referrer, und YouTube meldet
  // „Fehler 153“. Darum steckt der Player in unserer eigenen Seite
  // popup.html (echte Adresse), die im Pop-up als Rahmen liegt.
  const huelle = fenster.document.createElement("iframe");
  huelle.src = "popup.html";
  huelle.allow = "autoplay; encrypted-media; picture-in-picture";
  await new Promise((fertig) => {
    huelle.addEventListener("load", fertig, { once: true });
    fenster.document.body.append(huelle);
  });
  if (popupFenster !== fenster) {
    return; // Pop-up wurde schon wieder geschlossen
  }
  const innen = huelle.contentWindow;
  popupInnen = innen;
  // Pfeiltasten auch im Pop-up, Fokus nach Klick ins Video zurückholen
  fenster.document.addEventListener("keydown", pfeilTaste);
  innen.document.addEventListener("keydown", pfeilTaste);
  fokusZurueckHolen(innen);
  // Pop-up möglichst im Videoformat halten (siehe popupFormatHalten)
  popupGroesse = { b: fenster.innerWidth, h: fenster.innerHeight };
  fenster.addEventListener("resize", () => {
    clearTimeout(popupFormatTimer);
    popupFormatTimer = setTimeout(() => popupFormatHalten(fenster), 300);
  });
  innen.addEventListener("blur", () => popupFormatHalten(fenster));

  // YouTube schickt seine Meldungen an das Fenster, in dem der Player steckt.
  // Die Bibliothek hört aber nur hier auf der Seite zu: also weiterreichen.
  innen.addEventListener("message", (ereignis) => {
    window.dispatchEvent(
      new MessageEvent("message", {
        data: ereignis.data,
        origin: ereignis.origin,
        source: ereignis.source,
      }),
    );
  });

  const laden = playerAbbauen();
  const ziel = innen.document.getElementById("popup-player");
  playerErstellen(ziel, laden);
  playerPlatzAufSeite(); // leerer Platz für später
  rahmen.classList.add("im-popup");
  popupKnopfZeigen();
}

// Pop-up wurde geschlossen (✕ am Fenster, ⧉ oder „zurückholen“)
function popupGeschlossen() {
  if (!imPopup()) {
    return;
  }
  popupFenster = null;
  popupInnen = null;
  const laden = playerAbbauen();
  playerErstellen(playerPlatzAufSeite(), laden);
  document.querySelector(".player-rahmen").classList.remove("im-popup");
  popupKnopfZeigen();
}

function popupSchliessen() {
  if (imPopup()) {
    const fenster = popupFenster;
    popupGeschlossen();
    fenster.close();
  }
}

// Das Video im Pop-up bleibt immer 16:9 (schwarze Ränder, siehe popup.html).
// Das Fenster selbst darf der Browser nur nach einem Klick ins Pop-up
// verändern: dann rastet es wieder aufs Videoformat ein. Gezogen an der
// Breite → Höhe passt sich an, gezogen an der Höhe → Breite passt sich an.
function popupFormatHalten(fenster) {
  if (popupFenster !== fenster) {
    return;
  }
  const b = fenster.innerWidth;
  const h = fenster.innerHeight;
  const vorher = popupGroesse || { b, h };
  const hoeheGezogen =
    Math.abs(h - vorher.h) > Math.abs(b - vorher.b) + 2;
  let dB = 0;
  let dH = 0;
  if (hoeheGezogen) {
    dB = Math.round((h * 16) / 9) - b;
  } else {
    dH = Math.round((b * 9) / 16) - h;
  }
  if (Math.abs(dB) > 2 || Math.abs(dH) > 2) {
    try {
      fenster.resizeBy(dB, dH);
    } catch (fehler) {
      // ohne Klick ins Pop-up erlaubt der Browser das nicht: dann eben Ränder
    }
  }
  popupGroesse = { b: fenster.innerWidth, h: fenster.innerHeight };
}

function popupKnopfZeigen() {
  const knopf = document.getElementById("player-popup-knopf");
  knopf.title = imPopup() ? "Zurück auf die Seite" : "Pop-up-Player";
}

document.getElementById("player-popup-knopf").addEventListener("click", () => {
  if (imPopup()) {
    popupSchliessen();
  } else {
    popupOeffnen();
  }
});
document
  .getElementById("popup-platzhalter")
  .addEventListener("click", popupSchliessen);

// ===== 8f. PFEILTASTEN: SPULEN UND LAUTSTÄRKE (nur PC) =====
// ← / → springen 10 Sekunden, auf der Seite, im Vollbild und im Pop-up.
// ↑ / ↓ ändern die Lautstärke um 5 %, solange das Video zu sehen ist.
// Ist es weggescrollt, scrollen ↑ / ↓ wie gewohnt die Seite.
// Klickt man ins Video, bekäme YouTube die Tasten (springt dort nur 5 s):
// darum holt fokusZurueckHolen den Fokus nach dem Klick gleich zurück.

const SPRUNG_SEKUNDEN = 10;
const LAUTSTAERKE_SCHRITT = 5; // Prozentpunkte, wie bei YouTube
const mitMaus = window.matchMedia("(hover: hover)").matches;
let sprungHinweisTimer = null;

function spulen(sekunden) {
  if (aktuellesVideo === null || player === null || !playerBereit) {
    return false;
  }
  if (!player.seekTo || !player.getCurrentTime) {
    return false;
  }
  const dauer = player.getDuration ? player.getDuration() : 0;
  let ziel = Math.max(0, (player.getCurrentTime() || 0) + sekunden);
  if (dauer) {
    ziel = Math.min(ziel, dauer - 1);
  }
  player.seekTo(ziel, true);
  sprungHinweisZeigen(sekunden);
  return true;
}

// Der Player meldet eine neue Lautstärke erst kurz nach dem Setzen zurück.
// Bei gedrückter Taste rechnen wir deshalb mit dem zuletzt gesetzten Wert.
let lautstaerkeZuletzt = null; // { wert, zeit }

function lautstaerkeAendern(schritt) {
  if (aktuellesVideo === null || player === null || !playerBereit) {
    return false;
  }
  if (!player.setVolume || !player.getVolume) {
    return false;
  }
  const jetzt = Date.now();
  const bisher =
    lautstaerkeZuletzt !== null && jetzt - lautstaerkeZuletzt.zeit < 1000
      ? lautstaerkeZuletzt.wert
      : player.getVolume();
  const wert = Math.min(100, Math.max(0, Math.round(bisher + schritt)));
  lautstaerkeZuletzt = { wert, zeit: jetzt };
  player.setVolume(wert);
  if (schritt > 0) {
    player.unMute(); // lauter hebt auch „stumm“ auf
  }
  hinweisZeigen((wert === 0 ? "🔇 " : "🔊 ") + wert + " %");
  return true;
}

// Ist mindestens die Hälfte des Videos zu sehen? Im Pop-up zählt nur ein
// Tastendruck im Pop-up selbst, auf der Seite wird dann normal gescrollt.
function videoImBlick(ereignis) {
  if (imPopup()) {
    return ereignis.target.ownerDocument !== document;
  }
  if (imEigenenVollbild()) {
    return true;
  }
  const r = document.querySelector(".player-rahmen").getBoundingClientRect();
  const sichtbar = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
  return r.height > 0 && sichtbar >= r.height / 2;
}

function sprungHinweisZeigen(sekunden) {
  hinweisZeigen((sekunden > 0 ? "+" : "−") + Math.abs(sekunden) + " s");
}

// Kurz „+10 s“ oder „🔊 55 %“ mitten im Video (auf der Seite und im Pop-up)
function hinweisZeigen(text) {
  const hinweise = [document.getElementById("sprung-hinweis")];
  if (popupInnen) {
    hinweise.push(popupInnen.document.getElementById("sprung-hinweis"));
  }
  clearTimeout(sprungHinweisTimer);
  for (const hinweis of hinweise) {
    if (hinweis) {
      hinweis.textContent = text;
      hinweis.classList.add("sichtbar");
    }
  }
  sprungHinweisTimer = setTimeout(() => {
    for (const hinweis of hinweise) {
      if (hinweis) {
        hinweis.classList.remove("sichtbar");
      }
    }
  }, 700);
}

function pfeilTaste(ereignis) {
  if (!mitMaus) {
    return;
  }
  const waagerecht = ereignis.key === "ArrowLeft" || ereignis.key === "ArrowRight";
  const senkrecht = ereignis.key === "ArrowUp" || ereignis.key === "ArrowDown";
  if (!waagerecht && !senkrecht) {
    return;
  }
  if (ereignis.altKey || ereignis.ctrlKey || ereignis.metaKey || ereignis.shiftKey) {
    return;
  }
  // In Textfeldern bewegen die Pfeile weiter den Cursor
  const ziel = ereignis.target;
  if (
    ziel &&
    (ziel.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(ziel.tagName))
  ) {
    return;
  }
  if (senkrecht) {
    const hoch = ereignis.key === "ArrowUp" ? 1 : -1;
    if (videoImBlick(ereignis) && lautstaerkeAendern(hoch * LAUTSTAERKE_SCHRITT)) {
      ereignis.preventDefault(); // sonst scrollt die Seite mit
    }
    return;
  }
  const richtung = ereignis.key === "ArrowRight" ? 1 : -1;
  if (spulen(richtung * SPRUNG_SEKUNDEN)) {
    ereignis.preventDefault();
  }
}

document.addEventListener("keydown", pfeilTaste);

// Klick ins Video: der Fokus springt ins YouTube-iframe. Kurz danach holen
// wir ihn zurück, damit die Pfeiltasten wieder bei uns ankommen.
// (Der Klick selbst, z. B. Pause, kommt bei YouTube trotzdem an.)
function fokusZurueckHolen(fenster) {
  fenster.addEventListener("blur", () => {
    if (!mitMaus) {
      return;
    }
    const element = fenster.document.activeElement;
    if (!element || element.tagName !== "IFRAME") {
      return;
    }
    if (player === null || !player.getIframe || player.getIframe() !== element) {
      return;
    }
    setTimeout(() => {
      if (fenster.document.activeElement === element) {
        element.blur();
      }
    }, 100);
  });
}

fokusZurueckHolen(window);

// ===== 8d. EINSTELLUNGEN (⚙ in der Kopfleiste) =====

function einstellungenSchliessen() {
  document.getElementById("einstellungen-menue").hidden = true;
}

document.getElementById("einstellungen-knopf").addEventListener("click", () => {
  const menue = document.getElementById("einstellungen-menue");
  menue.hidden = !menue.hidden;
  if (!menue.hidden) {
    geraetAuswahlBauen();
    externSchalterBauen();
  }
});

// Klick irgendwo außerhalb schließt das Menü
document.addEventListener("click", (ereignis) => {
  // (ein Gerät-Knopf wird beim Klick neu gebaut und ist dann nicht mehr da)
  if (!ereignis.target.isConnected) {
    return;
  }
  if (!ereignis.target.closest(".einstellungen")) {
    einstellungenSchliessen();
  }
});

// --- Tempo-Knöpfe und ✓ im Vollbild an/aus (pro Gerät gespeichert) ---
function vollbildSpalteSetzen(an) {
  localStorage.setItem("vollbildSpalte", an ? "an" : "aus");
  document.body.classList.toggle("ohne-vollbild-spalte", !an);
  document.getElementById("vollbild-spalte-schalter").checked = an;
}

document
  .getElementById("vollbild-spalte-schalter")
  .addEventListener("change", (ereignis) => {
    vollbildSpalteSetzen(ereignis.target.checked);
  });

vollbildSpalteSetzen(localStorage.getItem("vollbildSpalte") !== "aus");

// --- Dieses Gerät ist: PC / Laptop / Handy (für die Statistik) ---
function geraetAuswahlBauen() {
  geraetKnoepfeEinsetzen(document.getElementById("geraet-auswahl"));
}

// Setzt die Knöpfe PC / Laptop / Handy ein (⚙-Menü und Hinweis in der Statistik)
function geraetKnoepfeEinsetzen(bereich) {
  bereich.innerHTML = "";
  const fest = localStorage.getItem("geraet");
  for (const g of ["standpc", "laptop", "handy"]) {
    const knopf = document.createElement("button");
    knopf.className = "archiv-knopf";
    knopf.textContent = STAT_GERAETE[g].text;
    knopf.classList.toggle("aktiv", fest === g);
    knopf.addEventListener("click", () => {
      localStorage.setItem("geraet", g);
      if (statSitzung) {
        statSitzung.geraet = g; // gilt schon fürs laufende Video
      }
      geraetAuswahlBauen();
      if (statistikOffen) {
        statistikAnzeigen();
      }
    });
    bereich.append(knopf);
  }
}

// Hinweis oben in der Statistik, solange PC/Laptop hier nicht eingestellt ist
function statGeraetHinweisBauen() {
  if (statGeraet() !== "pc") {
    return "";
  }
  const reihe = statElement("div", "stat-geraet stat-geraet-hinweis");
  const knoepfe = statElement("div", "geraet-auswahl");
  geraetKnoepfeEinsetzen(knoepfe);
  reihe.append(
    statElement(
      "span",
      "",
      "⚠️ Dieses Gerät ist noch nicht festgelegt. Welches ist es?",
    ),
    knoepfe,
  );
  return reihe;
}

// --- Klick aufs Logo in der Mitte der Kopfleiste: zurück zu 🏠 ---
const logo = document.querySelector(".kopfzeile .logo");
logo.title = "Zur Startseite";
logo.addEventListener("click", () => {
  seitenAnsichtOeffnen("home"); // schließt auch die Statistik
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 9. ZWISCHENSPEICHER (Cache) =====

// So lange gelten geladene Videos als aktuell. Danach fragt die offene Seite
// von selbst wieder bei YouTube nach (siehe neueVideosSuchen).
const CACHE_MINUTEN = 30;

let videosStand = 0; // von wann die geladenen Videos sind
let videosVollstaendig = 0; // wann zuletzt alles ohne Fehler geladen wurde (Statuszeile)

// Holt die Videos aus dem Speicher, falls sie jünger als CACHE_MINUTEN sind
function cacheLesen(auchAlt = false) {
  const text = localStorage.getItem("videoCache");
  if (!text) {
    return null;
  }

  const cache = JSON.parse(text);
  const alterInMinuten = (Date.now() - cache.zeit) / 60000;
  if (alterInMinuten > CACHE_MINUTEN && !auchAlt) {
    return null;
  }

  videosStand = cache.zeit;
  videosVollstaendig = cache.zeit;
  const videos = [];
  for (const video of cache.videos) {
    // Aktuelle Filter-Einstellungen des Kanals aus KANAELE nehmen
    const eintrag = KANAELE.find((k) => k.handle === video.kanalEintrag.handle);
    if (!eintrag) {
      continue; // Kanal wurde inzwischen aus der Liste entfernt
    }
    video.kanalEintrag = eintrag;
    video.datum = new Date(video.datum); // Text wieder in ein Datum umwandeln
    videos.push(video);
  }
  return videos;
}

function cacheSchreiben(videos) {
  const cache = { zeit: Date.now(), videos: videos };
  localStorage.setItem("videoCache", JSON.stringify(cache));
}

// Liefert alle Videos: aus dem Speicher oder frisch von YouTube
// nurVollstaendig: bei einem Fehler null statt einer lückenhaften Liste
async function alleVideosHolen(neuLaden, nurVollstaendig = false) {
  const tage = tageAktuell; // könnte sich während des Ladens ändern
  if (!neuLaden) {
    const ausCache = cacheLesen();
    if (ausCache) {
      console.log("Videos aus dem Zwischenspeicher (0 Einheiten)");
      return ausCache;
    }
  }

  const videosProKanal = await Promise.all(KANAELE.map(kanalVerarbeiten));
  const alleVideos = videosProKanal.flat();
  await videoDetailsHolen(alleVideos);

  if (nurVollstaendig && letzterFehler) {
    return null;
  }

  // Nur die normale Liste zwischenspeichern, nicht die einmalige 10-Tage-Liste
  if (alleVideos.length > 0 && tage === TAGE_ZURUECK) {
    cacheSchreiben(alleVideos);
  }
  videosStand = Date.now();
  if (!letzterFehler) {
    videosVollstaendig = videosStand;
  }
  console.log("Videos frisch von YouTube geladen");
  return alleVideos;
}

// ===== 10. GOOGLE-LOGIN =====

// Welche Rechte wir bei Google anfragen.
// drive.appdata = NUR der versteckte App-Ordner in deinem Drive, nichts anderes.
const GOOGLE_RECHTE = "https://www.googleapis.com/auth/drive.appdata";

let googleZugang = null; // Zugangs-Token von Google (gilt ca. 1 Stunde)
let tokenClient = null; // das "Anmelde-Werkzeug" von Google
let googleZugangBis = 0; // Zeitpunkt, an dem der Zugang abläuft
// Gekoppelt: So oft kam gerade hintereinander kein neuer Zugang. Direkt nach
// dem Aufwachen hat das Handy oft noch kein Internet, deshalb schnell nochmal.
let googleFehlversuche = 0;
const GOOGLE_NOCHMAL_SEKUNDEN = [2, 5, 15, 30];
let googleAblaufTimer = null; // meldet den Zugang kurz vor dem Ablaufen ab

// Der Zugang wird im localStorage gespeichert ("googleZugang" = {token, bis}),
// damit du nach dem Neuladen der Seite (innerhalb ca. 1 Stunde) verbunden bleibst.
// "googleWarVerbunden" merkt sich, dass du schon einmal zugestimmt hast:
// dann verbindet "↻ Aktualisieren" von selbst neu.

// Öffnet den Google-Login. Hast du schon einmal zugestimmt, geht das Fenster
// nur kurz auf und gleich wieder zu. Muss direkt in einem Klick passieren,
// sonst blockiert der Browser das Fenster.
function mitGoogleVerbinden() {
  // Ist die Google-Bibliothek schon geladen?
  if (!window.google || !google.accounts) {
    document.getElementById("fehler").textContent =
      "Der Google-Login lädt noch, bitte gleich noch einmal klicken.";
    return;
  }

  // Beim ersten Mal das Anmelde-Werkzeug einrichten
  if (tokenClient === null) {
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: GOOGLE_RECHTE,
      callback: googleAntwort,
      error_callback: googleFensterProblem,
    });
  }

  // prompt "" = nur beim allerersten Mal nachfragen, danach still
  tokenClient.requestAccessToken({ prompt: "" });
}

// Wird aufgerufen, wenn Google antwortet
function googleAntwort(antwort) {
  if (antwort.error) {
    console.error("Google-Login fehlgeschlagen:", antwort);
    document.getElementById("fehler").textContent =
      "Die Verbindung mit Google hat nicht geklappt.";
    return;
  }

  googleZugangSetzen(
    antwort.access_token,
    Date.now() + antwort.expires_in * 1000,
  );
  localStorage.setItem("googleWarVerbunden", "ja");
  document.getElementById("fehler").textContent = "";

  console.log(
    "Mit Google verbunden. Zugang gilt für",
    antwort.expires_in,
    "Sekunden.",
  );
  allesAbgleichen("↻"); // gleicht alles mit Drive ab und baut die Liste neu auf
}

// Merkt sich den Zugang (auch im localStorage) und stellt den Ablauf-Timer
function googleZugangSetzen(token, bis) {
  googleZugang = token;
  googleZugangBis = bis;
  googleFehlversuche = 0;
  localStorage.setItem("googleZugang", JSON.stringify({ token: token, bis: bis }));
  googleKnopfZeigen();

  // 2 Minuten vor dem Ablaufen erneuern (gekoppelt) oder still abmelden,
  // damit kein Abgleich mit einem abgelaufenen Zugang scheitert
  clearTimeout(googleAblaufTimer);
  googleAblaufTimer = setTimeout(
    googleZugangLaeuftAb,
    bis - Date.now() - 2 * 60 * 1000,
  );
}

function googleZugangLaeuftAb() {
  if (automatikAn() && googleGekoppelt() && document.visibilityState === "visible") {
    googleZugangErneuern();
  } else {
    googleZugangVergessen(); // gekoppelt: neuer Zugang beim Zurückkommen
  }
}

// Zugang wegwerfen (abgelaufen). Kein Fehler: das nächste
// "↻ Aktualisieren" verbindet von selbst neu.
function googleZugangVergessen() {
  googleZugang = null;
  localStorage.removeItem("googleZugang");
  googleKnopfZeigen();
}

// Beim Start: gespeicherten Zugang vom letzten Mal übernehmen, falls noch gültig
function googleZugangLaden() {
  if (!automatikAn()) {
    googleKnopfZeigen(); // Automatik aus: erst ↻ oder ☁ meldet an
    return;
  }
  if (!gespeichertenZugangNehmen()) {
    googleZugangVergessen();
  }
}

function gespeichertenZugangNehmen() {
  const text = localStorage.getItem("googleZugang");
  if (text) {
    const gespeichert = JSON.parse(text);
    if (gespeichert.bis - Date.now() > 2 * 60 * 1000) {
      googleZugangSetzen(gespeichert.token, gespeichert.bis);
      console.log("Google-Zugang vom letzten Mal übernommen.");
      return true;
    }
  }
  return false;
}

// --- Schalter in ⚙: "Automatisch anmelden und abgleichen" (pro Gerät) ---

// Aus = wie früher: Beim Öffnen steht die gespeicherte Liste da, und nur ↻
// (oder ☁) meldet an, gleicht mit Drive ab und fragt YouTube.
function automatikAn() {
  return localStorage.getItem("automatik") !== "aus";
}

// Automatik aus: Nach ↻ den Zugang beiseitelegen. Ohne ihn schicken ✓, 📌 usw.
// nichts an Drive, bis du wieder auf ↻ klickst.
function googleZugangParken() {
  clearTimeout(googleAblaufTimer);
  googleZugang = null;
  googleKnopfZeigen();
}

// Text und Farbe des Google-Knopfs
// Wolke in der Kopfleiste: grün umrandet = verbunden,
// rot durchgestrichen = nicht verbunden (der Text steht im Hinweis)
function googleKnopfZeigen() {
  const knopf = document.getElementById("google-knopf");
  const verbunden = googleZugang !== null;
  knopf.classList.toggle("verbunden", verbunden);
  // Gekoppelt und noch beim Verbinden: nicht rot, das klappt meist gleich
  const aus = !automatikAn();
  const verbindet =
    !verbunden &&
    !aus &&
    googleGekoppelt() &&
    googleFehlversuche < GOOGLE_NOCHMAL_SEKUNDEN.length;
  knopf.classList.toggle("verbindet", verbindet);
  knopf.classList.toggle("getrennt", !verbunden && !verbindet && !aus);
  googleStatusZeigen();
  abgleichStatusZeigen();
  if (GOOGLE_SKRIPT && !googleGekoppelt()) {
    knopf.title = "Klick = dieses Gerät einmal koppeln, dann bleibt es verbunden";
  } else if (verbunden) {
    knopf.title = "Mit Google verbunden (Klick = jetzt abgleichen)";
  } else if (aus) {
    knopf.title = "Automatik aus (Klick = jetzt abgleichen)";
  } else if (googleGekoppelt()) {
    knopf.title = "Gerade nicht verbunden (Klick = noch einmal versuchen)";
  } else if (localStorage.getItem("googleWarVerbunden")) {
    knopf.title = "Google-Zugang abgelaufen (Klick = neu verbinden)";
  } else {
    knopf.title = "Mit Google verbinden";
  }
}

// Wird aufgerufen, wenn das Anmeldefenster nicht aufgeht oder geschlossen wird
function googleFensterProblem(problem) {
  console.warn("Google-Fenster:", problem.type);
  if (problem.type === "popup_failed_to_open") {
    document.getElementById("fehler").textContent =
      "Das Google-Fenster wurde blockiert. Bitte Pop-ups für diese Seite erlauben.";
  }
}

document.getElementById("google-knopf").addEventListener("click", async () => {
  if (GOOGLE_SKRIPT && !googleGekoppelt()) {
    geraetKoppeln();
  } else if (googleGekoppelt()) {
    pruefungAbbrechen();
    if (await googleBereit()) {
      allesAbgleichen("☁");
    } else if (googleGekoppelt()) {
      document.getElementById("fehler").textContent =
        "Google ist gerade nicht erreichbar. Fokus-Tube versucht es von selbst weiter.";
    }
  } else if (googleZugang !== null) {
    allesAbgleichen("☁"); // schon verbunden -> nur abgleichen
  } else {
    mitGoogleVerbinden();
  }
});

// --- Dauerhaft angemeldet (Google-Skript) ---

// Jedes Gerät wird EINMAL gekoppelt: ☁ -> Google-Anmeldung -> zurück hierher.
// Danach hat es einen eigenen Schlüssel (localStorage "googleGeraet") und
// holt sich damit beim Skript von selbst neue Zugänge, ganz ohne Klick.

let googleErneuerung = null; // läuft gerade eine Erneuerung?

// --- Android-App (Ordner android/) ---

// In der App gibt es window.FokusApp. Android meldet dort selbst bei Google an,
// ohne Browser und ohne Google-Skript. "googleGeraet" ist dann einfach "app".
const inDerApp = "FokusApp" in window;
let googleAbgelehnt = null; // Zugang, den Google nicht mehr annimmt
const appWartet = new Map(); // Nummer der Frage -> Funktion für die Antwort
let appNummer = 0;

if (inDerApp) {
  window.FokusApp.onmessage = (ereignis) => {
    const antwort = JSON.parse(ereignis.data);
    appWartet.get(antwort.nr)?.(antwort);
    appWartet.delete(antwort.nr);
  };
}

// Stellt der App eine Frage. Ohne "sekunden" wartet sie beliebig lange
// (z. B. bis du im Google-Fenster dein Konto ausgesucht hast).
function appFragen(frage, sekunden) {
  const nr = ++appNummer;
  return new Promise((fertig, gescheitert) => {
    appWartet.set(nr, fertig);
    if (sekunden) {
      setTimeout(() => {
        if (appWartet.delete(nr)) {
          gescheitert(new DOMException("Keine Antwort der App", "TimeoutError"));
        }
      }, sekunden * 1000);
    }
    window.FokusApp.postMessage(JSON.stringify({ ...frage, nr: nr }));
  });
}

async function appKoppeln() {
  const antwort = await appFragen({ aktion: "koppeln" });
  if (!antwort.token) {
    koppelnGescheitert(
      "Die Google-Anmeldung hat nicht geklappt (" +
        (antwort.grund || antwort.fehler) +
        ").",
      antwort.grund || antwort.fehler,
    );
    return;
  }
  localStorage.setItem("googleGeraet", "app");
  localStorage.removeItem("googleKoppelnFehler");
  localStorage.setItem("googleWarVerbunden", "ja");
  googleMerken("verbunden");
  document.getElementById("fehler").textContent = "";
  googleZugangSetzen(antwort.token, Date.now() + antwort.sekunden * 1000);
  await allesAbgleichen();
}

// ⚙: Knopf zum Streaming-Tracker (nur in der App)
if (inDerApp) {
  const knopf = document.createElement("button");
  knopf.id = "tracker-knopf";
  knopf.className = "neu-laden-knopf menue-knopf";
  knopf.textContent = "📺 Streaming-Tracker";
  knopf.addEventListener("click", () =>
    window.FokusApp.postMessage(JSON.stringify({ aktion: "tracker" })),
  );
  document.getElementById("pruef-knopf")?.after(knopf);
}

// Zeigt den Hinweis zum Koppeln und in ⚙ den Stand der Google-Verbindung
function googleStatusZeigen() {
  const hinweis = document.getElementById("koppeln-hinweis");
  const status = document.getElementById("google-status");
  if (!hinweis || !status) {
    return; // alte index.html noch im Browser-Speicher
  }
  hinweis.hidden = !GOOGLE_SKRIPT || googleGekoppelt();
  const letztes = JSON.parse(localStorage.getItem("googleLetztes") || "null");
  status.textContent =
    "Google: " +
    (googleGekoppelt() ? "gekoppelt" : "nicht gekoppelt") +
    (letztes
      ? " · " +
        new Date(letztes.zeit).toLocaleString("de-DE", {
          day: "numeric",
          month: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }) +
        " " +
        letztes.text
      : "");
}

// Merkt sich, was zuletzt passiert ist (hilft bei der Fehlersuche am Handy)
function googleMerken(text) {
  localStorage.setItem(
    "googleLetztes",
    JSON.stringify({ zeit: Date.now(), text: text }),
  );
}

function googleGekoppelt() {
  return GOOGLE_SKRIPT !== "" && localStorage.getItem("googleGeraet") !== null;
}

// Fragt das Skript. Absichtlich ohne "Content-Type: application/json",
// sonst lehnt der Browser die Anfrage an Google Apps Script ab.
// In der Android-App antwortet stattdessen die App selbst, im gleichen Format.
async function skriptFragen(frage) {
  if (inDerApp) {
    return await appFragen({ aktion: "zugang", abgelehnt: googleAbgelehnt }, 20);
  }
  const antwort = await fetch(GOOGLE_SKRIPT, {
    method: "POST",
    body: JSON.stringify(frage),
    signal: AbortSignal.timeout(20 * 1000), // nicht ewig hängen bleiben
  });
  return await antwort.json();
}

// Gibt es einen gültigen Zugang? Gekoppelte Geräte holen sich sonst einen neuen.
async function googleBereit() {
  if (googleZugang !== null && googleZugangBis - Date.now() > 60 * 1000) {
    return true;
  }
  if (!automatikAn() && gespeichertenZugangNehmen()) {
    return true; // war nur beiseitegelegt
  }
  return googleGekoppelt() ? await googleZugangErneuern() : false;
}

function googleZugangErneuern() {
  if (googleErneuerung === null) {
    googleErneuerung = zugangVomSkriptHolen().finally(() => {
      googleErneuerung = null;
    });
  }
  return googleErneuerung;
}

async function zugangVomSkriptHolen() {
  try {
    const antwort = await skriptFragen({
      aktion: "zugang",
      schluessel: localStorage.getItem("googleGeraet"),
    });
    if (antwort.token) {
      googleMerken("verbunden");
      protokollieren("Anmeldung", "", true, "erneuert");
      googleZugangSetzen(antwort.token, Date.now() + antwort.sekunden * 1000);
      return true;
    }
    console.error("Google-Skript:", antwort);
    googleMerken("Fehler: " + (antwort.grund || antwort.fehler));
    googleFehlversuche = GOOGLE_NOCHMAL_SEKUNDEN.length; // schnell nochmal hilft nicht
    abgleichGescheitert("Anmeldung", "", "Google-Skript: " + (antwort.grund || antwort.fehler));
    if (antwort.fehler === "neu-koppeln") {
      localStorage.removeItem("googleGeraet");
      document.getElementById("fehler").textContent =
        "Google-Verbindung getrennt. Bitte einmal auf ☁ klicken.";
    } else {
      document.getElementById("fehler").textContent =
        (inDerApp
          ? "Google meldet einen Fehler: "
          : "Das Google-Skript meldet einen Fehler: ") +
        (antwort.grund || antwort.fehler);
    }
  } catch (problem) {
    console.warn("Google-Skript nicht erreichbar:", problem); // z. B. offline
    googleMerken("nicht erreichbar (" + problem.name + ")");
    const warten = GOOGLE_NOCHMAL_SEKUNDEN[googleFehlversuche];
    googleFehlversuche++;
    abgleichGescheitert("Anmeldung", "", fehlerKurz(problem));
    if (warten) {
      setTimeout(() => automatischAbgleichen("nochmal"), warten * 1000);
    }
  }
  googleZugangVergessen();
  return false;
}

// Dorthin schickt Google dich nach der Anmeldung zurück. Muss genau so in der
// Google Cloud unter "Autorisierte Weiterleitungs-URIs" stehen.
function koppelnZurueck() {
  return location.hostname === "martyrium10.github.io"
    ? "https://martyrium10.github.io/fokus-tube/"
    : location.origin + "/index.html";
}

function geraetKoppeln() {
  if (inDerApp) {
    appKoppeln();
    return;
  }
  const kennung = crypto.randomUUID(); // damit nur unsere eigene Anfrage zählt
  localStorage.setItem(
    "googleKoppeln",
    JSON.stringify({ kennung: kennung, zeit: Date.now() }),
  );
  location.href =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      redirect_uri: koppelnZurueck(),
      response_type: "code",
      scope: GOOGLE_RECHTE,
      access_type: "offline", // = Freigabe, die nicht nach 1 Stunde endet
      prompt: "consent",
      state: kennung,
    });
}

document
  .getElementById("koppeln-knopf")
  ?.addEventListener("click", geraetKoppeln);

// Meldung zeigen und den Grund für ⚙ merken
function koppelnGescheitert(meldung, grund) {
  document.getElementById("fehler").textContent = meldung;
  try {
    localStorage.setItem("googleKoppelnFehler", grund);
    googleMerken("Koppeln fehlgeschlagen: " + grund);
  } catch {
    // Speicher voll: die Meldung oben reicht
  }
  googleKnopfZeigen();
}

// Beim Start: Kommen wir gerade von der Google-Anmeldung zurück?
async function koppelnAbschliessen() {
  const adresse = new URLSearchParams(location.search);
  const kennung = adresse.get("state");
  const begonnen = JSON.parse(localStorage.getItem("googleKoppeln") || "null");
  if (!kennung || !begonnen) {
    return;
  }
  localStorage.removeItem("googleKoppeln");
  history.replaceState(null, "", location.pathname); // Code aus der Adresse
  const fehler = document.getElementById("fehler");
  if (
    begonnen.kennung !== kennung ||
    Date.now() - begonnen.zeit > 10 * 60 * 1000 ||
    !adresse.get("code")
  ) {
    koppelnGescheitert(
      "Koppeln abgebrochen. Zum Wiederholen auf ☁ klicken.",
      adresse.get("error") || "abgebrochen",
    );
    return;
  }

  try {
    const antwort = await skriptFragen({
      aktion: "koppeln",
      code: adresse.get("code"),
      zurueck: koppelnZurueck(),
    });
    if (!antwort.token) {
      console.error("Koppeln fehlgeschlagen:", antwort);
      const grund = antwort.grund || antwort.fehler;
      koppelnGescheitert(
        antwort.fehler === "falsches-konto"
          ? "Koppeln geht nur mit dem Google-Konto, in dem das Skript liegt."
          : "Koppeln hat nicht geklappt (" + grund + ").",
        grund,
      );
      return;
    }
    localStorage.setItem("googleGeraet", antwort.schluessel);
    localStorage.removeItem("googleKoppelnFehler");
    localStorage.setItem("googleWarVerbunden", "ja");
    googleMerken("verbunden");
    navigator.storage?.persist?.(); // Browser soll den Speicher nicht aufräumen
    googleZugangSetzen(antwort.token, Date.now() + antwort.sekunden * 1000);
    fehler.textContent = "";
    await allesAbgleichen("gekoppelt");
  } catch (problem) {
    console.error("Koppeln fehlgeschlagen:", problem);
    koppelnGescheitert(
      problem.name === "QuotaExceededError"
        ? "Koppeln hat nicht geklappt: Der Speicher des Browsers ist voll."
        : "Koppeln hat nicht geklappt: Das Google-Skript war nicht erreichbar (" +
            problem.name +
            ").",
      problem.name,
    );
  }
}

googleZugangLaden();

// ===== 10b. GOOGLE DRIVE (versteckter App-Ordner) =====

// Dateiname -> ID der Datei in Drive. Dauerhaft gemerkt, damit nicht
// bei jedem Abgleich erst gesucht werden muss.
let driveDateiIds = JSON.parse(localStorage.getItem("driveDateiIds") || "{}");

let driveProblem = false; // ist seit dem letzten vollen Abgleich etwas schiefgegangen?
let driveProblemText = "";
const driveInhalt = {}; // Dateiname -> was zuletzt in Drive stand (vereinheitlicht)
let driveStand = {}; // Dateiname -> Änderungszeit in Drive, die wir schon kennen

// Schickt eine Anfrage an Google Drive, mit unserem Zugangs-Token
async function driveAnfrage(adresse, methode, inhalt) {
  try {
    return await driveAnfrageSenden(adresse, methode, inhalt);
  } catch (problem) {
    if (problem.status !== 404) {
      // (404: mitDateiId sucht die Datei neu)
      driveProblem = true;
      driveProblemText = fehlerKurz(problem);
    }
    throw problem;
  }
}

async function driveAnfrageSenden(adresse, methode, inhalt) {
  const antwort = await fetch(adresse, {
    method: methode,
    headers: {
      Authorization: "Bearer " + googleZugang,
      "Content-Type": "application/json",
    },
    body: inhalt,
    signal: AbortSignal.timeout(60 * 1000), // sonst blockiert ein hängender Abgleich alle
  });

  if (antwort.status === 401) {
    googleVerbindungVerloren();
    const abgelaufen = new Error("Google-Zugang ist abgelaufen");
    abgelaufen.status = 401;
    throw abgelaufen;
  }
  if (!antwort.ok) {
    const problem = new Error(
      "Drive-Fehler " + antwort.status + ": " + (await antwort.text()),
    );
    problem.status = antwort.status;
    throw problem;
  }
  return antwort;
}

// Sucht eine Datei (z. B. "gesehen.json") im App-Ordner. Gibt es sie nicht, wird sie angelegt.
async function driveDateiFinden(name) {
  if (driveDateiIds[name]) {
    return driveDateiIds[name];
  }

  const suche =
    "https://www.googleapis.com/drive/v3/files" +
    "?spaces=appDataFolder" +
    "&q=" +
    encodeURIComponent("name = '" + name + "'") +
    "&fields=files(id)";
  const antwort = await driveAnfrage(suche, "GET");
  const daten = await antwort.json();

  if (daten.files.length > 0) {
    driveDateiIds[name] = daten.files[0].id;
  } else {
    const neueDatei = JSON.stringify({
      name: name,
      parents: ["appDataFolder"],
      mimeType: "application/json",
    });
    const neu = await driveAnfrage(
      "https://www.googleapis.com/drive/v3/files?fields=id",
      "POST",
      neueDatei,
    );
    const neuDaten = await neu.json();
    driveDateiIds[name] = neuDaten.id;
  }

  localStorage.setItem("driveDateiIds", JSON.stringify(driveDateiIds));
  return driveDateiIds[name];
}

// Führt "aktion" mit der Datei-ID aus. Gibt es die gemerkte Datei nicht
// mehr (404, z. B. anderes Google-Konto), wird einmal neu gesucht.
async function mitDateiId(name, aktion) {
  try {
    return await aktion(await driveDateiFinden(name));
  } catch (problem) {
    if (problem.status !== 404) {
      throw problem;
    }
    delete driveDateiIds[name];
    localStorage.setItem("driveDateiIds", JSON.stringify(driveDateiIds));
    return await aktion(await driveDateiFinden(name));
  }
}

// Liest eine Datei aus Drive.
// "leer" wird zurückgegeben, wenn die Datei neu und noch leer ist.
async function driveLesen(name, leer) {
  const text = await mitDateiId(name, async (id) => {
    const adresse =
      "https://www.googleapis.com/drive/v3/files/" + id + "?alt=media";
    const antwort = await driveAnfrage(adresse, "GET");
    return await antwort.text();
  });

  if (!text) {
    delete driveInhalt[name];
    return leer;
  }
  const daten = JSON.parse(text);
  driveInhalt[name] = alsVergleichstext(daten);
  return daten;
}

// Gleicher Inhalt = gleicher Text, auch wenn die Reihenfolge anders ist
function alsVergleichstext(wert) {
  if (Array.isArray(wert)) {
    return "[" + wert.map(alsVergleichstext).sort().join() + "]";
  }
  if (wert !== null && typeof wert === "object") {
    return (
      "{" +
      Object.keys(wert)
        .sort()
        .map((k) => JSON.stringify(k) + ":" + alsVergleichstext(wert[k]))
        .join() +
      "}"
    );
  }
  return JSON.stringify(wert);
}

// Schreibt eine Datei nach Drive, aber nur, wenn sich etwas geändert hat.
// Sonst würden sich zwei offene Geräte endlos gegenseitig "Neues" melden.
async function driveSchreiben(name, inhalt) {
  const text = JSON.stringify(inhalt);
  const vergleich = alsVergleichstext(JSON.parse(text));
  if (driveInhalt[name] === vergleich) {
    return;
  }
  await mitDateiId(name, async (id) => {
    const adresse =
      "https://www.googleapis.com/upload/drive/v3/files/" +
      id +
      "?uploadType=media&fields=modifiedTime";
    const antwort = await driveAnfrage(adresse, "PATCH", text);
    driveStand[name] = (await antwort.json()).modifiedTime;
    // Auch für andere Tabs auf diesem Gerät: Das war kein fremdes Gerät
    const eigene = JSON.parse(localStorage.getItem("driveEigene") || "{}");
    eigene[name] = driveStand[name];
    localStorage.setItem("driveEigene", JSON.stringify(eigene));
  });
  driveInhalt[name] = vergleich;
}

let driveFremdVon = 0; // wann ein anderes Gerät zuletzt etwas geändert hat (0 = nichts Neues)

// Hat ein anderes Gerät seit dem letzten Mal etwas geändert? (1 Anfrage)
async function driveHatNeues() {
  const antwort = await driveAnfrage(
    "https://www.googleapis.com/drive/v3/files" +
      "?spaces=appDataFolder&pageSize=100&fields=files(name,modifiedTime)",
    "GET",
  );
  const neu = {};
  for (const datei of (await antwort.json()).files) {
    neu[datei.name] = datei.modifiedTime;
  }
  const geaendert = Object.keys(neu).some((n) => neu[n] !== driveStand[n]);

  // Für die Prüfliste: Kam etwas von einem anderen Gerät? (Die Streaming-Dateien
  // zählen nicht, die schreibt am Handy eine andere App.)
  const eigene = JSON.parse(localStorage.getItem("driveEigene") || "{}");
  driveFremdVon = 0;
  for (const n of Object.keys(neu)) {
    if (!driveStand[n] || n.startsWith("streaming")) {
      continue; // beim ersten Mal kennen wir den alten Stand noch nicht
    }
    if (neu[n] !== driveStand[n] && neu[n] !== eigene[n]) {
      driveFremdVon = Math.max(driveFremdVon, new Date(neu[n]).getTime());
    }
  }
  driveStand = neu;
  return geaendert;
}

// Führt lokale Liste und Drive-Liste zusammen und speichert das Ergebnis an beiden Orten
async function gesehenAbgleichen() {
  if (googleZugang === null) {
    return; // nicht verbunden -> nichts zu tun
  }

  try {
    const ausDrive = await driveLesen("gesehen.json", {});
    const lokal = gesehenLaden();

    // Alles aus Drive übernehmen, was lokal fehlt (bei doppelten: der neuere Zeitpunkt)
    for (const videoId in ausDrive) {
      if (lokal[videoId] === undefined || ausDrive[videoId] > lokal[videoId]) {
        lokal[videoId] = ausDrive[videoId];
      }
    }

    localStorage.setItem("gesehen", JSON.stringify(lokal));
    alteEintraegeAufraeumen();
    await driveSchreiben("gesehen.json", gesehenLaden());

    console.log(
      "Abgleich mit Drive fertig:",
      Object.keys(gesehenLaden()).length,
      "Einträge",
    );
  } catch (problem) {
    console.error("Abgleich fehlgeschlagen:", problem);
    document.getElementById("fehler").textContent =
      "Abgleich mit Google Drive fehlgeschlagen.";
  }
}

// Führt eine lokale Liste ("merkliste" oder "watchLater") mit ihrer
// Drive-Datei zusammen und speichert das Ergebnis an beiden Orten.
// In Drive steht: { videos: [...], entfernt: { Video-ID: Zeitpunkt } }
let listenAbgleichLaeuft = {}; // Name -> true, solange ein Abgleich läuft
let listenAbgleichNochmal = {}; // Name -> true, wenn danach nochmal nötig

async function listeAbgleichen(name) {
  if (googleZugang === null) {
    return; // nicht verbunden -> nichts zu tun
  }
  // Läuft schon einer? Dann danach noch einmal (sonst überschreiben sie sich)
  if (listenAbgleichLaeuft[name]) {
    listenAbgleichNochmal[name] = true;
    return;
  }
  listenAbgleichLaeuft[name] = true;

  try {
    let ausDrive = await driveLesen(LISTEN[name].datei, {});
    if (Array.isArray(ausDrive)) {
      ausDrive = { videos: ausDrive, entfernt: {} }; // altes Format (nur Liste)
    }
    const lokal = listeLaden(name);
    const entfernt = entferntLaden(name);

    // Videos aus Drive übernehmen, die lokal fehlen.
    // Steht ein Video in beiden: der neuere Zeitpunkt gewinnt.
    for (const video of ausDrive.videos || []) {
      video.datum = new Date(video.datum);
      const vorhanden = lokal.find((v) => v.id === video.id);
      if (!vorhanden) {
        lokal.push(video);
      } else if (video.datum > vorhanden.datum) {
        vorhanden.datum = video.datum;
      }
    }

    // Herausgenommene Videos zusammenführen (der neuere Zeitpunkt gewinnt)
    const entferntDrive = ausDrive.entfernt || {};
    for (const id in entferntDrive) {
      if (entfernt[id] === undefined || entferntDrive[id] > entfernt[id]) {
        entfernt[id] = entferntDrive[id];
      }
    }

    // Raus fliegt, was (auf irgendeinem Gerät) nach dem Hinzufügen
    // herausgenommen oder als gesehen markiert wurde
    const gesehen = gesehenLaden();
    const bereinigt = lokal.filter(
      (v) =>
        !(gesehen[v.id] >= v.datum.getTime()) &&
        !(entfernt[v.id] >= v.datum.getTime()),
    );

    listeSpeichern(name, bereinigt);
    entferntSpeichern(name, entfernt);
    await driveSchreiben(LISTEN[name].datei, {
      videos: JSON.parse(localStorage.getItem(name)),
      entfernt: entferntLaden(name),
    });
    console.log(
      LISTEN[name].titel + " mit Drive abgeglichen:",
      bereinigt.length,
      "Videos",
    );
    seitenAnsichtAnzeigen(); // falls die Liste gerade offen ist
  } catch (problem) {
    console.error(LISTEN[name].titel + "-Abgleich fehlgeschlagen:", problem);
    document.getElementById("fehler").textContent =
      "Abgleich von " +
      LISTEN[name].titel +
      " mit Google Drive fehlgeschlagen.";
  } finally {
    listenAbgleichLaeuft[name] = false;
    if (listenAbgleichNochmal[name]) {
      listenAbgleichNochmal[name] = false;
      listeAbgleichen(name);
    }
  }
}

// Wird aufgerufen, wenn Google den Zugang ablehnt (abgelaufen).
// Das nächste "↻ Aktualisieren" verbindet von selbst neu.
function googleVerbindungVerloren() {
  // Mehrere Anfragen scheitern gleichzeitig, nur die erste kennt den Zugang noch
  googleAbgelehnt = googleZugang || googleAbgelehnt;
  googleZugangVergessen();
  if (googleGekoppelt()) {
    return; // der nächste automatische Abgleich holt einen neuen Zugang
  }
  document.getElementById("fehler").textContent =
    "Google-Zugang abgelaufen. ↻ oben verbindet neu.";
}

// ===== 10c. ABGLEICH: STATUS, PROTOKOLL UND PRÜFLISTE =====

// Alles hier gilt pro Gerät und bleibt im Browser (localStorage):
//   "abgleichStand"     { gut: letzter geglückter Abgleich, fehler: {zeit, text} }
//   "abgleichProtokoll" die letzten Ereignisse, neueste zuerst
//   "abgleichPruefung"  Situation -> wie oft es geklappt hat und was zuletzt war
//   "abgleichLebt"      wann die Seite zuletzt offen war (erkennt Neustarts)

const PROTOKOLL_ANZAHL = 60;
const PRUEF_FRIST = 60 * 1000; // so lange darf es ohne Klick höchstens dauern

const PRUEF_SITUATIONEN = {
  offen: ["Tab über 1 Stunde offen", "Anmeldung erneuert sich, Abgleich läuft weiter"],
  zurueck: ["Zurück zum Tab oder zur App", "Abgleich in wenigen Sekunden"],
  neu: ["Browser oder App neu geöffnet", "verbindet sich ohne Klick"],
  tag: ["Nach über 8 Stunden geöffnet", "verbindet sich ohne Klick"],
  internet: ["Internet war weg", "holt alles nach"],
  geraet: ["Änderung auf anderem Gerät", "kommt ohne Klick an"],
};

// localStorage lesen und schreiben. Ist er voll, geht nur die Anzeige verloren.
function jsonLesen(name, leer) {
  return JSON.parse(localStorage.getItem(name) || "null") ?? leer;
}

function jsonMerken(name, wert) {
  try {
    localStorage.setItem(name, JSON.stringify(wert));
  } catch (problem) {
    console.warn(name + " nicht gespeichert:", problem);
  }
}

// Fehler in einem kurzen, verständlichen Satz (ohne IDs oder Zugangsdaten)
function fehlerKurz(problem) {
  if (!navigator.onLine) {
    return "kein Internet";
  }
  if (problem.name === "TimeoutError") {
    return "Google antwortet nicht";
  }
  if (problem.status === 401) {
    return "Zugang abgelehnt";
  }
  if (problem.status) {
    return "Google Drive meldet Fehler " + problem.status;
  }
  if (problem.name === "TypeError") {
    return "Google nicht erreichbar";
  }
  return problem.name === "SyntaxError"
    ? "unverständliche Antwort von Google"
    : problem.name;
}

// Schreibt ein Ereignis auf. Gleiche hintereinander (alle 2 Min. "nichts
// Neues") werden zu einer Zeile zusammengefasst.
function protokollieren(was, ausloeser, gut, text) {
  const liste = jsonLesen("abgleichProtokoll", []);
  const jetzt = Date.now();
  const oben = liste[0];
  if (
    oben &&
    oben.was === was &&
    oben.ausloeser === ausloeser &&
    oben.gut === gut &&
    oben.text === text
  ) {
    oben.zeit = jetzt;
    oben.anzahl++;
  } else {
    liste.unshift({ was, ausloeser, gut, text, seit: jetzt, zeit: jetzt, anzahl: 1 });
  }
  jsonMerken("abgleichProtokoll", liste.slice(0, PROTOKOLL_ANZAHL));
  pruefDialogAktualisieren();
}

function abgleichGeglueckt(ausloeser, text) {
  jsonMerken("abgleichStand", { gut: Date.now(), fehler: null });
  protokollieren("Drive", ausloeser, true, text);
  for (const name of [...pruefungOffen.keys()]) {
    pruefungEintragen(name, true, "");
  }
  abgleichStatusZeigen();
}

function abgleichGescheitert(was, ausloeser, text) {
  const stand = jsonLesen("abgleichStand", { gut: 0 });
  jsonMerken("abgleichStand", { gut: stand.gut, fehler: { zeit: Date.now(), text } });
  protokollieren(was, ausloeser, false, text);
  abgleichStatusZeigen();
}

// --- Prüfliste: hakt sich im Alltag selbst ab ---

const pruefungOffen = new Map(); // Situation -> seit wann wir auf den Abgleich warten

// Eine Situation ist gerade eingetreten: Klappt der Abgleich jetzt ohne Klick?
function pruefungStarten(name) {
  if (!automatikAn() || !googleGekoppelt() || pruefungOffen.has(name)) {
    return;
  }
  const beginn = Date.now();
  pruefungOffen.set(name, beginn);
  setTimeout(() => {
    if (pruefungOffen.get(name) === beginn) {
      const fehler = jsonLesen("abgleichStand", {}).fehler;
      pruefungEintragen(name, false, fehler ? fehler.text : "keine Antwort");
    }
  }, PRUEF_FRIST);
}

function pruefungEintragen(name, gut, grund, sekunden) {
  const beginn = pruefungOffen.get(name);
  pruefungOffen.delete(name);
  const alle = jsonLesen("abgleichPruefung", {});
  const stand = alle[name] || { gut: 0, schlecht: 0 };
  stand[gut ? "gut" : "schlecht"]++;
  stand.zeit = Date.now();
  stand.ok = gut;
  if (gut) {
    stand.sekunden =
      beginn === undefined ? sekunden : Math.round((Date.now() - beginn) / 1000);
  } else {
    stand.fehler = { zeit: Date.now(), text: grund };
  }
  alle[name] = stand;
  jsonMerken("abgleichPruefung", alle);
  pruefDialogAktualisieren();
}

// Seite wieder verdeckt oder selbst geklickt: zählt weder als gut noch schlecht
function pruefungAbbrechen() {
  pruefungOffen.clear();
}

// --- Was gerade passiert: geöffnet, zurückgekommen, Internet weg ---

let sichtbarSeit = document.visibilityState === "visible" ? Date.now() : 0;
let verdecktSeit = 0;
let offenGeprueft = false; // "über 1 Stunde offen" nur einmal pro Mal Draufschauen
let internetWarWeg = false;

function lebenszeichen() {
  jsonMerken("abgleichLebt", Date.now());
}

function langeNichtAbgeglichen() {
  const gut = jsonLesen("abgleichStand", { gut: 0 }).gut;
  return gut > 0 && Date.now() - gut > 8 * 60 * 60 * 1000;
}

// Beim Laden der Seite (F5 zählt nicht, da war sie gerade eben noch offen)
function pruefungBeimOeffnen() {
  const lebte = jsonLesen("abgleichLebt", 0);
  lebenszeichen();
  if (document.visibilityState !== "visible" || location.search.includes("state=")) {
    return;
  }
  if (lebte > 0 && Date.now() - lebte > 30 * 1000) {
    pruefungStarten("neu");
  }
  if (langeNichtAbgeglichen()) {
    pruefungStarten("tag");
  }
}

// Muss VOR dem automatischen Abgleich auf die Ereignisse hören
document.addEventListener("visibilitychange", () => {
  lebenszeichen();
  if (document.visibilityState === "hidden") {
    verdecktSeit = Date.now();
    pruefungAbbrechen();
    return;
  }
  sichtbarSeit = Date.now();
  offenGeprueft = false;
  if (verdecktSeit > 0 && Date.now() - verdecktSeit > 60 * 1000) {
    pruefungStarten("zurueck");
  }
  if (langeNichtAbgeglichen()) {
    pruefungStarten("tag");
  }
  abgleichStatusZeigen();
});
window.addEventListener("pagehide", lebenszeichen);
window.addEventListener("offline", () => {
  internetWarWeg = true;
});
window.addEventListener("online", () => {
  if (internetWarWeg && document.visibilityState === "visible") {
    pruefungStarten("internet");
  }
  internetWarWeg = false;
});
setInterval(() => {
  lebenszeichen();
  abgleichStatusZeigen();
}, 20 * 1000);

// --- Statuszeile unter "Fokus-Tube" ---

function vorWieLange(zeit) {
  const minuten = Math.floor((Date.now() - zeit) / 60000);
  if (minuten < 1) {
    return "gerade eben";
  }
  if (minuten < 60) {
    return "vor " + minuten + " Min.";
  }
  return minuten < 24 * 60
    ? "vor " + Math.floor(minuten / 60) + " Std."
    : zeitKurz(zeit);
}

function zeitKurz(zeit) {
  const d = new Date(zeit);
  const uhr = d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
  return d.toDateString() === new Date().toDateString()
    ? uhr
    : d.toLocaleDateString("de-DE", { day: "numeric", month: "numeric" }) + " " + uhr;
}

function abgleichStatusText() {
  const stand = jsonLesen("abgleichStand", { gut: 0, fehler: null });
  const gut = stand.gut ? vorWieLange(stand.gut) : "noch nie";
  let text = "Abgeglichen " + gut;
  let warnung = false;
  if (!automatikAn()) {
    text = "Automatik aus · abgeglichen " + gut;
    if (stand.fehler) {
      text += " (zuletzt: " + stand.fehler.text + ")";
      warnung = true;
    }
  } else if (GOOGLE_SKRIPT && !googleGekoppelt()) {
    text = "Nicht gekoppelt · abgeglichen " + gut;
    warnung = true;
  } else if (stand.fehler) {
    // Die ersten schnellen Versuche nach dem Aufwachen sind noch keine Warnung
    warnung = googleFehlversuche === 0 || googleFehlversuche >= GOOGLE_NOCHMAL_SEKUNDEN.length;
    text = warnung
      ? "Abgleich klappt nicht: " + stand.fehler.text + " · zuletzt " + gut
      : "Verbinde … · abgeglichen " + gut;
  }
  if (videosVollstaendig > 0) {
    text += " · Videos " + vorWieLange(videosVollstaendig);
  }
  return { text, warnung };
}

function abgleichStatusZeigen() {
  const zeile = document.getElementById("abgleich-status");
  if (!zeile) {
    return; // alte index.html noch im Browser-Speicher
  }
  const { text, warnung } = abgleichStatusText();
  zeile.textContent = (warnung ? "⚠ " : "") + text;
  zeile.classList.toggle("warnung", warnung);
}

// --- Fenster "Anmeldung prüfen" (⚙ oder Klick auf die Statuszeile) ---

function pruefZeile(name) {
  const stand = jsonLesen("abgleichPruefung", {})[name];
  if (!stand) {
    return { zeichen: "–", text: "noch nicht vorgekommen" };
  }
  let dauer = "beim Zurückkommen";
  if (stand.sekunden !== null) {
    dauer =
      stand.sekunden < 1
        ? "sofort"
        : stand.sekunden < 120
        ? "nach " + stand.sekunden + " Sek."
        : "nach " + Math.round(stand.sekunden / 60) + " Min.";
  }
  let text = stand.ok
    ? zeitKurz(stand.zeit) + ", " + dauer
    : zeitKurz(stand.zeit) + ": " + stand.fehler.text;
  text += " · " + stand.gut + "× gut";
  if (stand.schlecht > 0) {
    text += ", " + stand.schlecht + "× nicht";
    if (stand.ok) {
      text += " (" + zeitKurz(stand.fehler.zeit) + ": " + stand.fehler.text + ")";
    }
  }
  return { zeichen: stand.ok ? "✓" : "✗", text };
}

function protokollZeile(e) {
  return (
    (e.anzahl > 1 ? zeitKurz(e.seit) + " bis " : "") +
    zeitKurz(e.zeit) +
    (e.gut ? " ✓ " : " ✗ ") +
    e.was +
    (e.ausloeser ? " (" + e.ausloeser + ")" : "") +
    ": " +
    e.text +
    (e.anzahl > 1 ? " · " + e.anzahl + "×" : "")
  );
}

function pruefDialogAktualisieren() {
  const dialog = document.getElementById("pruef-dialog");
  if (!dialog || !dialog.open) {
    return;
  }
  const element = (art, klasse, text) => {
    const e = document.createElement(art);
    e.className = klasse;
    e.textContent = text;
    return e;
  };
  document.getElementById("pruef-stand").textContent = abgleichStatusText().text;
  googleStatusZeigen();
  document.getElementById("pruef-liste").replaceChildren(
    ...Object.entries(PRUEF_SITUATIONEN).map(([name, [titel, soll]]) => {
      const { zeichen, text } = pruefZeile(name);
      const zeile = element("li", "pruef-zeile", "");
      const inhalt = element("div", "", "");
      inhalt.append(
        element("div", "pruef-titel", titel),
        element("div", "pruef-klein", "Soll: " + soll),
        element("div", "pruef-klein pruef-ergebnis", text),
      );
      const art = { "✓": " gut", "✗": " schlecht" }[zeichen] || "";
      zeile.append(element("span", "pruef-zeichen" + art, zeichen), inhalt);
      return zeile;
    }),
  );
  const protokoll = jsonLesen("abgleichProtokoll", []).slice(0, 20);
  document.getElementById("pruef-protokoll").replaceChildren(
    ...protokoll.map((e) => element("li", e.gut ? "" : "schlecht", protokollZeile(e))),
  );
}

function pruefDialogOeffnen() {
  einstellungenSchliessen();
  document.getElementById("pruef-dialog").showModal();
  pruefDialogAktualisieren();
}

// Text für Claude: enthält keine Schlüssel und keine Videos
function pruefBericht() {
  return [
    "Fokus-Tube " + (document.querySelector(".version")?.textContent || ""),
    new Date().toLocaleString("de-DE"),
    "Gerät: " + (localStorage.getItem("geraet") || "nicht festgelegt"),
    "Browser: " + navigator.userAgent,
    "Als App: " + (matchMedia("(display-mode: standalone)").matches ? "ja" : "nein"),
    "Automatik: " + (automatikAn() ? "an" : "aus"),
    document.getElementById("google-status").textContent,
    abgleichStatusText().text,
    "",
    ...Object.entries(PRUEF_SITUATIONEN).map(([name, [titel]]) => {
      const { zeichen, text } = pruefZeile(name);
      return zeichen + " " + titel + ": " + text;
    }),
    "",
    ...jsonLesen("abgleichProtokoll", []).map(protokollZeile),
  ].join("\n");
}

if (document.getElementById("pruef-dialog")) {
  const dialog = document.getElementById("pruef-dialog");
  document.getElementById("abgleich-status").addEventListener("click", pruefDialogOeffnen);
  document.getElementById("pruef-knopf").addEventListener("click", pruefDialogOeffnen);
  document
    .getElementById("pruef-schliessen")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (ereignis) => {
    if (ereignis.target === dialog) {
      dialog.close(); // Klick neben das Fenster
    }
  });
  document.getElementById("pruef-kopieren").addEventListener("click", async (ereignis) => {
    const knopf = ereignis.currentTarget;
    try {
      await navigator.clipboard.writeText(pruefBericht());
      knopf.textContent = "✓ Kopiert";
    } catch {
      knopf.textContent = "Kopieren ging nicht";
    }
    setTimeout(() => {
      knopf.textContent = "Bericht kopieren";
    }, 2000);
  });
  document.getElementById("pruef-leeren").addEventListener("click", () => {
    localStorage.removeItem("abgleichPruefung");
    localStorage.removeItem("abgleichProtokoll");
    pruefDialogAktualisieren();
  });

  const schalter = document.getElementById("automatik-schalter");
  schalter.checked = automatikAn();
  schalter.addEventListener("change", () => {
    localStorage.setItem("automatik", schalter.checked ? "an" : "aus");
    pruefungAbbrechen();
    if (schalter.checked) {
      googleZugangLaden();
      automatischAbgleichen("eingeschaltet");
      neueVideosSuchen();
    } else if (abgleichLaeuft === null) {
      googleZugangParken(); // läuft gerade einer, legt der ihn danach beiseite
    }
    abgleichStatusZeigen();
  });
}

// ===== 11. HAUPTABLAUF =====

// Macht aus einem Video eine kurze Zeile für die Tabelle in der Konsole
function tabellenZeile(video) {
  return {
    kanal: video.kanal,
    titel: video.titel,
    dauer: dauerAlsText(video.sekunden),
    einbettbar: video.einbettbar,
  };
}

// Übersetzt Fehlermeldungen von YouTube in verständliches Deutsch
function fehlerAlsText(meldung) {
  if (meldung.toLowerCase().includes("quota")) {
    return "Das YouTube-Tageskontingent ist aufgebraucht. Ab ca. 9 Uhr morgens geht es wieder.";
  }
  return "Nicht alle Videos konnten geladen werden: " + meldung;
}

let listeGeladen = false; // wurden die Kanal-Videos schon einmal angezeigt?

// Gleicht Gesehen, 📌, 🕒 und Archiv-Gesehen GLEICHZEITIG mit Drive ab
// und baut danach die Liste mit dem neuen Stand auf.
let abgleichLaeuft = null;

function allesAbgleichen(ausloeser) {
  if (abgleichLaeuft === null) {
    abgleichLaeuft = allesAbgleichenJetzt(ausloeser).finally(() => {
      abgleichLaeuft = null;
      if (!automatikAn()) {
        googleZugangParken();
      }
    });
  }
  return abgleichLaeuft;
}

async function allesAbgleichenJetzt(ausloeser) {
  if (!(await googleBereit())) {
    return; // nicht verbunden -> nichts zu tun
  }
  driveProblem = false;
  await Promise.all([
    gesehenAbgleichen(),
    listeAbgleichen("merkliste"),
    listeAbgleichen("watchLater"),
    archivGesehenAbgleichen(),
    statistikAbgleichen(),
    fortschrittAbgleichen(),
    streamingAbgleichen(),
  ]);
  if (listeGeladen && listenStand() !== hauptlisteStand) {
    hauptlisteZusammenstellen();
  }
  // Eine alte Fehlermeldung vom Abgleich stimmt jetzt nicht mehr
  const fehler = document.getElementById("fehler");
  if (!driveProblem && fehler.textContent.includes("Google Drive fehlgeschlagen")) {
    fehler.textContent = "";
  }
  if (driveProblem) {
    driveGescheitert(ausloeser, driveProblemText);
  } else {
    driveFehlversuche = 0;
    abgleichGeglueckt(ausloeser, "alles abgeglichen");
  }
}

// Drive hat nicht geantwortet: bald nochmal, nicht erst in ABGLEICH_MINUTEN
let driveFehlversuche = 0;

function driveGescheitert(ausloeser, text) {
  abgleichGescheitert("Drive", ausloeser, text);
  const warten = GOOGLE_NOCHMAL_SEKUNDEN[driveFehlversuche];
  driveFehlversuche++;
  if (warten) {
    setTimeout(() => automatischAbgleichen("nochmal"), warten * 1000);
  }
}

// Läuft von selbst: beim Zurückkommen auf die Seite, wenn das Internet wieder
// da ist und alle ABGLEICH_MINUTEN, solange die Seite sichtbar ist.
let automatischZuletzt = 0;

async function automatischAbgleichen(ausloeser) {
  const gleich = ausloeser === "nochmal" || ausloeser === "eingeschaltet";
  if (
    !automatikAn() ||
    document.visibilityState !== "visible" ||
    (!gleich && Date.now() - automatischZuletzt < 10 * 1000)
  ) {
    return;
  }
  automatischZuletzt = Date.now();
  // Frische Streaming-Zeiten bei der Erweiterung abholen (ohne sie passiert nichts)
  window.postMessage({ typ: "fokus-tube-pc-frage" }, location.origin);

  if (!offenGeprueft && Date.now() - sichtbarSeit > 60 * 60 * 1000) {
    offenGeprueft = true;
    pruefungStarten("offen");
  }

  const warOhneZugang = googleZugang === null;
  if (!(await googleBereit())) {
    return;
  }
  try {
    // Ohne Zugang oder nach einem Fehler kann hier etwas liegen geblieben sein
    const nachholen = warOhneZugang || driveProblem;
    const neues = await driveHatNeues();
    const fremdVon = driveFremdVon;
    if (neues || nachholen) {
      await allesAbgleichen(ausloeser);
      if (fremdVon > 0 && !driveProblem && googleGekoppelt()) {
        // Die Dauer sagt nur etwas, wenn die Seite die ganze Zeit sichtbar war
        const sekunden =
          sichtbarSeit < fremdVon
            ? Math.max(0, Math.round((Date.now() - fremdVon) / 1000))
            : null;
        pruefungEintragen("geraet", true, "", sekunden);
      }
    } else {
      driveFehlversuche = 0;
      abgleichGeglueckt(ausloeser, "nichts Neues");
    }
  } catch (problem) {
    console.warn("Automatischer Abgleich, nächster Versuch folgt:", problem);
    driveGescheitert(ausloeser, fehlerKurz(problem));
  }
}

document.addEventListener("visibilitychange", () =>
  automatischAbgleichen("zurückgekommen"),
);
window.addEventListener("online", () =>
  automatischAbgleichen("Internet wieder da"),
);
setInterval(
  () => automatischAbgleichen("alle " + ABGLEICH_MINUTEN + " Min."),
  ABGLEICH_MINUTEN * 60 * 1000,
);

// Schaut von selbst nach neuen Videos: solange die Seite sichtbar ist und beim
// Zurückkommen, aber nur, wenn die letzte Abfrage über CACHE_MINUTEN her ist.
// Klappt es nicht, bleibt die Liste, wie sie ist, und es kommt keine Meldung.
let ladeNummer = 0; // zählt jedes Laden, damit ein Klick auf ↻ Vorrang hat
let laedtGerade = false;
let videosPauseBis = 0; // nach einem Fehler nicht dauernd nachfragen (Kontingent)
let videosFehlversuche = 0;

async function neueVideosSuchen() {
  const jetzt = Date.now();
  if (
    !automatikAn() ||
    document.visibilityState !== "visible" ||
    !navigator.onLine ||
    laedtGerade ||
    jetzt < videosPauseBis ||
    jetzt - videosStand < CACHE_MINUTEN * 60 * 1000
  ) {
    return;
  }

  ladeNummer = ladeNummer + 1;
  const nummer = ladeNummer;
  laedtGerade = true;
  letzterFehler = null;
  try {
    // Hat ein anderer Tab gerade erst geladen, reicht dessen Zwischenspeicher.
    // Die 10-Tage-Liste steht dort nicht, die kommt immer von YouTube.
    const alleVideos = await alleVideosHolen(tageAktuell !== TAGE_ZURUECK, true);
    if (nummer !== ladeNummer) {
      return; // inzwischen wurde ↻ oder "Letzte 10 Tage" geklickt
    }
    if (alleVideos === null) {
      // z. B. Tageskontingent aufgebraucht
      console.warn("Neue Videos suchen, YouTube meldet:", letzterFehler);
      videosPauseBis = Date.now() + CACHE_MINUTEN * 60 * 1000;
      protokollieren("Videos", "automatisch", false, fehlerAlsText(letzterFehler));
      return;
    }

    videosFehlversuche = 0;
    protokollieren("Videos", "automatisch", true, "geladen");
    abgleichStatusZeigen();

    // Nur neu aufbauen, wenn sich etwas geändert hat
    const neue = alleVideos.filter(videoPasst);
    const alsText = (videos) => videos.map((video) => video.id).join();
    if (!listeGeladen || alsText(neue) !== alsText(kanalVideos)) {
      kanalVideos = neue;
      listeGeladen = true;
      hauptlisteZusammenstellen();
    }
    // Eine alte Meldung vom letzten Laden stimmt jetzt nicht mehr
    const fehler = document.getElementById("fehler");
    if (/^(Keine Verbindung zu YouTube|Das YouTube-|Nicht alle Videos)/.test(fehler.textContent)) {
      fehler.textContent = "";
      statusAktualisieren();
    }
  } catch (problem) {
    // z. B. Internet noch nicht da: nach 1 Minute nochmal, dann nach 2, 4, 8 …
    const minuten = Math.min(2 ** videosFehlversuche, CACHE_MINUTEN);
    videosFehlversuche = videosFehlversuche + 1;
    videosPauseBis = Date.now() + minuten * 60 * 1000;
    console.warn("Neue Videos suchen, nächster Versuch folgt:", problem);
    protokollieren("Videos", "automatisch", false, "YouTube nicht erreichbar");
  } finally {
    if (nummer === ladeNummer) {
      laedtGerade = false;
    }
  }
}

document.addEventListener("visibilitychange", neueVideosSuchen);
window.addEventListener("online", neueVideosSuchen);
setInterval(neueVideosSuchen, 60 * 1000);

async function start(neuLaden, tage = TAGE_ZURUECK) {
  ladeNummer = ladeNummer + 1;
  const nummer = ladeNummer;
  laedtGerade = true;
  tageAktuell = tage;
  const status = document.getElementById("status");
  const fehler = document.getElementById("fehler");
  status.textContent = "Lade Videos …";
  fehler.textContent = "";
  letzterFehler = null;

  try {
    alteEintraegeAufraeumen();
    // Drive-Abgleich läuft nebenher, die Liste wird danach von selbst neu gebaut
    if (neuLaden || automatikAn()) {
      allesAbgleichen(neuLaden ? "↻" : "geöffnet");
    }

    // Beim ersten Laden sofort die zuletzt gespeicherten Videos zeigen,
    // auch wenn sie älter als CACHE_MINUTEN sind. YouTube lädt im Hintergrund.
    if (!listeGeladen) {
      const alteVideos = cacheLesen(true);
      if (alteVideos) {
        kanalVideos = alteVideos.filter(videoPasst);
        listeGeladen = true;
        hauptlisteZusammenstellen();
        if (neuLaden || automatikAn()) {
          status.textContent += " · wird aktualisiert …";
        }
      }
    }

    // Automatik aus: Beim Öffnen bleibt es bei der gespeicherten Liste
    if (!neuLaden && !automatikAn()) {
      if (!listeGeladen) {
        status.textContent = "Zum Laden oben auf ↻ klicken.";
      }
      return;
    }

    const alleVideos = await alleVideosHolen(neuLaden);

    kanalVideos = alleVideos.filter(videoPasst);
    listeGeladen = true;
    const aussortiert = alleVideos.filter((video) => !videoPasst(video));
    // Kanal-Videos + Merkliste, ohne Watch Later und Gesehenes
    const { passende, ungesehen } = hauptlisteZusammenstellen();

    console.log(
      "ANGEZEIGT:",
      ungesehen.length,
      "| schon gesehen:",
      passende.length - ungesehen.length,
    );
    console.table(ungesehen.map(tabellenZeile));
    console.log("AUSSORTIERT:", aussortiert.length);
    console.table(aussortiert.map(tabellenZeile));

    protokollieren(
      "Videos",
      neuLaden ? "↻" : "geöffnet",
      !letzterFehler,
      letzterFehler ? fehlerAlsText(letzterFehler) : "geladen",
    );
    abgleichStatusZeigen();

    if (letzterFehler) {
      fehler.textContent = fehlerAlsText(letzterFehler);
      if (alleVideos.length === 0) {
        status.textContent = "Laden fehlgeschlagen.";
      }
    }
  } catch (problem) {
    console.error(problem);
    status.textContent = "Laden fehlgeschlagen.";
    fehler.textContent =
      "Keine Verbindung zu YouTube. Bist du online? Dann oben auf ↻ klicken.";
    protokollieren("Videos", neuLaden ? "↻" : "geöffnet", false, "YouTube nicht erreichbar");
  } finally {
    if (nummer === ladeNummer) {
      laedtGerade = false;
    }
  }
}

// "↻ Aktualisieren" (und "🕘 Letzte 10 Tage"): Ist der Google-Zugang
// abgelaufen, wird im selben Klick still neu verbunden. YouTube lädt
// gleichzeitig, der Drive-Abgleich startet, sobald Google antwortet.
function aktualisieren(tage) {
  pruefungAbbrechen(); // selbst geklickt: sagt nichts über die Automatik
  if (
    googleZugang === null &&
    !(!automatikAn() && gespeichertenZugangNehmen()) &&
    !googleGekoppelt() && // gekoppelt: start() holt den Zugang selbst
    localStorage.getItem("googleWarVerbunden")
  ) {
    // Noch nicht gekoppelt: gleich richtig koppeln, nicht wieder nur für
    // 1 Stunde anmelden. Klappte das Koppeln nicht, bleibt der alte Weg.
    if (GOOGLE_SKRIPT && !localStorage.getItem("googleKoppelnFehler")) {
      geraetKoppeln();
      return;
    }
    mitGoogleVerbinden();
  }
  start(true, tage);
}

document
  .getElementById("neu-laden-knopf")
  .addEventListener("click", () => aktualisieren(TAGE_ZURUECK));

document
  .getElementById("zehn-tage-knopf")
  .addEventListener("click", () => {
    einstellungenSchliessen();
    aktualisieren(TAGE_ERWEITERT);
  });
pruefungBeimOeffnen();
start();
koppelnAbschliessen();

// ===== 12. SEITENLEISTE: LISTEN UND ARCHIV-KANÄLE =====

// Oben 📌 Merkliste und 🕒 Watch Later, darunter die Archiv-Kanäle.
// Ein Klick zeigt die Videos statt der normalen Liste an.
// Archiv-Kanäle: pro Kanal werden EINMAL alle Videos geladen und dauerhaft
// gespeichert (localStorage "archiv_@handle"). Danach wird höchstens alle
// ARCHIV_NACHLADEN_TAGE nach neuen Videos geschaut.

let seitenAnsicht = "home"; // "home", "themen", "merkliste", "watchLater" oder ein Kanal wie "@GIFGAS"
let archivAlle = []; // alle passenden Videos des offenen Archiv-Kanals
let archivLaedt = false; // werden gerade Archiv-Videos geladen?
let seitenSortierung = "beliebteste";
let seitenAnzahl = 10; // wie viele gerade angezeigt werden

// Alle Sortierungen: Text auf dem Knopf und wie verglichen wird
const SORTIERUNGEN = {
  beliebteste: {
    text: "Beliebteste",
    vergleich: (a, b) => (b.aufrufe || 0) - (a.aufrufe || 0),
  },
  neueste: { text: "Neueste", vergleich: (a, b) => b.datum - a.datum },
  aelteste: { text: "Älteste", vergleich: (a, b) => a.datum - b.datum },
  neuHinzu: { text: "Neu hinzugefügt", vergleich: (a, b) => b.datum - a.datum },
  altHinzu: { text: "Alt hinzugefügt", vergleich: (a, b) => a.datum - b.datum },
  kuerzeste: {
    text: "Kürzeste zuerst",
    vergleich: (a, b) => (a.sekunden || 0) - (b.sekunden || 0),
  },
};
const SORTIERUNGEN_ARCHIV = ["beliebteste", "neueste", "aelteste"];
const SORTIERUNGEN_LISTE = ["neuHinzu", "altHinzu", "kuerzeste"];

// --- Eigene Gesehen-Liste fürs Archiv (wird NIE aufgeräumt) ---

function archivGesehenLaden() {
  const text = localStorage.getItem("archivGesehen");
  if (!text) {
    return {};
  }
  return JSON.parse(text);
}

function archivGesehenMarkieren(videoId) {
  const gesehen = archivGesehenLaden();
  gesehen[videoId] = Date.now();
  localStorage.setItem("archivGesehen", JSON.stringify(gesehen));
  archivGesehenAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
}

// Wie gesehenAbgleichen(), nur mit eigener Datei und ohne Aufräumen
async function archivGesehenAbgleichen() {
  if (googleZugang === null) {
    return; // nicht verbunden -> nichts zu tun
  }

  try {
    const ausDrive = await driveLesen("archiv-gesehen.json", {});
    const lokal = archivGesehenLaden();

    for (const videoId in ausDrive) {
      if (lokal[videoId] === undefined || ausDrive[videoId] > lokal[videoId]) {
        lokal[videoId] = ausDrive[videoId];
      }
    }

    localStorage.setItem("archivGesehen", JSON.stringify(lokal));
    await driveSchreiben("archiv-gesehen.json", lokal);
    console.log(
      "Archiv-Gesehen mit Drive abgeglichen:",
      Object.keys(lokal).length,
      "Einträge",
    );
    seitenAnsichtAnzeigen(); // falls offen: mit dem neuen Stand anzeigen
  } catch (problem) {
    console.error("Archiv-Abgleich fehlgeschlagen:", problem);
    document.getElementById("fehler").textContent =
      "Abgleich der Archiv-Liste mit Google Drive fehlgeschlagen.";
  }
}

// --- Speicher für die Videos eines Archiv-Kanals ---

function archivCacheLesen(handle) {
  const text = localStorage.getItem("archiv_" + handle);
  if (!text) {
    return null;
  }
  const cache = JSON.parse(text);
  for (const video of cache.videos) {
    video.datum = new Date(video.datum); // Text wieder in ein Datum umwandeln
  }
  return cache;
}

function archivCacheSchreiben(handle, videos) {
  // Nur das Nötigste speichern, damit der Speicher klein bleibt
  const kurz = videos.map((v) => ({
    id: v.id,
    titel: v.titel,
    datum: v.datum,
    sekunden: v.sekunden,
    einbettbar: v.einbettbar,
    live: v.live,
    bild: v.bild,
    aufrufe: v.aufrufe,
  }));
  try {
    localStorage.setItem(
      "archiv_" + handle,
      JSON.stringify({ zeit: Date.now(), videos: kurz }),
    );
  } catch (problem) {
    // Speicher voll: Videos werden trotzdem angezeigt, nur nicht gemerkt
    console.warn("Archiv konnte nicht gespeichert werden:", problem);
  }
}

// Liest eine Upload-Playlist von vorne (neueste zuerst).
// Hört auf, sobald ein schon bekanntes Video kommt.
// Gibt null zurück, wenn die Playlist nicht abrufbar ist.
async function archivPlaylistLesen(playlistId, bekannteIds) {
  const videos = [];
  const status = document.getElementById("archiv-status");
  let seitenToken = "";
  let seitenZahl = 0;

  while (true) {
    const adresse =
      "https://www.googleapis.com/youtube/v3/playlistItems" +
      "?part=snippet,contentDetails" +
      "&maxResults=50" +
      "&playlistId=" +
      playlistId +
      "&pageToken=" +
      seitenToken +
      "&key=" +
      API_SCHLUESSEL;

    const antwort = await fetch(adresse);
    const daten = await antwort.json();
    seitenZahl = seitenZahl + 1;

    if (!antwort.ok) {
      console.warn("Archiv-Playlist nicht abrufbar:", daten.error.message);
      if (antwort.status !== 404) {
        letzterFehler = daten.error.message;
      }
      return null;
    }

    for (const eintrag of daten.items) {
      const id = eintrag.contentDetails.videoId;
      const datumText = eintrag.contentDetails.videoPublishedAt;
      if (bekannteIds.has(id)) {
        return videos; // ab hier kennen wir schon alles
      }
      if (!datumText) {
        continue; // privat oder gelöscht
      }
      videos.push({
        id: id,
        titel: eintrag.snippet.title,
        datum: new Date(datumText),
      });
    }

    status.textContent = "Lade Videos … " + videos.length;

    // Keine weitere Seite, oder Sicherheitsgrenze (3000 Videos) erreicht
    if (!daten.nextPageToken || seitenZahl >= 60) {
      return videos;
    }
    seitenToken = daten.nextPageToken;
  }
}

// Holt alle Videos eines Archiv-Kanals: aus dem Speicher oder von YouTube.
// allesNeu = true: alles komplett neu laden (z. B. für aktuelle Aufrufzahlen)
async function archivVideosHolen(handle, allesNeu) {
  const info = await kanalInfoHolen(handle, true);
  if (!info) {
    throw new Error("Kanal nicht gefunden: " + handle);
  }

  // Filter-Einstellungen aus KANAELE übernehmen, falls der Kanal dort steht
  const eintrag = KANAELE.find((k) => k.handle === handle) || {
    handle: handle,
  };

  let gespeichert = null;
  if (!allesNeu) {
    gespeichert = archivCacheLesen(handle);
  }

  let videos;
  const tageAlt = gespeichert
    ? (Date.now() - gespeichert.zeit) / (24 * 60 * 60 * 1000)
    : Infinity;

  if (gespeichert && tageAlt < ARCHIV_NACHLADEN_TAGE) {
    console.log("Archiv aus dem Speicher (0 Einheiten):", info.name);
    videos = gespeichert.videos;
  } else {
    const bekannte = gespeichert ? gespeichert.videos : [];
    const bekannteIds = new Set(bekannte.map((v) => v.id));

    // Erst ohne Shorts/Livestreams versuchen, sonst normale Uploads
    const playlistOhneShorts = "UULF" + info.uploadPlaylist.slice(2);
    let neue = await archivPlaylistLesen(playlistOhneShorts, bekannteIds);
    if (neue === null) {
      neue = await archivPlaylistLesen(info.uploadPlaylist, bekannteIds);
    }
    if (neue === null) {
      throw new Error(letzterFehler || "Playlist nicht abrufbar");
    }

    await videoDetailsHolen(neue);
    videos = neue.concat(bekannte);
    archivCacheSchreiben(handle, videos);
    console.log(
      "Archiv von YouTube:",
      info.name,
      "|",
      neue.length,
      "neue Videos,",
      videos.length,
      "insgesamt",
    );
  }

  for (const video of videos) {
    video.kanal = info.name;
    video.kanalEintrag = eintrag;
    video.quelle = "archiv";
  }
  return videos;
}

// --- Anzeige ---

// Ist gerade eine Liste (📌/🕒) offen?
function istListenAnsicht() {
  return LISTEN[seitenAnsicht] !== undefined;
}

// Ist gerade 🏠 oder 🗂️ offen (also die normale Liste)?
function istHauptAnsicht() {
  return seitenAnsicht === "home" || seitenAnsicht === "themen";
}

// Wie viele Videos beim Öffnen (und nach dem Umsortieren) angezeigt werden:
// 🕒 Watch Later alle, 📌 Merkliste alle, Archiv-Kanäle ARCHIV_ANZAHL_START
function anzahlZuBeginn() {
  if (seitenAnsicht === "watchLater") {
    return Infinity; // unendlich = immer alle
  }
  if (seitenAnsicht === "merkliste") {
    return Infinity; // unendlich = immer alle
  }
  return ARCHIV_ANZAHL_START;
}

// Wie viele Videos ein Klick auf "Mehr anzeigen" dazuholt
function anzahlMehr() {
  if (istListenAnsicht()) {
    return 10;
  }
  return ARCHIV_ANZAHL_MEHR;
}

// Zeigt die Videos der offenen Liste bzw. des offenen Archiv-Kanals an
function seitenAnsichtAnzeigen() {
  if (istHauptAnsicht() || archivLaedt) {
    return; // normale Liste offen (macht videosAnzeigen), oder das Archiv lädt noch
  }

  let videos;
  if (istListenAnsicht()) {
    videos = listeLaden(seitenAnsicht).filter(istUngesehen);
  } else {
    const gesehen = gesehenLaden();
    const archivGesehen = archivGesehenLaden();
    const inListen = listeLaden("merkliste").concat(listeLaden("watchLater"));
    videos = archivAlle.filter(
      (v) =>
        archivGesehen[v.id] === undefined &&
        gesehen[v.id] === undefined &&
        !inListen.some((l) => l.id === v.id),
    );
  }

  videos.sort(SORTIERUNGEN[seitenSortierung].vergleich);

  const bereich = document.getElementById("archiv-videos");
  bereich.innerHTML = "";
  bereich.append(listeBauen(videos.slice(0, seitenAnzahl)));

  const mehrKnopf = document.getElementById("archiv-mehr-knopf");
  mehrKnopf.hidden = videos.length <= seitenAnzahl;
  mehrKnopf.textContent = "Mehr anzeigen (+" + anzahlMehr() + ")";

  const status = document.getElementById("archiv-status");
  if (istListenAnsicht()) {
    let sekunden = 0;
    for (const video of videos) {
      sekunden = sekunden + (video.sekunden || 0);
    }
    if (videos.length === 0) {
      status.textContent = "Die Liste ist leer.";
    } else if (videos.length === 1) {
      status.textContent = "1 Video · " + gesamtdauerAlsText(sekunden);
    } else {
      status.textContent =
        videos.length + " Videos · " + gesamtdauerAlsText(sekunden);
    }
  } else if (videos.length === 0) {
    status.textContent = "Alles von diesem Kanal gesehen!";
  } else {
    status.textContent =
      videos.length + " von " + archivAlle.length + " Videos ungesehen";
  }

  for (const knopf of document.querySelectorAll(".archiv-sortier-knopf")) {
    knopf.classList.toggle(
      "aktiv",
      knopf.dataset.sortierung === seitenSortierung,
    );
  }
}

// Baut die Sortier-Knöpfe (Archiv und Listen haben verschiedene)
function sortierKnoepfeBauen(sortierungen) {
  const bereich = document.getElementById("archiv-sortierung");
  bereich.innerHTML = "";
  for (const schluessel of sortierungen) {
    const knopf = document.createElement("button");
    knopf.className = "archiv-knopf archiv-sortier-knopf";
    knopf.dataset.sortierung = schluessel;
    knopf.textContent = SORTIERUNGEN[schluessel].text;
    knopf.addEventListener("click", () => {
      seitenSortierung = schluessel;
      seitenAnzahl = anzahlZuBeginn(); // wieder oben anfangen
      seitenAnsichtAnzeigen();
    });
    bereich.append(knopf);
  }
}

// Lädt die Videos des offenen Archiv-Kanals und zeigt sie an
async function archivLaden(allesNeu) {
  const handle = seitenAnsicht;
  const status = document.getElementById("archiv-status");
  status.textContent = "Lade Videos …";
  document.getElementById("archiv-videos").innerHTML = "";
  document.getElementById("archiv-mehr-knopf").hidden = true;
  letzterFehler = null;
  archivLaedt = true;

  try {
    const videos = await archivVideosHolen(handle, allesNeu);
    if (seitenAnsicht !== handle) {
      return; // inzwischen wurde etwas anderes geöffnet
    }

    archivAlle = videos.filter(videoPasst);

    // Was in der normalen Liste schon gesehen wurde, dauerhaft ins Archiv übernehmen
    // (die normale Gesehen-Liste wird nach 20 Tagen aufgeräumt)
    const gesehen = gesehenLaden();
    const archivGesehen = archivGesehenLaden();
    let neuDazu = false;
    for (const video of archivAlle) {
      if (gesehen[video.id] !== undefined && !archivGesehen[video.id]) {
        archivGesehen[video.id] = gesehen[video.id];
        neuDazu = true;
      }
    }
    if (neuDazu) {
      localStorage.setItem("archivGesehen", JSON.stringify(archivGesehen));
      archivGesehenAbgleichen(); // läuft im Hintergrund
    }

    archivLaedt = false;
    seitenAnsichtAnzeigen();
  } catch (problem) {
    console.error(problem);
    if (seitenAnsicht !== handle) {
      return;
    }
    status.textContent = "Laden fehlgeschlagen.";
    if (letzterFehler) {
      status.textContent += " " + fehlerAlsText(letzterFehler);
    }
  } finally {
    if (seitenAnsicht === handle) {
      archivLaedt = false;
    }
  }
}

// Klick auf ein Symbol in der Seitenleiste: diese Ansicht öffnen
async function seitenAnsichtOeffnen(schluessel) {
  statistikSchliessen(); // falls die Statistik offen ist
  seitenAnsicht = schluessel;
  seitenAnzahl = anzahlZuBeginn();
  archivAlle = [];
  archivLaedt = false;
  archivMenueSchliessen();
  seitenleisteMarkieren();

  const hauptListe = document.getElementById("haupt-liste");
  const seitenBereich = document.getElementById("archiv-bereich");

  // 🏠 und 🗂️: die normale Liste, nur anders sortiert
  if (istHauptAnsicht()) {
    seitenBereich.hidden = true;
    hauptListe.hidden = false;
    if (schluessel === "home") {
      ansicht = "neueste";
      document.getElementById("haupt-titel").textContent = "Neue Videos";
    } else {
      ansicht = "themen";
      document.getElementById("haupt-titel").textContent = "Nach Themen";
    }
    videosAnzeigen(angezeigteVideos);
    return;
  }

  hauptListe.hidden = true;
  seitenBereich.hidden = false;

  // 📌 und 🕒: gespeicherte Liste, mit Link-Feld
  if (istListenAnsicht()) {
    seitenSortierung = "neuHinzu";
    sortierKnoepfeBauen(SORTIERUNGEN_LISTE);
    document.getElementById("archiv-neu-knopf").hidden = true;
    document.getElementById("merken-form").hidden = false;
    document.getElementById("archiv-titel").textContent =
      LISTEN[schluessel].titel;
    seitenAnsichtAnzeigen();
    return;
  }

  // Archiv-Kanal
  seitenSortierung = "beliebteste";
  sortierKnoepfeBauen(SORTIERUNGEN_ARCHIV);
  document.getElementById("archiv-neu-knopf").hidden = false;
  document.getElementById("merken-form").hidden = true;
  document.getElementById("archiv-titel").textContent = "";
  const info = await kanalInfoHolen(schluessel, true);
  if (seitenAnsicht !== schluessel) {
    return; // inzwischen wurde etwas anderes geöffnet
  }
  document.getElementById("archiv-titel").textContent = info
    ? info.name
    : schluessel;
  await archivLaden(false);
}

// Hebt das Symbol der offenen Ansicht hervor.
// Auf dem Handy zeigt 📼 das Logo des offenen Archiv-Kanals.
function seitenleisteMarkieren() {
  for (const knopf of document.querySelectorAll(".archiv-logo")) {
    knopf.classList.toggle("aktiv", knopf.dataset.handle === seitenAnsicht);
  }

  const archivKnopf = document.querySelector(".leisten-archiv-knopf");
  if (!archivKnopf) {
    return; // Leiste noch nicht gebaut
  }
  const kanalOffen = ARCHIV_KANAELE.includes(seitenAnsicht);
  archivKnopf.classList.toggle("aktiv", kanalOffen);
  archivKnopf.innerHTML = "";
  const gespeichert = localStorage.getItem("kanal_" + seitenAnsicht);
  if (kanalOffen && gespeichert) {
    const bild = document.createElement("img");
    bild.src = JSON.parse(gespeichert).logo;
    bild.alt = "";
    archivKnopf.append(bild);
  } else {
    archivKnopf.textContent = "📼";
  }
}

// 📼-Menü (nur Handy): Kanal-Logos über der Fußleiste auf- und zuklappen
function archivMenueSchliessen() {
  const archiv = document.querySelector(".leisten-archiv");
  if (archiv) {
    archiv.classList.remove("offen");
  }
}

// Baut einen runden Knopf für die Seitenleiste
function leistenKnopfBauen(schluessel, titel) {
  const knopf = document.createElement("button");
  knopf.className = "archiv-logo";
  knopf.dataset.handle = schluessel;
  knopf.title = titel;
  knopf.addEventListener("click", () => {
    // Nochmal auf das offene Symbol klicken = zurück zu 🏠
    if (seitenAnsicht === schluessel) {
      seitenAnsichtOeffnen("home");
    } else {
      seitenAnsichtOeffnen(schluessel);
    }
  });
  return knopf;
}

// Baut einen runden Knopf mit Symbol (🏠, 🗂️, 📌, 🕒)
function symbolKnopfBauen(schluessel, symbol, titel) {
  const knopf = leistenKnopfBauen(schluessel, titel);
  knopf.classList.add("listen-logo");
  knopf.textContent = symbol;
  return knopf;
}

function trennerBauen() {
  const trenner = document.createElement("span");
  trenner.className = "leisten-trenner";
  return trenner;
}

// Baut die Seitenleiste: 🏠 🗂️ | 📌 🕒 | Archiv-Kanäle
// (auf dem Handy stecken die Kanäle hinter 📼)
async function seitenleisteBauen() {
  const leiste = document.getElementById("archiv-leiste");
  leiste.innerHTML = "";

  leiste.append(symbolKnopfBauen("home", "🏠", "Neue Videos"));
  leiste.append(symbolKnopfBauen("themen", "🗂️", "Nach Themen"));
  leiste.append(trennerBauen());
  for (const name in LISTEN) {
    leiste.append(
      symbolKnopfBauen(name, LISTEN[name].symbol, LISTEN[name].titel),
    );
  }
  leiste.append(trennerBauen());

  // Archiv: 📼-Knopf (nur Handy) + die Kanal-Logos
  const archiv = document.createElement("div");
  archiv.className = "leisten-archiv";

  const archivKnopf = document.createElement("button");
  archivKnopf.className = "archiv-logo listen-logo leisten-archiv-knopf";
  archivKnopf.title = "Archiv-Kanäle";
  archivKnopf.textContent = "📼";
  archivKnopf.addEventListener("click", () => {
    archiv.classList.toggle("offen");
  });

  const kanaele = document.createElement("div");
  kanaele.className = "leisten-kanaele";

  archiv.append(archivKnopf, kanaele);
  leiste.append(archiv);
  seitenleisteMarkieren();

  for (const handle of ARCHIV_KANAELE) {
    const info = await kanalInfoHolen(handle, true);
    if (!info) {
      continue;
    }
    const knopf = leistenKnopfBauen(handle, info.name);
    const bild = document.createElement("img");
    bild.src = info.logo;
    bild.alt = info.name;
    knopf.append(bild);
    kanaele.append(knopf);
  }
  seitenleisteMarkieren();
}

// Tipp irgendwo außerhalb des 📼-Menüs schließt es
document.addEventListener("click", (ereignis) => {
  if (!ereignis.target.closest(".leisten-archiv")) {
    archivMenueSchliessen();
  }
});

document.getElementById("archiv-mehr-knopf").addEventListener("click", () => {
  seitenAnzahl = seitenAnzahl + anzahlMehr();
  seitenAnsichtAnzeigen();
});

document
  .getElementById("archiv-neu-knopf")
  .addEventListener("click", () => archivLaden(true));

seitenleisteBauen();

// ===== 13. STATISTIK-SEITE =====

// Knopf "📊 Statistik" in der Kopfzeile. Die Seite erscheint statt Player
// und Videoliste. Alle Zahlen kommen aus statVerlauf und statStartseite
// (Abschnitt 5d). Diagramme sind einfache HTML-Balken, keine Bibliothek.

const STAT_ZEITRAEUME = [
  { schluessel: "7", text: "7 Tage", tage: 7 },
  { schluessel: "30", text: "30 Tage", tage: 30 },
  { schluessel: "365", text: "Jahr", tage: 365 },
  { schluessel: "alles", text: "Alles", tage: null },
];

// Farben der Themen (Reihenfolge wie in THEMEN, "Sonstiges" immer grau)
const STAT_THEMEN_FARBEN = [
  "#338ced",
  "#e76624",
  "#00a888",
  "#d28e05",
  "#e24d8b",
  "#0aac23",
  "#9887ef",
  "#eb6263",
];

// Wie ein Video von der Startseite verschwunden ist
const STAT_ERGEBNISSE = [
  { schluessel: "gesehen", text: "Geschaut", farbe: "#0aac23" },
  { schluessel: "merkliste", text: "In 📌 gelegt", farbe: "#338ced" },
  { schluessel: "watchLater", text: "In 🕒 gelegt", farbe: "#9887ef" },
  { schluessel: "abgehakt", text: "Ohne Schauen abgehakt", farbe: "#d28e05" },
  { schluessel: "verpasst", text: "Verpasst (7 Tage um)", farbe: "#dc3c3d" },
  { schluessel: null, text: "Noch auf 🏠", farbe: "#5c5c70" },
];

const STAT_ARTEN = {
  ende: "Bis zum Schluss",
  knopf: "✓ Fertig gesehen",
  markiert: "✓ auf der Karte (ohne Abspielen)",
  extern: "Extern auf YouTube",
  abgebrochen: "Abgebrochen",
};

const STAT_QUELLEN = {
  home: "🏠 Neue Videos",
  themen: "🗂️ Nach Themen",
  merkliste: "📌 Merkliste",
  watchLater: "🕒 Watch Later",
  archiv: "📼 Archiv",
};

const WOCHENTAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const MONATE = [
  "Jan",
  "Feb",
  "Mär",
  "Apr",
  "Mai",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Okt",
  "Nov",
  "Dez",
];

let statistikOffen = false;
let statZeitraum = localStorage.getItem("statZeitraum") || "30";

// --- Kleine Helfer ---

function statThemaFarbe(thema) {
  const reihenfolge = Object.keys(THEMEN);
  const nr = reihenfolge.indexOf(thema);
  if (nr === -1 || nr >= STAT_THEMEN_FARBEN.length) {
    return "#8a8a8a"; // Sonstiges
  }
  return STAT_THEMEN_FARBEN[nr];
}

function statThemenListe() {
  return Object.keys(THEMEN).concat(["Sonstiges"]);
}

function statSumme(liste, feld) {
  let summe = 0;
  for (const eintrag of liste) {
    summe =
      summe + (typeof feld === "function" ? feld(eintrag) : eintrag[feld] || 0);
  }
  return summe;
}

// Sekunden als Text: "42 Sek.", "17 Min.", "3 Std. 5 Min."
function statDauer(sekunden) {
  if (sekunden < 60) {
    return Math.round(sekunden) + " Sek.";
  }
  return gesamtdauerAlsText(sekunden);
}

// Zeitspanne in ms als Text: "5 Std.", "2,5 Tage"
function statSpanne(ms) {
  const stunden = ms / (60 * 60 * 1000);
  if (stunden < 1) {
    return Math.round(stunden * 60) + " Min.";
  }
  if (stunden < 48) {
    return Math.round(stunden) + " Std.";
  }
  return (stunden / 24).toFixed(1).replace(".", ",") + " Tage";
}

function statTage(anzahl) {
  return anzahl === 1 ? "1 Tag" : anzahl + " Tage";
}

function statProzent(teil, ganzes) {
  if (!ganzes) {
    return "–";
  }
  return Math.round((teil / ganzes) * 100) + " %";
}

function statDatum(ms) {
  const d = new Date(ms);
  return d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear();
}

function statUhrzeit(ms) {
  const d = new Date(ms);
  return (
    WOCHENTAGE[(d.getDay() + 6) % 7] +
    " " +
    d.getDate() +
    "." +
    (d.getMonth() + 1) +
    ". " +
    String(d.getHours()).padStart(2, "0") +
    ":" +
    String(d.getMinutes()).padStart(2, "0")
  );
}

// Beginn des Tages (0:00 Uhr) als ms
function statTagesbeginn(ms) {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function statTagSchluessel(ms) {
  const d = new Date(ms);
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}

// Wochentag 0 = Montag … 6 = Sonntag
function statWochentag(ms) {
  return (new Date(ms).getDay() + 6) % 7;
}

// Eine "schöne" Obergrenze für die Achse (z. B. 37 -> 40)
function statSchoeneGrenze(wert) {
  if (wert <= 0) {
    return 1;
  }
  const stufe = Math.pow(10, Math.floor(Math.log10(wert)));
  for (const faktor of [1, 2, 2.5, 5, 10]) {
    if (faktor * stufe >= wert) {
      return faktor * stufe;
    }
  }
  return 10 * stufe;
}

function statElement(tag, klasse, text) {
  const element = document.createElement(tag);
  if (klasse) {
    element.className = klasse;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function statLeer(text) {
  return statElement(
    "p",
    "stat-leer",
    text || "Noch keine Daten in diesem Zeitraum.",
  );
}

// --- Bausteine für Diagramme ---

// Ein Kasten mit Überschrift und kleiner Erklärung
function statKarte(titel, erklaerung, breit) {
  const karte = statElement("div", "stat-karte" + (breit ? " stat-breit" : ""));
  karte.append(statElement("h4", "stat-karten-titel", titel));
  if (erklaerung) {
    karte.append(statElement("p", "stat-erklaerung", erklaerung));
  }
  return karte;
}

// Kachel mit einer großen Zahl
function statKachel(wert, text, unten) {
  const kachel = statElement("div", "stat-kachel");
  kachel.append(statElement("div", "stat-kachel-wert", wert));
  kachel.append(statElement("div", "stat-kachel-text", text));
  if (unten) {
    kachel.append(statElement("div", "stat-kachel-unten", unten));
  }
  return kachel;
}

function statKachelReihe(kacheln) {
  const reihe = statElement("div", "stat-kacheln");
  reihe.append(...kacheln);
  return reihe;
}

// Legende: [{text, farbe}]
function statLegende(eintraege) {
  const legende = statElement("div", "stat-legende");
  for (const eintrag of eintraege) {
    const punkt = statElement("span", "stat-legende-eintrag");
    const farbe = statElement("span", "stat-farbpunkt");
    farbe.style.background = eintrag.farbe;
    punkt.append(farbe, document.createTextNode(eintrag.text));
    legende.append(punkt);
  }
  return legende;
}

// Senkrechte Säulen, auf Wunsch gestapelt.
// spalten: [{beschriftung, teile: [{wert, farbe, name}], tipp}]
// alsText: macht aus einem Wert den Text für die Achse
// einheit: in welcher Einheit die Achse "schön" sein soll (z. B. 60 = Minuten)
function statSaeulen(spalten, alsText, einheit = 1) {
  const gesamt = spalten.map((s) => statSumme(s.teile, "wert"));
  const hoechster = Math.max(0, ...gesamt);
  if (hoechster <= 0) {
    return statLeer();
  }
  const grenze = statSchoeneGrenze(hoechster / einheit) * einheit;

  const diagramm = statElement("div", "stat-saeulen");
  const flaeche = statElement("div", "stat-saeulen-flaeche");

  // Hilfslinien bei 0, 50 und 100 %
  for (const anteil of [0, 0.5, 1]) {
    const linie = statElement("div", "stat-hilfslinie");
    linie.style.bottom = anteil * 100 + "%";
    linie.append(
      statElement("span", "stat-achsen-text", alsText(grenze * anteil)),
    );
    flaeche.append(linie);
  }

  const reihe = statElement("div", "stat-saeulen-reihe");
  spalten.forEach((spalte, nr) => {
    const platz = statElement("div", "stat-spalte");
    platz.dataset.tipp =
      spalte.tipp || spalte.beschriftung + ": " + alsText(gesamt[nr]);
    const stapel = statElement("div", "stat-stapel");
    stapel.style.height = (gesamt[nr] / grenze) * 100 + "%";
    for (const teil of spalte.teile) {
      if (teil.wert <= 0) {
        continue;
      }
      const stueck = statElement("div", "stat-stueck");
      stueck.style.flexGrow = teil.wert;
      stueck.style.background = teil.farbe;
      stapel.append(stueck);
    }
    platz.append(stapel);
    reihe.append(platz);
  });
  flaeche.append(reihe);
  diagramm.append(flaeche);

  // Beschriftung unten: höchstens ca. 10 Stück, damit nichts überlappt
  const unten = statElement("div", "stat-saeulen-unten");
  const platzFuer = window.innerWidth <= 600 ? 6 : 10;
  const jede = Math.ceil(spalten.length / platzFuer);
  spalten.forEach((spalte, nr) => {
    const text = nr % jede === 0 ? spalte.beschriftung : "";
    unten.append(statElement("span", "stat-spalten-text", text));
  });
  diagramm.append(unten);
  return diagramm;
}

// Waagerechte Balken: [{name, wert, farbe, text, tipp}]
function statBalken(zeilen, alsText) {
  const hoechster = Math.max(0, ...zeilen.map((z) => z.wert));
  if (zeilen.length === 0 || hoechster <= 0) {
    return statLeer();
  }
  const liste = statElement("div", "stat-balken");
  for (const zeile of zeilen) {
    const reihe = statElement("div", "stat-balken-zeile");
    reihe.dataset.tipp = zeile.tipp || zeile.name + ": " + alsText(zeile.wert);
    reihe.dataset.wert = zeile.wert; // zum Sortieren
    // "leer" = keine Daten (nicht in der Wertung). Ohne Angabe: 0 = leer
    reihe.dataset.leer =
      zeile.leer === undefined ? zeile.wert === 0 : zeile.leer;
    // Ausdrücklich leer (z. B. Kanal ohne Daten): zugeklappt ausgeblendet
    reihe.dataset.ausblenden = zeile.leer === true;
    reihe.append(statElement("span", "stat-balken-name", zeile.name));
    const spur = statElement("span", "stat-balken-spur");
    const balken = statElement("span", "stat-balken-fuellung");
    balken.style.width = Math.max((zeile.wert / hoechster) * 100, 0.5) + "%";
    balken.style.background = zeile.farbe || "#338ced";
    spur.append(balken);
    reihe.append(spur);
    reihe.append(
      statElement(
        "span",
        "stat-balken-wert",
        zeile.text || alsText(zeile.wert),
      ),
    );
    liste.append(reihe);
  }
  return liste;
}

// Ein Balken über die volle Breite, aufgeteilt in Anteile: [{name, wert, farbe}]
function statAnteilsBalken(teile) {
  const gesamt = statSumme(teile, "wert");
  const balken = statElement("div", "stat-anteile");
  if (gesamt <= 0) {
    balken.classList.add("stat-anteile-leer");
    return balken;
  }
  for (const teil of teile) {
    if (teil.wert <= 0) {
      continue;
    }
    const stueck = statElement("div", "stat-anteil");
    stueck.style.flexGrow = teil.wert;
    stueck.style.background = teil.farbe;
    // Dunkle Schrift auf hellen Farben, helle nur auf dem dunklen Grau
    stueck.style.color = teil.farbe === "#5c5c70" ? "#ffffff" : "#111111";
    stueck.dataset.tipp =
      teil.name +
      ": " +
      teil.wert +
      " (" +
      statProzent(teil.wert, gesamt) +
      ")";
    if (teil.wert / gesamt >= 0.08) {
      stueck.textContent = statProzent(teil.wert, gesamt);
    }
    balken.append(stueck);
  }
  return balken;
}

// Mehrere Anteils-Balken untereinander, mit Namen davor: [{name, teile, rechts}]
function statAnteilsZeilen(zeilen) {
  const liste = statElement("div", "stat-balken");
  for (const zeile of zeilen) {
    const reihe = statElement("div", "stat-balken-zeile");
    // Sortiert wird nach der Summe der Teile (z. B. Anzahl Videos)
    reihe.dataset.wert = statSumme(zeile.teile, "wert");
    reihe.dataset.leer =
      zeile.leer === undefined ? reihe.dataset.wert === "0" : zeile.leer;
    reihe.dataset.ausblenden = zeile.leer === true;
    reihe.append(statElement("span", "stat-balken-name", zeile.name));
    const spur = statElement("span", "stat-balken-spur");
    spur.append(statAnteilsBalken(zeile.teile));
    reihe.append(spur);
    reihe.append(statElement("span", "stat-balken-wert", zeile.rechts || ""));
    liste.append(reihe);
  }
  return liste;
}

// Tabelle: kopf = ["Kanal", …], zeilen = [[…], …]
function statTabelle(kopf, zeilen) {
  if (zeilen.length === 0) {
    return statLeer();
  }
  const huelle = statElement("div", "stat-tabelle-huelle");
  const tabelle = statElement("table", "stat-tabelle");
  const kopfZeile = statElement("tr");
  for (const text of kopf) {
    kopfZeile.append(statElement("th", "", text));
  }
  tabelle.append(kopfZeile);
  for (const zeile of zeilen) {
    const tr = statElement("tr");
    for (const zelle of zeile) {
      // Zelle: Text oder { text, wert } (wert = zum Sortieren, z. B. Datum)
      // oder { element, wert } (z. B. Knöpfe)
      if (zelle !== null && zelle.element) {
        const td = statElement("td", "");
        td.append(zelle.element);
        if (zelle.wert !== undefined) {
          td.dataset.wert = zelle.wert;
        }
        tr.append(td);
        continue;
      }
      const istObjekt = zelle !== null && typeof zelle === "object";
      const td = statElement("td", "", String(istObjekt ? zelle.text : zelle));
      const wert = istObjekt ? zelle.wert : statTextAlsZahl(String(zelle));
      if (wert !== null) {
        td.dataset.wert = wert;
      }
      tr.append(td);
    }
    tabelle.append(tr);
  }
  huelle.append(tabelle);
  return huelle;
}

// Raster Wochentag × Uhrzeit, Farbe = wie viel geschaut wurde
function statRaster(werte, alsText) {
  const hoechster = Math.max(0, ...werte.flat());
  if (hoechster <= 0) {
    return statLeer();
  }
  const raster = statElement("div", "stat-raster");
  raster.append(statElement("span", ""));
  for (let stunde = 0; stunde < 24; stunde++) {
    raster.append(
      statElement(
        "span",
        "stat-raster-kopf",
        stunde % 3 === 0 ? String(stunde) : "",
      ),
    );
  }
  for (let tag = 0; tag < 7; tag++) {
    raster.append(statElement("span", "stat-raster-tag", WOCHENTAGE[tag]));
    for (let stunde = 0; stunde < 24; stunde++) {
      const wert = werte[tag][stunde];
      const zelle = statElement("span", "stat-raster-zelle");
      if (wert > 0) {
        zelle.style.background =
          "rgba(51, 140, 237, " + (0.15 + 0.85 * (wert / hoechster)) + ")";
      }
      zelle.dataset.tipp =
        WOCHENTAGE[tag] +
        " " +
        stunde +
        "–" +
        (stunde + 1) +
        " Uhr: " +
        alsText(wert);
      raster.append(zelle);
    }
  }
  return raster;
}

// Fortschritts-Balken (z. B. Archiv): wert von gesamt
function statFortschritt(name, wert, gesamt, farbe) {
  return statBalken(
    [
      {
        name: name,
        wert: gesamt ? wert / gesamt : 0.0001,
        farbe: farbe,
        text: wert + " / " + gesamt,
        tipp:
          name +
          ": " +
          wert +
          " von " +
          gesamt +
          " gesehen (" +
          statProzent(wert, gesamt) +
          ")",
      },
    ],
    () => "",
  );
}

// --- Sortieren und Aufklappen (für alle Balken-Karten und Tabellen) ---

// Wie viele Zeilen zugeklappt zu sehen sind
const STAT_ZUGEKLAPPT = { balken: 15, tabelle: 20 };

// Macht aus einem Tabellen-Text eine Zahl zum Sortieren, oder null (= Text).
// Versteht "3 Std. 5 Min.", "2,5 Tage", "57 %", "1,52x", "12"
function statTextAlsZahl(text) {
  const t = text.trim();
  if (/^-?\d+([,.]\d+)?( %|x)?$/.test(t)) {
    return Number(t.replace(",", ".").replace(/ %|x/, ""));
  }
  const einheiten = { Tage: 86400, Tag: 86400, Std: 3600, Min: 60, Sek: 1 };
  const teile = [...t.matchAll(/(\d+(?:,\d+)?) (Tage|Tag|Std|Min|Sek)\b/g)];
  if (teile.length && teile.map((m) => m[0]).join(" ").length >= t.length - 4) {
    return statSumme(
      teile,
      (m) => Number(m[1].replace(",", ".")) * einheiten[m[2]],
    );
  }
  return null;
}

// Markiert eine Liste als Zeitreihe: nicht sortieren, zugeklappt die letzten
function statZeitreihe(liste) {
  liste.dataset.zeitreihe = "1";
  return liste;
}

// Was pro Karte eingestellt ist (bleibt gespeichert): { sort, offen, spalte, ab }
function statAnsichtLaden() {
  return JSON.parse(localStorage.getItem("statAnsicht") || "{}");
}

function statAnsichtSpeichern(schluessel, aenderung) {
  const alle = statAnsichtLaden();
  alle[schluessel] = Object.assign(alle[schluessel] || {}, aenderung);
  localStorage.setItem("statAnsicht", JSON.stringify(alle));
}

// Zeigt nur die ersten (bei Zeitreihen: die letzten) Zeilen, außer aufgeklappt
function statZeilenZeigen(zeilen, grenze, offen, vonHinten) {
  zeilen.forEach((zeile, nr) => {
    const platz = vonHinten ? zeilen.length - 1 - nr : nr;
    zeile.classList.toggle("stat-versteckt", !offen && platz >= grenze);
  });
}

// Knopf "▾ Alle 43 anzeigen" / "▴ Weniger anzeigen".
// knopf.anzahlSetzen(n) passt ihn an, wenn sich die Zeilen ändern.
function statAufklappKnopf(grenze, offen, umschalten) {
  const knopf = statElement("button", "stat-aufklappen");
  knopf.type = "button";
  let anzahl = 0;
  let zugeklappt = 0;
  const beschriften = () => {
    knopf.textContent = offen
      ? "▴ Weniger anzeigen"
      : "▾ Alle " + anzahl + " anzeigen";
    knopf.hidden = anzahl <= zugeklappt;
  };
  // n = alle Zeilen, zu = wie viele zugeklappt zu sehen sind
  knopf.anzahlSetzen = (n, zu) => {
    anzahl = n;
    zugeklappt = zu === undefined ? Math.min(n, grenze) : zu;
    beschriften();
  };
  knopf.addEventListener("click", () => {
    offen = !offen;
    beschriften();
    umschalten(offen);
  });
  return knopf;
}

// Standard → hoch–niedrig → niedrig–hoch → nur leere Werte / 0
const STAT_SORTIERUNGEN = [
  "⇅ Standard",
  "↓ Hoch–niedrig",
  "↑ Niedrig–hoch",
  "∅ Leer / 0",
];

// Balken-Liste einer Karte: Sortier-Knopf oben rechts, Aufklappen unten.
// Zeilen mit data-leer="true" (keine Daten) zählen beim Sortieren nicht mit
// und stehen nur unter "∅ Leer / 0". Wo 0 ein echter Wert ist (z. B. „0 %
// nie fertig“), ist die Zeile nicht leer und wird mit sortiert.
function statBalkenSteuern(karte, liste, schluessel) {
  const zeilen = [...liste.children];
  const ansicht = statAnsichtLaden()[schluessel] || {};
  let sort = ansicht.sort || 0;
  let offen = ansicht.offen === true;
  const zeitreihe = liste.dataset.zeitreihe === "1";
  const grenze = STAT_ZUGEKLAPPT.balken;
  const istLeer = (zeile) => zeile.dataset.leer === "true";
  const hinweis = statLeer("Keine leeren Werte und keine 0.");
  hinweis.classList.add("stat-versteckt");
  liste.after(hinweis);

  const aufklappen = statAufklappKnopf(grenze, offen, (auf) => {
    offen = auf;
    statAnsichtSpeichern(schluessel, { offen: offen });
    anordnen();
  });
  hinweis.after(aufklappen);

  const anordnen = () => {
    let sichtbar;
    if (sort === 0) {
      // Zugeklappt nur Zeilen mit Daten, aufgeklappt alle
      sichtbar = offen
        ? zeilen.slice()
        : zeilen.filter((z) => z.dataset.ausblenden !== "true");
    } else if (sort === 3) {
      sichtbar = zeilen.filter(istLeer);
    } else {
      const richtung = sort === 1 ? -1 : 1;
      sichtbar = zeilen
        .filter((z) => !istLeer(z))
        .sort(
          (a, b) =>
            richtung * (Number(a.dataset.wert) - Number(b.dataset.wert)),
        );
    }
    const rest = zeilen.filter((z) => !sichtbar.includes(z));
    liste.append(...sichtbar, ...rest);
    for (const zeile of rest) {
      zeile.classList.add("stat-versteckt");
    }
    statZeilenZeigen(sichtbar, grenze, offen, zeitreihe && sort === 0);
    hinweis.classList.toggle(
      "stat-versteckt",
      !(sort === 3 && sichtbar.length === 0),
    );
    aufklappen.anzahlSetzen(
      sort === 0 ? zeilen.length : sichtbar.length,
      Math.min(
        grenze,
        sort === 0
          ? zeilen.filter((z) => z.dataset.ausblenden !== "true").length
          : sichtbar.length,
      ),
    );
  };

  if (!zeitreihe) {
    const knopf = statElement(
      "button",
      "stat-sortieren",
      STAT_SORTIERUNGEN[sort],
    );
    knopf.type = "button";
    knopf.title = "Sortieren";
    knopf.addEventListener("click", () => {
      sort = (sort + 1) % STAT_SORTIERUNGEN.length;
      knopf.textContent = STAT_SORTIERUNGEN[sort];
      statAnsichtSpeichern(schluessel, { sort: sort });
      anordnen();
    });
    karte.classList.add("stat-mit-knopf");
    karte.append(knopf);
  }
  anordnen();
}

// Tabelle: Klick auf eine Spalte sortiert, nochmal = andersrum
function statTabelleSteuern(huelle, schluessel) {
  const tabelle = huelle.querySelector("table");
  const koepfe = [...tabelle.rows[0].cells];
  const zeilen = [...tabelle.rows].slice(1);
  const ansicht = statAnsichtLaden()[schluessel] || {};
  let spalte = ansicht.spalte === undefined ? null : ansicht.spalte;
  let ab = ansicht.ab === true; // true = absteigend
  let offen = ansicht.offen === true;
  const grenze = STAT_ZUGEKLAPPT.tabelle;

  // richtung: 1 = aufsteigend, -1 = absteigend. "–" (kein Wert) immer unten
  const vergleichen = (a, b, richtung) => {
    const za = a.cells[spalte];
    const zb = b.cells[spalte];
    const wa =
      za && za.dataset.wert !== undefined ? Number(za.dataset.wert) : null;
    const wb =
      zb && zb.dataset.wert !== undefined ? Number(zb.dataset.wert) : null;
    if (wa !== null && wb !== null) {
      return richtung * (wa - wb);
    }
    if (wa !== null || wb !== null) {
      return wa !== null ? -1 : 1; // Zahlen vor "–"
    }
    return (
      richtung *
      (za ? za.textContent : "").localeCompare(zb ? zb.textContent : "", "de")
    );
  };
  const anordnen = () => {
    const geordnet = zeilen.slice();
    if (spalte !== null && spalte < koepfe.length) {
      geordnet.sort((a, b) => vergleichen(a, b, ab ? -1 : 1));
    }
    tabelle.append(...geordnet);
    koepfe.forEach((kopf, nr) => {
      kopf.dataset.pfeil = nr === spalte ? (ab ? " ▼" : " ▲") : "";
    });
    statZeilenZeigen(geordnet, grenze, offen, false);
  };
  koepfe.forEach((kopf, nr) => {
    kopf.classList.add("stat-sortierbar");
    kopf.title = "Sortieren";
    kopf.addEventListener("click", () => {
      if (spalte === nr) {
        ab = !ab;
      } else {
        spalte = nr;
        // Zahlen zuerst groß nach klein, Text A–Z
        ab = zeilen.some((z) => z.cells[nr] && z.cells[nr].dataset.wert);
      }
      statAnsichtSpeichern(schluessel, { spalte: spalte, ab: ab });
      anordnen();
    });
  });
  const aufklappen = statAufklappKnopf(grenze, offen, (auf) => {
    offen = auf;
    statAnsichtSpeichern(schluessel, { offen: offen });
    anordnen();
  });
  aufklappen.anzahlSetzen(zeilen.length);
  huelle.after(aufklappen);
  anordnen();
}

// Läuft nach dem Aufbau der Seite: alle Karten bekommen ihre Knöpfe
function statKartenSteuern(inhalt) {
  for (const karte of inhalt.querySelectorAll(".stat-karte")) {
    const titel = karte.querySelector(".stat-karten-titel");
    const name = titel ? titel.textContent : "";
    // Nur Listen mit mehreren Zeilen (nicht z. B. die Archiv-Fortschritte)
    const listen = [...karte.querySelectorAll(":scope > .stat-balken")].filter(
      (liste) => liste.children.length > 1,
    );
    listen.forEach((liste, nr) => {
      statBalkenSteuern(karte, liste, name + "|balken" + nr);
    });
    karte.querySelectorAll(".stat-tabelle-huelle").forEach((huelle, nr) => {
      statTabelleSteuern(huelle, name + "|tabelle" + nr);
    });
  }
}

// --- Zeitraum und Zeit-Eimer (Tage, Wochen oder Monate) ---

function statZeitraumGrenzen(verlaufAlle, startseiteAlle) {
  const jetzt = Date.now();
  const zeitraum = STAT_ZEITRAEUME.find((z) => z.schluessel === statZeitraum);
  let von;
  if (zeitraum && zeitraum.tage) {
    von = statTagesbeginn(jetzt) - (zeitraum.tage - 1) * TAG_MS;
  } else {
    // "Alles": ab dem ersten Eintrag
    const anfaenge = verlaufAlle
      .map((e) => e.start)
      .concat(startseiteAlle.map((e) => e.erstmals));
    von = statTagesbeginn(anfaenge.length ? Math.min(...anfaenge) : jetzt);
  }
  const tage = Math.round((statTagesbeginn(jetzt) - von) / TAG_MS) + 1;
  // Für Durchschnitte: erst ab dem ersten Eintrag zählen. Sonst wird z. B.
  // "Ø pro Tag" bei 30 Tagen kleingerechnet, wenn es erst 5 Tage Daten gibt.
  const anfaenge = verlaufAlle
    .map((e) => e.start)
    .concat(startseiteAlle.map((e) => e.erstmals));
  const ersterTag = statTagesbeginn(
    anfaenge.length ? Math.min(...anfaenge) : jetzt,
  );
  const schnittVon = Math.max(von, ersterTag);
  const schnittTage =
    Math.round((statTagesbeginn(jetzt) - schnittVon) / TAG_MS) + 1;
  return {
    von: von,
    bis: jetzt,
    tage: tage,
    schnittVon: schnittVon,
    schnittTage: schnittTage,
    ersterTag: ersterTag,
  };
}

// Teilt den Zeitraum in Eimer: bis 45 Tage pro Tag, bis 400 pro Woche, sonst pro Monat
function statEimerBauen(grenzen) {
  const eimer = [];
  if (grenzen.tage <= 45) {
    for (let t = grenzen.von; t <= grenzen.bis; t = t + TAG_MS) {
      const anfang = statTagesbeginn(t + TAG_MS / 2); // Zeitumstellung abfangen
      const d = new Date(anfang);
      eimer.push({
        von: anfang,
        bis: statTagesbeginn(anfang + TAG_MS * 1.5),
        text: d.getDate() + "." + (d.getMonth() + 1) + ".",
        lang: WOCHENTAGE[statWochentag(anfang)] + " " + statDatum(anfang),
      });
    }
  } else if (grenzen.tage <= 400) {
    // Wochen ab Montag
    let anfang = statTagesbeginn(
      grenzen.von - statWochentag(grenzen.von) * TAG_MS,
    );
    while (anfang <= grenzen.bis) {
      const ende = statTagesbeginn(anfang + 7.5 * TAG_MS);
      const d = new Date(anfang);
      eimer.push({
        von: anfang,
        bis: ende,
        text: d.getDate() + "." + (d.getMonth() + 1) + ".",
        lang: "Woche ab " + statDatum(anfang),
      });
      anfang = ende;
    }
  } else {
    const d = new Date(grenzen.von);
    d.setDate(1);
    while (d.getTime() <= grenzen.bis) {
      const anfang = d.getTime();
      d.setMonth(d.getMonth() + 1);
      eimer.push({
        von: anfang,
        bis: d.getTime(),
        text:
          MONATE[new Date(anfang).getMonth()] +
          " " +
          String(new Date(anfang).getFullYear()).slice(2),
        lang:
          MONATE[new Date(anfang).getMonth()] +
          " " +
          new Date(anfang).getFullYear(),
      });
    }
  }
  return eimer;
}

function statEimerVon(eimer, ms) {
  return eimer.findIndex((e) => ms >= e.von && ms < e.bis);
}

// Tage mit Watchtime in Folge: aktuelle und längste Serie
function statSerien(verlaufAlle) {
  const tage = new Set(
    verlaufAlle
      .filter((e) => e.gespielt > 0 || e.fertig)
      .map((e) => statTagSchluessel(e.start)),
  );
  let aktuell = 0;
  let tag = Date.now();
  if (!tage.has(statTagSchluessel(tag))) {
    tag = tag - TAG_MS; // heute noch nichts: ab gestern zählen
  }
  while (tage.has(statTagSchluessel(tag))) {
    aktuell = aktuell + 1;
    tag = tag - TAG_MS;
  }

  const sortiert = verlaufAlle
    .map((e) => statTagesbeginn(e.start))
    .sort((a, b) => a - b);
  let laengste = 0;
  let lauf = 0;
  let vorher = null;
  for (const t of sortiert) {
    if (vorher !== null && t === vorher) {
      continue;
    }
    if (vorher !== null && Math.round((t - vorher) / TAG_MS) === 1) {
      lauf = lauf + 1;
    } else {
      lauf = 1;
    }
    laengste = Math.max(laengste, lauf);
    vorher = t;
  }
  return { aktuell: aktuell, laengste: laengste };
}

// --- Die Seite ---

function statZeitraumKnoepfeBauen() {
  const bereich = document.getElementById("stat-zeitraum");
  bereich.innerHTML = "";
  for (const zeitraum of STAT_ZEITRAEUME) {
    const knopf = statElement("button", "archiv-knopf", zeitraum.text);
    knopf.classList.toggle("aktiv", zeitraum.schluessel === statZeitraum);
    knopf.addEventListener("click", () => {
      statZeitraum = zeitraum.schluessel;
      localStorage.setItem("statZeitraum", statZeitraum);
      statistikAnzeigen();
    });
    bereich.append(knopf);
  }
}

function statAbschnitt(titel) {
  const abschnitt = statElement("section", "stat-abschnitt");
  abschnitt.append(statElement("h3", "stat-abschnitt-titel", titel));
  const raster = statElement("div", "stat-raster-karten");
  abschnitt.append(raster);
  return { abschnitt: abschnitt, raster: raster };
}

// Filter "Alle Geräte / PC / Laptop / Handy" (welches Gerät dieses hier ist,
// stellt man im ⚙-Menü oben ein)
let statGeraetFilter = localStorage.getItem("statGeraetFilter") || "alle";

function statGeraetFilterBauen(verlaufAlle) {
  const reihe = statElement("div", "stat-geraet");
  reihe.append(statElement("span", "stat-geraet-text", "Geräte:"));
  const auswahl = ["alle", "standpc", "laptop", "handy"];
  // Alte Einträge ohne festes Gerät ("PC oder Laptop") nur, wenn es welche gibt
  if (verlaufAlle.some((e) => e.geraet === "pc")) {
    auswahl.push("pc");
  } else if (statGeraetFilter === "pc") {
    statGeraetFilter = "alle"; // alles zugeordnet
    localStorage.setItem("statGeraetFilter", "alle");
  }
  for (const g of auswahl) {
    const text = g === "alle" ? "Alle Geräte" : STAT_GERAETE[g].text;
    const knopf = statElement("button", "archiv-knopf", text);
    knopf.classList.toggle("aktiv", statGeraetFilter === g);
    knopf.addEventListener("click", () => {
      statGeraetFilter = g;
      localStorage.setItem("statGeraetFilter", g);
      statistikAnzeigen();
    });
    reihe.append(knopf);
  }
  return reihe;
}

function statistikAnzeigen() {
  statZeitraumKnoepfeBauen();
  const inhalt = document.getElementById("statistik-inhalt");
  inhalt.innerHTML = "";

  // Echte Daten oder Beispieldaten (🧪)
  const verlaufGesamt = statBeispiel
    ? statBeispiel.verlauf.map((e) => Object.assign({}, e))
    : statVerlaufLaden();
  // Das Video, das gerade läuft, schon mitzählen (Spulen, Watchtime …)
  if (!statBeispiel && statSitzung && statSitzung.gespielt > 0) {
    verlaufGesamt.push(Object.assign({}, statSitzung));
  }
  // Thema immer nach der aktuellen THEMEN-Liste (falls ein Kanal umzieht)
  for (const e of verlaufGesamt) {
    e.thema = statThema(e.handle);
  }
  inhalt.append(
    statGeraetHinweisBauen(),
    statBeispielLeisteBauen(),
    statGeraetFilterBauen(verlaufGesamt),
  );
  // Gerätefilter (gilt für alles, was geschaut wurde; "Startseite geschaut/
  // verpasst" gilt für alle Geräte zusammen)
  const verlaufAlle =
    statGeraetFilter === "alle"
      ? verlaufGesamt
      : verlaufGesamt.filter((e) => e.geraet === statGeraetFilter);
  const startseiteDaten = statBeispiel
    ? statBeispiel.startseite
    : statStartseiteLaden();
  const startseiteAlle = Object.keys(startseiteDaten).map((id) =>
    Object.assign({ id: id }, startseiteDaten[id], {
      thema: statThema(startseiteDaten[id].handle),
    }),
  );

  if (verlaufAlle.length === 0 && startseiteAlle.length === 0) {
    inhalt.append(
      statLeer(
        "Noch keine Daten. Ab jetzt schreibt Fokus-Tube mit, was du schaust und was auf 🏠 auftaucht. Schau einfach ein Video, dann füllt sich die Seite.",
      ),
    );
  }

  const grenzen = statZeitraumGrenzen(verlaufAlle, startseiteAlle);
  const eimer = statEimerBauen(grenzen);
  const eimerText =
    grenzen.tage <= 45 ? "Tag" : grenzen.tage <= 400 ? "Woche" : "Monat";

  // Alles im gewählten Zeitraum
  const verlauf = verlaufAlle.filter((e) => e.start >= grenzen.von);
  const geschaut = verlauf.filter((e) => e.fertig && e.art !== "markiert");
  const startseite = startseiteAlle.filter(
    (e) => e.erstmals >= grenzen.von || (e.endeAm || Date.now()) >= grenzen.von,
  );

  inhalt.append(
    statGesamtAbschnitt(verlaufAlle, startseiteAlle),
    statUeberblick(verlaufAlle, verlauf, geschaut, startseite, grenzen),
    statZeitAbschnitt(verlauf, geschaut, startseite, eimer, eimerText, grenzen),
    statKanaeleAbschnitt(verlauf, geschaut, startseite, grenzen),
    statThemenAbschnitt(verlauf, geschaut, startseite, eimer, eimerText),
    statStreamingAbschnitt(verlauf, grenzen, eimer, eimerText),
    statStartseiteAbschnitt(startseite),
    statVerhaltenAbschnitt(verlauf, geschaut),
    statListenAbschnitt(geschaut, statBeispiel ? statBeispiel.listen : null),
    statRekordeAbschnitt(verlauf, geschaut, verlaufAlle),
    statVerlaufAbschnitt(verlauf),
    statDatenAbschnitt(verlaufGesamt, startseiteAlle),
  );
  statKartenSteuern(inhalt);
  inhalt.prepend(statSprungleisteBauen(inhalt));
  statSprungleisteAktualisieren();
}

// --- Schnellzugriff: Leiste oben, die beim Scrollen mitwandert ---

// Kurze Namen für die Knöpfe (sonst der Abschnittstitel)
const STAT_SPRUNG_NAMEN = {
  "Wann du schaust": "Wann",
  "Startseite: geschaut oder verpasst?": "Startseite",
  "Wie du schaust": "Wie",
  "Listen und Archiv": "Listen",
  "Rekorde im Zeitraum": "Rekorde",
  "Über die Daten": "Daten",
};

function statSprungleisteBauen(inhalt) {
  const leiste = statElement("nav", "stat-sprungleiste");
  for (const abschnitt of inhalt.querySelectorAll(".stat-abschnitt")) {
    const titel = abschnitt.querySelector(".stat-abschnitt-titel").textContent;
    const knopf = statElement(
      "button",
      "ansicht-knopf",
      STAT_SPRUNG_NAMEN[titel] || titel,
    );
    knopf.type = "button";
    knopf.addEventListener("click", () => {
      abschnitt.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    knopf.sprungZiel = abschnitt;
    leiste.append(knopf);
  }
  return leiste;
}

// Hebt den Abschnitt hervor, in dem man gerade ist
function statSprungleisteAktualisieren() {
  if (!statistikOffen) {
    return;
  }
  const leiste = document.querySelector(".stat-sprungleiste");
  if (!leiste) {
    return;
  }
  const grenze = leiste.getBoundingClientRect().bottom + 40;
  let aktiv = null;
  for (const knopf of leiste.children) {
    if (knopf.sprungZiel.getBoundingClientRect().top <= grenze) {
      aktiv = knopf;
    }
  }
  // Ganz unten angekommen: letzten Abschnitt hervorheben
  const unten =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;
  if (unten) {
    aktiv = leiste.lastElementChild;
  }
  aktiv = aktiv || leiste.firstElementChild;
  for (const knopf of leiste.children) {
    knopf.classList.toggle("aktiv", knopf === aktiv);
  }
  // Am Handy: aktiven Knopf in der Leiste sichtbar halten
  if (aktiv && leiste.scrollWidth > leiste.clientWidth) {
    const mitte =
      aktiv.offsetLeft - leiste.clientWidth / 2 + aktiv.offsetWidth / 2;
    if (Math.abs(leiste.scrollLeft - mitte) > aktiv.offsetWidth) {
      leiste.scrollLeft = mitte;
    }
  }
}

window.addEventListener("scroll", statSprungleisteAktualisieren, {
  passive: true,
});

// 1. Überblick: große Zahlen
function statUeberblick(verlaufAlle, verlauf, geschaut, startseite, grenzen) {
  const { abschnitt } = statAbschnitt("Überblick");
  const watchtime = statSumme(verlauf, "gespielt");
  const imPlayer = verlauf.filter((e) => e.art !== "extern" && e.gespielt > 0);
  const gespielt = statSumme(imPlayer, "gespielt");
  const inhalt = statSumme(imPlayer, "inhalt");

  const heute = statTagesbeginn(Date.now());
  const wochenanfang = heute - statWochentag(heute) * TAG_MS;
  const watchHeute = statSumme(
    verlaufAlle.filter((e) => e.start >= heute),
    "gespielt",
  );
  const watchWoche = statSumme(
    verlaufAlle.filter((e) => e.start >= wochenanfang),
    "gespielt",
  );
  const serien = statSerien(verlaufAlle);

  const fertig = startseite.filter((e) => e.ende);
  const gesehen = fertig.filter((e) => e.ende === "gesehen").length;
  const verpasst = fertig.filter((e) => e.ende === "verpasst").length;

  // Vergleich mit dem gleich langen Zeitraum davor (nicht bei "Alles")
  const laenge = grenzen.bis - grenzen.von;
  const davorVon = grenzen.von - laenge;
  const davor = verlaufAlle.filter(
    (e) => e.start >= davorVon && e.start < grenzen.von,
  );
  // Nur vergleichen, wenn es schon im ganzen Zeitraum davor Daten gab
  const vergleichbar =
    statZeitraum !== "alles" && grenzen.ersterTag <= davorVon;
  const vergleich = (jetzt, vorher, alsText) => {
    if (!vergleichbar) {
      return "";
    }
    if (!vorher) {
      return jetzt ? "davor: nichts" : "";
    }
    const prozent = Math.round((jetzt / vorher - 1) * 100);
    const text =
      prozent > 0
        ? "▲ " + prozent + " % mehr"
        : prozent < 0
          ? "▼ " + -prozent + " % weniger"
          : "= gleich viel";
    return text + " als davor (" + alsText(vorher) + ")";
  };
  const geschautDavor = davor.filter(
    (e) => e.fertig && e.art !== "markiert",
  ).length;

  abschnitt.append(
    statKachelReihe([
      statKachel(
        statDauer(watchtime),
        "Watchtime im Zeitraum",
        vergleich(watchtime, statSumme(davor, "gespielt"), statDauer),
      ),
      statKachel(statDauer(watchHeute), "Heute"),
      statKachel(statDauer(watchWoche), "Diese Woche (ab Mo)"),
      statKachel(
        String(geschaut.length),
        "Videos geschaut",
        vergleich(geschaut.length, geschautDavor, String),
      ),
      statKachel(
        statDauer(watchtime / grenzen.schnittTage),
        "Ø Watchtime pro Tag",
        grenzen.schnittTage < grenzen.tage
          ? "über " + statTage(grenzen.schnittTage) + " mit Daten"
          : "",
      ),
      statKachel(
        geschaut.length
          ? statDauer(statSumme(geschaut, "sek") / geschaut.length)
          : "–",
        "Ø Videolänge",
        "wie lang die Videos sind",
      ),
      statKachel(
        geschaut.length
          ? statDauer(statSumme(geschaut, "gespielt") / geschaut.length)
          : "–",
        "Ø geschaute Zeit pro Video",
        "echte Zeit, mit Tempo",
      ),
      statKachel(
        gespielt ? (inhalt / gespielt).toFixed(2).replace(".", ",") + "x" : "–",
        "Ø Tempo",
      ),
      statKachel(
        statDauer(Math.max(inhalt - gespielt, 0)),
        "Gespart durchs Tempo",
      ),
      statKachel(
        statTage(serien.aktuell),
        "Serie (Tage in Folge)",
        "Längste: " + statTage(serien.laengste),
      ),
      statKachel(
        statProzent(gesehen, fertig.length),
        "Startseite geschaut",
        gesehen + " geschaut · " + verpasst + " verpasst",
      ),
    ]),
  );
  return abschnitt;
}

// 2. Zeit: pro Tag/Woche, Wochentag, Uhrzeit
function statZeitAbschnitt(
  verlauf,
  geschaut,
  startseite,
  eimer,
  eimerText,
  grenzen,
) {
  const { abschnitt, raster } = statAbschnitt("Wann du schaust");
  const minuten = (sek) => Math.round(sek / 60) + " Min.";
  const themen = statThemenListe();

  // Watchtime pro Eimer, gestapelt nach Thema
  const proEimer = eimer.map(() => ({}));
  for (const e of verlauf) {
    const nr = statEimerVon(eimer, e.start);
    if (nr >= 0) {
      proEimer[nr][e.thema] = (proEimer[nr][e.thema] || 0) + e.gespielt;
    }
  }
  const karte1 = statKarte(
    "Watchtime pro " + eimerText,
    "Farben = Themen",
    true,
  );
  karte1.append(
    statSaeulen(
      eimer.map((ei, nr) => ({
        beschriftung: ei.text,
        tipp:
          ei.lang +
          ": " +
          statDauer(statSumme(Object.values(proEimer[nr]), (x) => x)) +
          themen
            .filter((t) => proEimer[nr][t])
            .map((t) => "\n" + t + ": " + statDauer(proEimer[nr][t]))
            .join(""),
        teile: themen.map((t) => ({
          wert: proEimer[nr][t] || 0,
          farbe: statThemaFarbe(t),
        })),
      })),
      minuten,
      60,
    ),
    statLegende(themen.map((t) => ({ text: t, farbe: statThemaFarbe(t) }))),
  );

  // Videos pro Eimer
  const anzahl = eimer.map(() => 0);
  for (const e of geschaut) {
    const nr = statEimerVon(eimer, e.start);
    if (nr >= 0) {
      anzahl[nr]++;
    }
  }
  const karte2 = statKarte("Geschaute Videos pro " + eimerText);
  karte2.append(
    statSaeulen(
      eimer.map((ei, nr) => ({
        beschriftung: ei.text,
        tipp: ei.lang + ": " + anzahl[nr] + " Videos",
        teile: [{ wert: anzahl[nr], farbe: "#338ced" }],
      })),
      (w) => String(Math.round(w)),
    ),
  );

  // Was auf der Startseite passiert ist, pro Eimer
  const ergebnisProEimer = eimer.map(() => ({}));
  for (const e of startseite) {
    if (!e.ende) {
      continue;
    }
    const nr = statEimerVon(eimer, e.endeAm);
    if (nr >= 0) {
      ergebnisProEimer[nr][e.ende] = (ergebnisProEimer[nr][e.ende] || 0) + 1;
    }
  }
  const ergebnisse = STAT_ERGEBNISSE.filter((x) => x.schluessel);
  const karte3 = statKarte(
    "Startseite: was pro " + eimerText + " passiert ist",
    "Geschaut, in Listen gelegt, abgehakt oder verpasst",
  );
  karte3.append(
    statSaeulen(
      eimer.map((ei, nr) => ({
        beschriftung: ei.text,
        tipp:
          ei.lang +
          ergebnisse
            .filter((x) => ergebnisProEimer[nr][x.schluessel])
            .map(
              (x) => "\n" + x.text + ": " + ergebnisProEimer[nr][x.schluessel],
            )
            .join(""),
        teile: ergebnisse.map((x) => ({
          wert: ergebnisProEimer[nr][x.schluessel] || 0,
          farbe: x.farbe,
        })),
      })),
      (w) => String(Math.round(w)),
    ),
    statLegende(ergebnisse),
  );

  // Wochentag
  const proTag = [0, 0, 0, 0, 0, 0, 0];
  const proStunde = new Array(24).fill(0);
  const tagStunde = WOCHENTAGE.map(() => new Array(24).fill(0));
  for (const e of verlauf) {
    const tag = statWochentag(e.start);
    const stunde = new Date(e.start).getHours();
    proTag[tag] += e.gespielt;
    proStunde[stunde] += e.gespielt;
    tagStunde[tag][stunde] += e.gespielt;
  }
  // Wie oft jeder Wochentag im Zeitraum vorkommt (für den Schnitt: sonst
  // gewinnt bei 30 Tagen der Tag, der zufällig 5-mal statt 4-mal drin ist)
  const wieOft = [0, 0, 0, 0, 0, 0, 0];
  for (let t = grenzen.schnittVon; t <= grenzen.bis; t = t + TAG_MS) {
    wieOft[statWochentag(statTagesbeginn(t + TAG_MS / 2))]++;
  }
  const schnittTag = proTag.map((wert, nr) => wert / Math.max(wieOft[nr], 1));
  const karte4 = statKarte(
    "Nach Wochentag",
    "Ø Watchtime pro Wochentag im Zeitraum",
  );
  karte4.append(
    statSaeulen(
      WOCHENTAGE.map((tag, nr) => ({
        beschriftung: tag,
        tipp:
          tag +
          ": Ø " +
          statDauer(schnittTag[nr]) +
          " (" +
          wieOft[nr] +
          "× im Zeitraum, zusammen " +
          statDauer(proTag[nr]) +
          ")",
        teile: [{ wert: schnittTag[nr], farbe: "#338ced" }],
      })),
      minuten,
      60,
    ),
  );

  const karte5 = statKarte("Nach Uhrzeit", "Wann ein Video gestartet wurde");
  karte5.append(
    statSaeulen(
      proStunde.map((wert, stunde) => ({
        beschriftung: String(stunde),
        tipp: stunde + "–" + (stunde + 1) + " Uhr: " + statDauer(wert),
        teile: [{ wert: wert, farbe: "#338ced" }],
      })),
      minuten,
      60,
    ),
  );

  const karte6 = statKarte(
    "Wochentag × Uhrzeit",
    "Je heller, desto mehr Watchtime",
    true,
  );
  karte6.append(statRaster(tagStunde, statDauer));

  raster.append(karte1, karte2, karte3, karte4, karte5, karte6);
  return abschnitt;
}

// Wie viel vom Video wirklich lief (0 … 1): Video-Sekunden im Player
// geteilt durch die Länge. Vorspulen zählt nicht mit, doppelt Geschautes
// (zurückgespult) höchstens bis 100 %.
function statAnteilGeschaut(e) {
  return Math.min(e.inhalt / e.sek, 1);
}

// Mehrere Anläufe: Videos, die abgebrochen und später fertig geschaut
// (oder abgehakt) wurden, und Videos, die nie fertig wurden.
// Abbrüche bis 3 Tage vorher stecken schon im fertigen Eintrag
// ("zusammengefasst"), ältere stehen noch als eigene Zeile im Verlauf.
function statAnlaeufe(verlauf) {
  const nachId = {};
  for (const e of verlauf) {
    if (e.art === "extern") {
      continue;
    }
    (nachId[e.id] = nachId[e.id] || []).push(e);
  }
  const mehrere = []; // { e, anlaeufe, spanne, spaet, pausen }
  const nieFertig = []; // letzter Abbruch je Video
  for (const id in nachId) {
    const liste = nachId[id].sort((a, b) => a.start - b.start);
    const fertig = liste.find((e) => e.fertig);
    if (!fertig) {
      nieFertig.push(liste[liste.length - 1]);
      continue;
    }
    // Alle früheren Anläufe mit Start und (wenn bekannt) Ende. Ältere
    // Einträge kennen nur den Start (aus "zusammengefasst"), dann zählt
    // die Pause ab dem Start (etwas zu lang).
    const vorher = (fertig.anlaeufe || []).slice();
    for (const schluessel of fertig.zusammengefasst || []) {
      const start = Number(schluessel.slice(schluessel.lastIndexOf("_") + 1));
      if (!vorher.some((a) => a.start === start)) {
        vorher.push({ start: start, ende: null });
      }
    }
    const spaete = liste.filter((e) => !e.fertig && e.start < fertig.start);
    for (const e of spaete) {
      vorher.push({ start: e.start, ende: e.ende });
    }
    if (vorher.length === 0) {
      continue; // in einem Rutsch geschaut
    }
    vorher.sort((a, b) => a.start - b.start);
    const alle = vorher.concat([{ start: fertig.start }]);
    const pausen = [];
    for (let i = 1; i < alle.length; i++) {
      const davor = alle[i - 1];
      pausen.push(Math.max(alle[i].start - (davor.ende || davor.start), 0));
    }
    mehrere.push({
      e: fertig,
      anlaeufe: alle.length,
      spanne: fertig.start - vorher[0].start,
      spaet: spaete.length > 0, // mehr als 3 Tage dazwischen
      pausen: pausen,
    });
  }
  return { mehrere: mehrere, nieFertig: nieFertig };
}

// Fasst die Daten pro Kanal zusammen
function statProKanal(verlauf, geschaut, startseite) {
  const kanaele = {};
  const holen = (e) => {
    // Per Link hinzugefügte Videos haben alle den Handle "Link":
    // die trennen wir nach dem echten Kanalnamen
    const schluessel = e.handle === "Link" ? "Link:" + e.kanal : e.handle;
    if (!kanaele[schluessel]) {
      kanaele[schluessel] = {
        name: e.kanal,
        thema: e.thema,
        watchtime: 0,
        videos: 0,
        laenge: 0,
        verzoegerung: [],
        startseite: {},
        aufStartseite: 0,
        verpassteSek: 0,
        tempoInhalt: 0, // für Ø Tempo: Video-Sekunden …
        tempoGespielt: 0, // … geteilt durch echte Sekunden
        vor: 0,
        vorSek: 0,
        zurueck: 0,
        zurueckSek: 0,
        abgespielt: 0, // Anzahl Abspielen im Player (für "pro Video")
        geschautZeit: 0, // echte Zeit der geschauten Videos
        anteilSumme: 0, // für Ø Anteil geschaut (0 … 1 pro Video)
        anteilZahl: 0,
        gestartet: new Set(), // Videos, die im Player liefen
        nieFertig: 0, // davon nie fertig geschaut
      };
    }
    return kanaele[schluessel];
  };
  for (const e of verlauf) {
    const k = holen(e);
    k.watchtime += e.gespielt;
    if (e.art !== "extern" && e.gespielt > 0) {
      k.tempoInhalt += e.inhalt;
      k.tempoGespielt += e.gespielt;
      k.abgespielt++;
      k.gestartet.add(e.id);
    }
    k.vor += e.vor || 0;
    k.vorSek += e.vorSek || 0;
    k.zurueck += e.zurueck || 0;
    k.zurueckSek += e.zurueckSek || 0;
  }
  for (const e of geschaut) {
    const k = holen(e);
    k.videos++;
    k.laenge += e.sek;
    k.geschautZeit += e.gespielt;
    if (e.art !== "extern" && e.sek > 0) {
      k.anteilSumme += statAnteilGeschaut(e);
      k.anteilZahl++;
    }
    if (statUploadZaehlt(e)) {
      k.verzoegerung.push(e.start - e.hochgeladen);
    }
  }
  for (const e of statAnlaeufe(verlauf).nieFertig) {
    holen(e).nieFertig++;
  }
  for (const e of startseite) {
    const k = holen(e);
    k.aufStartseite++;
    const ergebnis = e.ende || "offen";
    k.startseite[ergebnis] = (k.startseite[ergebnis] || 0) + 1;
    if (e.ende === "verpasst") {
      k.verpassteSek += e.sek;
    }
  }
  return kanaele;
}

function statErgebnisTeile(zaehler) {
  return STAT_ERGEBNISSE.map((x) => ({
    name: x.text,
    wert: zaehler[x.schluessel || "offen"] || 0,
    farbe: x.farbe,
  }));
}

// 3. Kanäle
function statKanaeleAbschnitt(verlauf, geschaut, startseite, grenzen) {
  const { abschnitt, raster } = statAbschnitt("Kanäle");
  const kanaele = statProKanal(verlauf, geschaut, startseite);
  const kanalName = (handle) => {
    const info = JSON.parse(localStorage.getItem("kanal_" + handle) || "null");
    const ausDaten = startseite.find((e) => e.handle === handle);
    return info
      ? info.name
      : ausDaten
        ? ausDaten.kanal
        : handle.replace("@", "");
  };
  // Alle Kanäle (auch ohne Daten) haben eine Zeile. Wo sie keine Daten haben,
  // ist die Zeile "leer": nicht in der Wertung, nur unter "∅ Leer / 0"
  const liste = Object.values(kanaele);
  for (const k of KANAELE) {
    if (!kanaele[k.handle]) {
      liste.push(
        Object.assign(
          statProKanal(
            [],
            [],
            [
              {
                handle: k.handle,
                kanal: kanalName(k.handle),
                thema: statThema(k.handle),
              },
            ],
          )[k.handle],
          { aufStartseite: 0, startseite: {} },
        ),
      );
    }
  }
  const themen = statThemenListe();

  const nachZeit = liste.sort((a, b) => b.watchtime - a.watchtime);
  const karte1 = statKarte("Top-Kanäle nach Watchtime", "Farbe = Thema");
  karte1.append(
    statBalken(
      nachZeit.map((k) => ({
        name: k.name,
        wert: k.watchtime,
        leer: k.watchtime === 0,
        farbe: statThemaFarbe(k.thema),
        text: statDauer(k.watchtime),
      })),
      statDauer,
    ),
    statLegende(themen.map((t) => ({ text: t, farbe: statThemaFarbe(t) }))),
  );

  const nachAnzahl = liste.slice().sort((a, b) => b.videos - a.videos);
  const karte2 = statKarte("Top-Kanäle nach Anzahl Videos");
  karte2.append(
    statBalken(
      nachAnzahl.map((k) => ({
        name: k.name,
        wert: k.videos,
        leer: k.videos === 0,
        farbe: statThemaFarbe(k.thema),
        text: k.videos + (k.videos === 1 ? " Video" : " Videos"),
      })),
      (w) => String(w),
    ),
  );

  const nachQuote = liste
    .slice()
    .sort((a, b) => b.aufStartseite - a.aufStartseite);
  const karte3 = statKarte(
    "Was aus den Videos jedes Kanals wurde",
    "Nur Videos, die auf 🏠 aufgetaucht sind. Rechts: wie viele",
    true,
  );
  karte3.append(
    statAnteilsZeilen(
      nachQuote.map((k) => ({
        name: k.name,
        teile: statErgebnisTeile(k.startseite),
        rechts: String(k.aufStartseite),
        leer: k.aufStartseite === 0,
      })),
    ),
    statLegende(STAT_ERGEBNISSE),
  );
  if (nachQuote.length === 0) {
    karte3.append(statLeer());
  }

  const karte4 = statKarte(
    "Alle Kanäle als Tabelle",
    "Sortiert nach Watchtime",
    true,
  );
  const tabelle = liste
    .slice()
    .sort(
      (a, b) => b.watchtime - a.watchtime || b.aufStartseite - a.aufStartseite,
    )
    .map((k) => {
      const gesehen = k.startseite.gesehen || 0;
      const abgeschlossen = k.aufStartseite - (k.startseite.offen || 0);
      const verzoegerung = k.verzoegerung.length
        ? statSpanne(
            statSumme(k.verzoegerung, (x) => x) / k.verzoegerung.length,
          )
        : "–";
      return [
        k.name,
        k.thema,
        k.videos,
        statDauer(k.watchtime),
        k.videos ? statDauer(k.laenge / k.videos) : "–",
        k.videos ? statDauer(k.geschautZeit / k.videos) : "–",
        k.aufStartseite,
        gesehen,
        k.startseite.verpasst || 0,
        statProzent(gesehen, abgeschlossen),
        verzoegerung,
        statTempoText(k.tempoInhalt, k.tempoGespielt),
        k.anteilZahl ? statProzent(k.anteilSumme, k.anteilZahl) : "–",
        k.gestartet.size ? statProzent(k.nieFertig, k.gestartet.size) : "–",
        k.vor,
        k.zurueck,
      ];
    });
  karte4.append(
    statTabelle(
      [
        "Kanal",
        "Thema",
        "Videos",
        "Watchtime",
        "Ø Videolänge",
        "Ø geschaut",
        "Auf 🏠",
        "Geschaut",
        "Verpasst",
        "Quote",
        "Ø bis geschaut",
        "Ø Tempo",
        "Ø Anteil geschaut",
        "Nie fertig",
        "⏩",
        "⏪",
      ],
      tabelle,
    ),
  );

  // Wie schnell nach dem Upload, pro Kanal (schnellste oben)
  const schnell = liste
    .map((k) => ({
      k: k,
      schnitt: k.verzoegerung.length
        ? statSumme(k.verzoegerung, (x) => x) / k.verzoegerung.length
        : Infinity,
    }))
    .sort((a, b) => a.schnitt - b.schnitt);
  const karte5 = statKarte(
    "Wie schnell nach dem Upload, pro Kanal",
    "Ø Zeit vom Upload bis zum Schauen, schnellste oben",
  );
  karte5.append(
    statBalken(
      schnell.map((x) => ({
        name: x.k.name,
        wert: x.k.verzoegerung.length ? x.schnitt : 0,
        leer: x.k.verzoegerung.length === 0,
        farbe: statThemaFarbe(x.k.thema),
        text: !x.k.verzoegerung.length
          ? "–"
          : statSpanne(x.schnitt) +
            " · " +
            x.k.verzoegerung.length +
            (x.k.verzoegerung.length === 1 ? " Video" : " Videos"),
      })),
      statSpanne,
    ),
  );

  // Ø Tempo pro Kanal
  const tempoVon = (k) =>
    k.tempoGespielt ? k.tempoInhalt / k.tempoGespielt : 0;
  const tempo = liste.slice().sort((a, b) => tempoVon(b) - tempoVon(a));
  const karte6 = statKarte(
    "Ø Tempo pro Kanal",
    "Gemessen im Player, inkl. gedrückt gehaltenem 2x",
  );
  karte6.append(
    statBalken(
      tempo.map((k) => ({
        name: k.name,
        wert: tempoVon(k),
        leer: k.tempoGespielt === 0,
        farbe: statThemaFarbe(k.thema),
        text: statTempoText(k.tempoInhalt, k.tempoGespielt),
      })),
      (w) => w.toFixed(2).replace(".", ",") + "x",
    ),
  );

  // Spulen pro Kanal
  const spulen = liste
    .slice()
    .sort(
      (a, b) =>
        b.vor + b.zurueck - (a.vor + a.zurueck) || b.abgespielt - a.abgespielt,
    );
  const karte7 = statKarte(
    "Spulen pro Kanal",
    "Wie oft vor (⏩) und zurück (⏪) gesprungen. Rechts: übersprungene Zeit",
    true,
  );
  karte7.append(
    spulen.length
      ? statAnteilsZeilen(
          spulen.map((k) => ({
            name: k.name,
            teile: [
              { name: "⏩ Vor", wert: k.vor, farbe: "#338ced" },
              { name: "⏪ Zurück", wert: k.zurueck, farbe: "#e76624" },
            ],
            // Im Player geschaut, aber nie gespult = echte 0
            leer: k.abgespielt === 0,
            rechts:
              k.vor +
              "× ⏩ " +
              statDauer(k.vorSek) +
              " · " +
              k.zurueck +
              "× ⏪ " +
              statDauer(k.zurueckSek),
          })),
        )
      : statLeer("Noch nicht gespult."),
    statLegende([
      { text: "⏩ Vorgespult", farbe: "#338ced" },
      { text: "⏪ Zurückgespult", farbe: "#e76624" },
    ]),
  );

  // Wie viel vom Video, pro Kanal (wenigste oben)
  const anteilVon = (k) =>
    k.anteilZahl >= 2 ? k.anteilSumme / k.anteilZahl : 0;
  const anteil = liste
    .slice()
    .sort(
      (a, b) =>
        (a.anteilZahl >= 2 ? 0 : 1) - (b.anteilZahl >= 2 ? 0 : 1) ||
        anteilVon(a) - anteilVon(b),
    );
  const karte8 = statKarte(
    "Wie viel vom Video, pro Kanal",
    "Ø Anteil der Länge, der im Player lief (Vorspulen zählt nicht). Ab 2 Videos, wenigste oben",
  );
  karte8.append(
    statBalken(
      anteil.map((k) => ({
        name: k.name,
        wert: anteilVon(k),
        leer: k.anteilZahl < 2,
        farbe: statThemaFarbe(k.thema),
        text:
          k.anteilZahl < 2
            ? "–"
            : statProzent(k.anteilSumme, k.anteilZahl) +
              " · " +
              k.anteilZahl +
              " Videos",
      })),
      (w) => Math.round(w * 100) + " %",
    ),
  );

  // Abbruch-Quote pro Kanal
  const quoteVon = (k) =>
    k.gestartet.size >= 2 ? k.nieFertig / k.gestartet.size : 0;
  const abbruch = liste
    .slice()
    .sort(
      (a, b) =>
        (a.gestartet.size >= 2 ? 0 : 1) - (b.gestartet.size >= 2 ? 0 : 1) ||
        quoteVon(b) - quoteVon(a),
    );
  const karte9 = statKarte(
    "Angefangen, nie fertig, pro Kanal",
    "Anteil der im Player gestarteten Videos, die nie fertig wurden. Ab 2 Videos",
  );
  karte9.append(
    abbruch.length
      ? statBalken(
          abbruch.map((k) => ({
            name: k.name,
            wert: quoteVon(k),
            // 0 % bei gestarteten Videos = echter Wert (alles fertig geschaut)
            leer: k.gestartet.size < 2,
            farbe: statThemaFarbe(k.thema),
            text:
              k.gestartet.size < 2
                ? "–"
                : statProzent(k.nieFertig, k.gestartet.size) +
                  " · " +
                  k.nieFertig +
                  " von " +
                  k.gestartet.size,
          })),
          (w) => Math.round(w * 100) + " %",
        )
      : statLeer("Kein Kanal mit abgebrochenen Videos."),
  );

  // Uploads pro Kanal: was im Zeitraum hochgeladen wurde und auf 🏠 kam
  // (nur Videos, die durch die Filter passen, z. B. bei NFL nur Highlights)
  const uploads = {};
  for (const e of startseite) {
    if (e.hochgeladen >= grenzen.von) {
      uploads[e.handle] = (uploads[e.handle] || 0) + 1;
    }
  }
  const wochen = Math.max(grenzen.schnittTage / 7, 1 / 7);
  const mitUploads = KANAELE.slice().sort(
    (a, b) => (uploads[b.handle] || 0) - (uploads[a.handle] || 0),
  );
  const karte10 = statKarte(
    "Uploads pro Kanal",
    "Videos, die im Zeitraum hochgeladen wurden und auf 🏠 kamen (nach deinen Filtern). Rechts: pro Woche",
  );
  karte10.append(
    statBalken(
      mitUploads.map((k) => ({
        name: kanalName(k.handle),
        wert: uploads[k.handle] || 0,
        farbe: statThemaFarbe(statThema(k.handle)),
        text: uploads[k.handle]
          ? uploads[k.handle] +
            " · " +
            (uploads[k.handle] / wochen).toFixed(1).replace(".", ",") +
            "/Woche"
          : "0",
      })),
      (w) => String(w),
    ),
  );
  const ohne = KANAELE.filter((k) => !uploads[k.handle]);
  const karte11 = statKarte(
    "Ohne Uploads im Zeitraum",
    ohne.length + " von " + KANAELE.length + " Kanälen",
  );
  karte11.append(
    ohne.length
      ? statTabelle(
          ["Kanal", "Thema"],
          ohne.map((k) => [kanalName(k.handle), statThema(k.handle)]),
        )
      : statLeer("Jeder Kanal hat etwas hochgeladen."),
  );

  raster.append(
    karte1,
    karte2,
    karte10,
    karte11,
    karte5,
    karte6,
    karte8,
    karte9,
    karte3,
    karte7,
    karte4,
  );
  return abschnitt;
}

// Zählt ein Video für "Wie schnell nach dem Upload"? Nicht bei Archiv-Videos
// (oft Jahre alt) und nicht bei Videos, die per Link dazukamen (kanalId oder
// Handle "Link"): die sagen nichts darüber, wie schnell du neue Videos
// schaust.
function statUploadZaehlt(e) {
  return (
    Boolean(e.hochgeladen) &&
    e.quelle !== "archiv" &&
    e.handle !== "Link" &&
    !e.kanalId
  );
}

// Ø Tempo als Text, z. B. "1,52x"
function statTempoText(inhalt, gespielt) {
  if (!gespielt) {
    return "–";
  }
  return (inhalt / gespielt).toFixed(2).replace(".", ",") + "x";
}

// 4. Themen
function statThemenAbschnitt(verlauf, geschaut, startseite, eimer, eimerText) {
  const { abschnitt, raster } = statAbschnitt("Themen");
  const themen = statThemenListe();
  const gesamt = statSumme(verlauf, "gespielt");

  const proThema = {};
  for (const t of themen) {
    proThema[t] = { zeit: 0, videos: 0, startseite: {} };
  }
  for (const e of verlauf) {
    (proThema[e.thema] || proThema.Sonstiges).zeit += e.gespielt;
  }
  for (const e of geschaut) {
    (proThema[e.thema] || proThema.Sonstiges).videos++;
  }
  for (const e of startseite) {
    const z = (proThema[e.thema] || proThema.Sonstiges).startseite;
    const ergebnis = e.ende || "offen";
    z[ergebnis] = (z[ergebnis] || 0) + 1;
  }

  const karte1 = statKarte("Watchtime nach Thema");
  karte1.append(
    statBalken(
      themen.map((t) => ({
        name: t,
        wert: proThema[t].zeit,
        farbe: statThemaFarbe(t),
        text:
          statDauer(proThema[t].zeit) +
          " · " +
          statProzent(proThema[t].zeit, gesamt),
      })),
      statDauer,
    ),
  );

  const karte2 = statKarte("Videos nach Thema");
  karte2.append(
    statBalken(
      themen.map((t) => ({
        name: t,
        wert: proThema[t].videos,
        farbe: statThemaFarbe(t),
        text: String(proThema[t].videos),
      })),
      (w) => String(w),
    ),
  );

  const karte3 = statKarte(
    "Startseite nach Thema",
    "Was aus den Videos auf 🏠 wurde. Rechts: wie viele",
    true,
  );
  karte3.append(
    statAnteilsZeilen(
      themen.map((t) => ({
        name: t,
        teile: statErgebnisTeile(proThema[t].startseite),
        rechts: String(
          statSumme(Object.values(proThema[t].startseite), (x) => x),
        ),
      })),
    ),
    statLegende(STAT_ERGEBNISSE),
  );

  // Anteil der Themen pro Eimer (100 %)
  const proEimer = eimer.map(() => ({}));
  for (const e of verlauf) {
    const nr = statEimerVon(eimer, e.start);
    if (nr >= 0) {
      proEimer[nr][e.thema] = (proEimer[nr][e.thema] || 0) + e.gespielt;
    }
  }
  const karte4 = statKarte(
    "Themen-Mix pro " + eimerText,
    "Anteil an der Watchtime, jede Zeile = 100 %",
    true,
  );
  const zeilen = eimer
    .map((ei, nr) => ({
      name: ei.text,
      teile: themen.map((t) => ({
        name: t,
        wert: Math.round((proEimer[nr][t] || 0) / 60),
        farbe: statThemaFarbe(t),
      })),
      rechts: statDauer(statSumme(Object.values(proEimer[nr]), (x) => x)),
    }))
    .filter((z) => statSumme(z.teile, "wert") > 0);
  karte4.append(
    zeilen.length ? statZeitreihe(statAnteilsZeilen(zeilen)) : statLeer(),
    statLegende(themen.map((t) => ({ text: t, farbe: statThemaFarbe(t) }))),
  );

  raster.append(karte1, karte2, karte3, karte4);
  return abschnitt;
}

// 5. Startseite: geschaut oder nicht innerhalb der 7 Tage
function statStartseiteAbschnitt(startseite) {
  const { abschnitt, raster } = statAbschnitt(
    "Startseite: geschaut oder verpasst?",
  );
  const zaehler = {};
  for (const e of startseite) {
    const ergebnis = e.ende || "offen";
    zaehler[ergebnis] = (zaehler[ergebnis] || 0) + 1;
  }
  const verpasst = startseite.filter((e) => e.ende === "verpasst");
  const inListen = (zaehler.merkliste || 0) + (zaehler.watchLater || 0);
  const ausListenGeschaut = startseite.filter((e) => e.spaeterGesehen).length;

  abschnitt.insertBefore(
    statKachelReihe([
      statKachel(String(startseite.length), "Videos auf 🏠"),
      statKachel(String(zaehler.gesehen || 0), "Geschaut"),
      statKachel(
        String(inListen),
        "In 📌/🕒 gelegt",
        ausListenGeschaut + " davon später geschaut",
      ),
      statKachel(String(zaehler.abgehakt || 0), "Ohne Schauen abgehakt"),
      statKachel(String(verpasst.length), "Verpasst"),
      statKachel(statDauer(statSumme(verpasst, "sek")), "Verpasste Zeit"),
      statKachel(String(zaehler.offen || 0), "Gerade noch da"),
    ]),
    raster,
  );

  const karte1 = statKarte("Alle Videos auf 🏠", "Was aus ihnen wurde", true);
  karte1.append(
    statAnteilsBalken(statErgebnisTeile(zaehler)),
    statLegende(STAT_ERGEBNISSE),
  );

  // Verpasst nach Kanal
  const proKanal = {};
  for (const e of startseite) {
    if (!proKanal[e.handle]) {
      proKanal[e.handle] = {
        name: e.kanal,
        thema: e.thema,
        verpasst: 0,
        alle: 0,
      };
    }
    proKanal[e.handle].alle++;
    if (e.ende === "verpasst") {
      proKanal[e.handle].verpasst++;
    }
  }
  const karte2 = statKarte(
    "Am meisten verpasst",
    "Kanäle mit den meisten verpassten Videos",
  );
  karte2.append(
    statBalken(
      Object.values(proKanal)
        .filter((k) => k.alle > 0)
        .sort((a, b) => b.verpasst - a.verpasst)
        .map((k) => ({
          name: k.name,
          wert: k.verpasst,
          leer: false, // 0 verpasst = echter Wert (alles erwischt)
          farbe: "#dc3c3d",
          text: k.verpasst + " von " + k.alle,
        })),
      (w) => String(w),
    ),
  );

  const karte2b = statKarte(
    "Am häufigsten verpasst (Anteil)",
    "Anteil verpasster Videos, ab 3 Videos auf 🏠",
  );
  karte2b.append(
    statBalken(
      Object.values(proKanal)
        .filter((k) => k.alle >= 3)
        .sort((a, b) => b.verpasst / b.alle - a.verpasst / a.alle)
        .map((k) => ({
          name: k.name,
          wert: k.verpasst / k.alle,
          leer: false,
          farbe: "#dc3c3d",
          text:
            statProzent(k.verpasst, k.alle) +
            " · " +
            k.verpasst +
            " von " +
            k.alle,
        })),
      (w) => Math.round(w * 100) + " %",
    ),
  );

  // Nach Länge
  const laengen = [
    { name: "unter 10 Min.", bis: 600 },
    { name: "10–20 Min.", bis: 1200 },
    { name: "20–40 Min.", bis: 2400 },
    { name: "40–60 Min.", bis: 3600 },
    { name: "über 1 Std.", bis: Infinity },
  ];
  const karte3 = statKarte(
    "Nach Videolänge",
    "Werden lange Videos öfter verpasst?",
  );
  karte3.append(
    statAnteilsZeilen(
      laengen.map((l, nr) => {
        const von = nr === 0 ? 0 : laengen[nr - 1].bis;
        const z = {};
        let anzahl = 0;
        for (const e of startseite) {
          if (e.sek >= von && e.sek < l.bis) {
            const ergebnis = e.ende || "offen";
            z[ergebnis] = (z[ergebnis] || 0) + 1;
            anzahl++;
          }
        }
        return {
          name: l.name,
          teile: statErgebnisTeile(z),
          rechts: String(anzahl),
        };
      }),
    ),
  );

  // Nach Wochentag des Uploads
  const karte4 = statKarte(
    "Nach Upload-Wochentag",
    "Wann das Video hochgeladen wurde",
  );
  karte4.append(
    statAnteilsZeilen(
      WOCHENTAGE.map((tag, nr) => {
        const z = {};
        let anzahl = 0;
        for (const e of startseite) {
          if (statWochentag(e.hochgeladen) === nr) {
            const ergebnis = e.ende || "offen";
            z[ergebnis] = (z[ergebnis] || 0) + 1;
            anzahl++;
          }
        }
        return {
          name: tag,
          teile: statErgebnisTeile(z),
          rechts: String(anzahl),
        };
      }),
    ),
  );

  // Läuft bald ab
  const bald = startseite
    .filter((e) => !e.ende)
    .map((e) =>
      Object.assign(
        { rest: e.hochgeladen + TAGE_ZURUECK * TAG_MS - Date.now() },
        e,
      ),
    )
    .filter((e) => e.rest < 2 * TAG_MS)
    .sort((a, b) => a.rest - b.rest);
  const karte5 = statKarte(
    "Läuft bald ab",
    "Noch auf 🏠, aber in weniger als 2 Tagen verpasst",
    true,
  );
  karte5.append(
    bald.length
      ? statTabelle(
          ["Video", "Kanal", "Länge", "Noch"],
          bald.map((e) => [
            e.titel,
            e.kanal,
            statDauer(e.sek),
            statSpanne(Math.max(e.rest, 0)),
          ]),
        )
      : statLeer("Nichts läuft in den nächsten 2 Tagen ab."),
  );

  const karte6 = statKarte(
    "Zuletzt verpasst",
    "Alle verpassten Videos, neueste oben",
    true,
  );
  karte6.append(
    statTabelle(
      ["Video", "Kanal", "Thema", "Länge", "Hochgeladen"],
      verpasst
        .sort((a, b) => b.endeAm - a.endeAm)
        .map((e) => [
          e.titel,
          e.kanal,
          e.thema,
          statDauer(e.sek),
          { text: statDatum(e.hochgeladen), wert: e.hochgeladen },
        ]),
    ),
  );

  raster.append(karte1, karte2, karte2b, karte3, karte4, karte5, karte6);
  return abschnitt;
}

// 6. Verhalten: wie du schaust
function statVerhaltenAbschnitt(verlauf, geschaut) {
  const { abschnitt, raster } = statAbschnitt("Wie du schaust");
  const anzahlText = (w) => String(Math.round(w));

  // Upload -> geschaut
  const stufen = [
    { name: "unter 6 Std.", bis: 6 },
    { name: "6–24 Std.", bis: 24 },
    { name: "1–2 Tage", bis: 48 },
    { name: "2–4 Tage", bis: 96 },
    { name: "4–7 Tage", bis: 168 },
    { name: "1–4 Wochen", bis: 672 },
    { name: "länger", bis: Infinity },
  ];
  const verzoegerung = stufen.map(() => 0);
  for (const e of geschaut) {
    if (!statUploadZaehlt(e)) {
      continue;
    }
    const stunden = (e.start - e.hochgeladen) / (60 * 60 * 1000);
    verzoegerung[stufen.findIndex((s) => stunden < s.bis)]++;
  }
  const karte1 = statKarte(
    "Vom Upload bis zum Schauen",
    "Wie schnell du neue Videos schaust (ohne Archiv und Link-Videos)",
  );
  karte1.append(
    statBalken(
      stufen.map((s, nr) => ({
        name: s.name,
        wert: verzoegerung[nr],
        farbe: "#338ced",
      })),
      anzahlText,
    ),
  );

  // Videolängen
  const laengen = [
    { name: "unter 5 Min.", bis: 300 },
    { name: "5–10 Min.", bis: 600 },
    { name: "10–15 Min.", bis: 900 },
    { name: "15–20 Min.", bis: 1200 },
    { name: "20–30 Min.", bis: 1800 },
    { name: "30–45 Min.", bis: 2700 },
    { name: "45–60 Min.", bis: 3600 },
    { name: "über 1 Std.", bis: Infinity },
  ];
  const laengenZahl = laengen.map(() => 0);
  for (const e of geschaut) {
    laengenZahl[laengen.findIndex((l) => e.sek < l.bis)]++;
  }
  const karte2 = statKarte("Videolänge", "Wie lang die geschauten Videos sind");
  karte2.append(
    statBalken(
      laengen.map((l, nr) => ({
        name: l.name,
        wert: laengenZahl[nr],
        farbe: "#338ced",
      })),
      anzahlText,
    ),
  );

  // Geschaute Zeit pro Video (echte Zeit, mit Tempo und Spulen)
  const geschautZahl = laengen.map(() => 0);
  for (const e of geschaut) {
    geschautZahl[laengen.findIndex((l) => e.gespielt < l.bis)]++;
  }
  const karte2b = statKarte(
    "Geschaute Zeit pro Video",
    "Wie lange du wirklich dran warst (schneller = kürzer)",
  );
  karte2b.append(
    statBalken(
      laengen.map((l, nr) => ({
        name: l.name,
        wert: geschautZahl[nr],
        farbe: "#00a888",
      })),
      anzahlText,
    ),
  );

  // Tempo
  const tempi = {};
  for (const e of verlauf) {
    if (e.art === "extern" || e.gespielt <= 0) {
      continue;
    }
    const tempo =
      (Math.round((e.inhalt / e.gespielt) * 4) / 4)
        .toFixed(2)
        .replace(".", ",") + "x";
    tempi[tempo] = (tempi[tempo] || 0) + e.gespielt;
  }
  const karte3 = statKarte("Tempo", "Watchtime je Abspiel-Tempo");
  karte3.append(
    statBalken(
      Object.keys(tempi)
        .sort()
        .map((t) => ({
          name: t,
          wert: tempi[t],
          farbe: "#338ced",
          text: statDauer(tempi[t]),
        })),
      statDauer,
    ),
  );

  // Wie ein Video endete
  const arten = {};
  for (const e of verlauf) {
    arten[e.art] = (arten[e.art] || 0) + 1;
  }
  const karte4 = statKarte(
    "Wie Videos enden",
    "Jedes Abspielen bzw. Abhaken einzeln",
  );
  karte4.append(
    statBalken(
      [
        { name: STAT_ARTEN.ende, wert: arten.ende || 0 },
        {
          name: "✓ Gesehen-Knopf",
          wert: (arten.knopf || 0) + (arten.markiert || 0),
          tipp:
            "✓ Fertig gesehen: " +
            (arten.knopf || 0) +
            "\n✓ auf der Karte: " +
            (arten.markiert || 0),
        },
        { name: STAT_ARTEN.extern, wert: arten.extern || 0 },
        { name: STAT_ARTEN.abgebrochen, wert: arten.abgebrochen || 0 },
      ].map((z) => Object.assign({ farbe: "#338ced" }, z)),
      anzahlText,
    ),
  );

  // Wie weit bei "✓ Fertig gesehen"
  const anteile = [
    { name: "unter 25 %", bis: 0.25 },
    { name: "25–50 %", bis: 0.5 },
    { name: "50–75 %", bis: 0.75 },
    { name: "75–90 %", bis: 0.9 },
    { name: "über 90 %", bis: Infinity },
  ];
  const anteilZahl = anteile.map(() => 0);
  for (const e of verlauf) {
    if (e.art === "knopf" && e.sek > 0) {
      anteilZahl[anteile.findIndex((a) => e.position / e.sek < a.bis)]++;
    }
  }
  const karte5 = statKarte(
    "Wie weit bei „✓ Fertig gesehen“",
    "Weiteste Stelle im Video",
  );
  karte5.append(
    statBalken(
      anteile.map((a, nr) => ({
        name: a.name,
        wert: anteilZahl[nr],
        farbe: "#338ced",
      })),
      anzahlText,
    ),
  );

  // Quelle
  const quellen = {};
  for (const e of verlauf) {
    quellen[e.quelle] = (quellen[e.quelle] || 0) + e.gespielt;
  }
  const karte6 = statKarte("Woher die Videos kommen", "Watchtime nach Ansicht");
  karte6.append(
    statBalken(
      Object.keys(STAT_QUELLEN).map((q) => ({
        name: STAT_QUELLEN[q],
        wert: quellen[q] || 0,
        farbe: "#338ced",
        text: statDauer(quellen[q] || 0),
      })),
      statDauer,
    ),
  );

  // Gerät
  const geraete = { pc: 0, handy: 0 };
  for (const e of verlauf) {
    geraete[e.geraet] = (geraete[e.geraet] || 0) + e.gespielt;
  }
  const karte7 = statKarte(
    "Nach Gerät",
    "Watchtime. Welches Gerät das hier ist, stellst du in ⚙ ein",
  );
  karte7.append(
    statBalken(
      Object.keys(STAT_GERAETE)
        .filter((g) => g !== "pc" || geraete.pc > 0)
        .map((g) => ({
          name: STAT_GERAETE[g].text,
          wert: geraete[g] || 0,
          farbe: STAT_GERAETE[g].farbe,
          text: statDauer(geraete[g] || 0),
        })),
      statDauer,
    ),
  );

  // Spulen
  const imPlayer = verlauf.filter((e) => e.art !== "extern" && e.gespielt > 0);
  const vor = statSumme(verlauf, "vor");
  const zurueck = statSumme(verlauf, "zurueck");
  const mitVor = imPlayer.filter((e) => e.vor > 0).length;
  abschnitt.insertBefore(
    statKachelReihe([
      statKachel(
        String(vor),
        "⏩ Mal vorgespult",
        "in " + mitVor + " von " + imPlayer.length + " Videos",
      ),
      statKachel(
        statDauer(statSumme(verlauf, "vorSek")),
        "⏩ Übersprungene Zeit",
      ),
      statKachel(String(zurueck), "⏪ Mal zurückgespult"),
      statKachel(
        statDauer(statSumme(verlauf, "zurueckSek")),
        "⏪ Zurückgespulte Zeit",
      ),
      statKachel(
        imPlayer.length
          ? (vor / imPlayer.length).toFixed(1).replace(".", ",")
          : "–",
        "⏩ pro Video im Schnitt",
      ),
    ]),
    raster,
  );

  // Mehrere Anläufe: abgebrochen und später fertig
  const anlaeufe = statAnlaeufe(verlauf);
  const mehrere = anlaeufe.mehrere;
  const imPlayerGeschaut = geschaut.filter(
    (e) => e.art !== "extern" && e.sek > 0,
  );
  const allePausen = mehrere.flatMap((x) => x.pausen);
  let laengstePause = null;
  for (const x of mehrere) {
    for (const pause of x.pausen) {
      if (!laengstePause || pause > laengstePause.pause) {
        laengstePause = { x: x, pause: pause };
      }
    }
  }
  const karte9 = statKarte(
    "Mehrere Anläufe",
    "Videos, die du abgebrochen und später fertig geschaut oder abgehakt hast",
    true,
  );
  karte9.append(
    statKachelReihe([
      statKachel(
        String(mehrere.length),
        "In mehreren Anläufen",
        statProzent(mehrere.length, geschaut.length) + " der geschauten",
      ),
      statKachel(
        mehrere.length
          ? (statSumme(mehrere, "anlaeufe") / mehrere.length)
              .toFixed(1)
              .replace(".", ",")
          : "–",
        "Ø Anläufe",
      ),
      statKachel(
        mehrere.length
          ? statSpanne(statSumme(mehrere, "spanne") / mehrere.length)
          : "–",
        "Ø vom ersten Start bis fertig",
      ),
      statKachel(
        allePausen.length
          ? statSpanne(statSumme(allePausen, (x) => x) / allePausen.length)
          : "–",
        "Ø Pause zwischen Anläufen",
        allePausen.length + " Pausen",
      ),
      statKachel(
        laengstePause ? statSpanne(laengstePause.pause) : "–",
        "Längste Pause",
        laengstePause ? laengstePause.x.e.titel : "",
      ),
      statKachel(
        String(mehrere.filter((x) => x.spaet).length),
        "Erst nach über 3 Tagen fertig",
        "stehen im Verlauf zusätzlich als „Abgebrochen“",
      ),
      statKachel(
        String(anlaeufe.nieFertig.length),
        "Angefangen, nie fertig",
        "noch nicht fertig geschaut oder abgehakt",
      ),
      statKachel(
        imPlayerGeschaut.length
          ? statProzent(
              statSumme(imPlayerGeschaut, statAnteilGeschaut),
              imPlayerGeschaut.length,
            )
          : "–",
        "Ø Anteil geschaut",
        "vom Video lief im Player (ohne Vorspulen)",
      ),
    ]),
  );
  const spannen = [
    { name: "unter 1 Std.", bis: 1 },
    { name: "1–6 Std.", bis: 6 },
    { name: "6–24 Std.", bis: 24 },
    { name: "1–3 Tage", bis: 72 },
    { name: "über 3 Tage", bis: Infinity },
  ];
  const spannenZahl = spannen.map(() => 0);
  for (const x of mehrere) {
    spannenZahl[spannen.findIndex((st) => x.spanne / 3600000 < st.bis)]++;
  }
  karte9.append(
    statBalken(
      spannen.map((st, nr) => ({
        name: st.name,
        wert: spannenZahl[nr],
        farbe: "#9887ef",
        tipp: st.name + " vom ersten Start bis fertig: " + spannenZahl[nr],
      })),
      anzahlText,
    ),
  );
  if (mehrere.length) {
    karte9.append(
      statTabelle(
        [
          "Video",
          "Kanal",
          "Anläufe",
          "Erster Start bis fertig",
          "Ø Pause",
          "Längste Pause",
          "Wie",
        ],
        mehrere
          .slice()
          .sort((a, b) => b.e.start - a.e.start)
          .map((x) => [
            x.e.titel,
            x.e.kanal,
            x.anlaeufe,
            statSpanne(x.spanne),
            statSpanne(statSumme(x.pausen, (p) => p) / x.pausen.length),
            statSpanne(Math.max(...x.pausen)),
            STAT_ARTEN[x.e.art] || x.e.art,
          ]),
      ),
    );
  }

  // Pausen zwischen Anläufen, pro Kanal
  const pausenKanal = {};
  for (const x of mehrere) {
    const schluessel = x.e.handle === "Link" ? "Link:" + x.e.kanal : x.e.handle;
    const k = (pausenKanal[schluessel] = pausenKanal[schluessel] || {
      name: x.e.kanal,
      thema: x.e.thema,
      pausen: [],
      videos: 0,
    });
    k.pausen.push(...x.pausen);
    k.videos++;
  }
  const karte9b = statKarte(
    "Pause zwischen Anläufen, pro Kanal",
    "Ø Pause, rechts die längste. Längste Ø oben",
  );
  karte9b.append(
    statBalken(
      Object.values(pausenKanal)
        .map((k) => ({
          k: k,
          schnitt: statSumme(k.pausen, (p) => p) / k.pausen.length,
        }))
        .sort((a, b) => b.schnitt - a.schnitt)
        .map((x) => ({
          name: x.k.name,
          wert: x.schnitt,
          farbe: statThemaFarbe(x.k.thema),
          text:
            "Ø " +
            statSpanne(x.schnitt) +
            " · max. " +
            statSpanne(Math.max(...x.k.pausen)),
          tipp:
            x.k.name +
            ": Ø " +
            statSpanne(x.schnitt) +
            ", längste " +
            statSpanne(Math.max(...x.k.pausen)) +
            ", " +
            x.k.videos +
            (x.k.videos === 1 ? " Video" : " Videos"),
        })),
      statSpanne,
    ),
  );

  // NFL, F1 & Co.: auf YouTube oder im Player (Schalter in ⚙)
  const externKanaele = KANAELE.filter((k) => k.extern).map((k) => k.handle);
  const fehler = statBeispiel
    ? {}
    : JSON.parse(localStorage.getItem("statPlayerFehler") || "{}");
  const karte10 = statKarte(
    "NFL, F1 & Co.: YouTube oder Player",
    "Wie oft auf YouTube geöffnet, im Player geschaut, und Player-Fehler (umschalten in ⚙)",
  );
  karte10.append(
    statTabelle(
      ["Kanal", "Auf YouTube", "Im Player", "Fehler im Player"],
      externKanaele.map((handle) => {
        const eigene = verlauf.filter((e) => e.handle === handle);
        const info = JSON.parse(
          localStorage.getItem("kanal_" + handle) || "null",
        );
        return [
          info ? info.name : handle.replace("@", ""),
          eigene.filter((e) => e.art === "extern").length,
          new Set(
            eigene
              .filter((e) => e.art !== "extern" && e.gespielt > 0)
              .map((e) => e.id),
          ).size,
          Object.values(fehler).filter((f) => f.handle === handle).length,
        ];
      }),
    ),
  );

  // Wie oft pro Video gespult
  const stufenSpulen = [
    { name: "nie", bis: 1 },
    { name: "1×", bis: 2 },
    { name: "2–3×", bis: 4 },
    { name: "4–6×", bis: 7 },
    { name: "7× und mehr", bis: Infinity },
  ];
  const spulZahl = stufenSpulen.map(() => 0);
  for (const e of imPlayer) {
    spulZahl[stufenSpulen.findIndex((st) => (e.vor || 0) < st.bis)]++;
  }
  const karte8 = statKarte(
    "Vorspulen pro Video",
    "Wie oft in einem Video vorgespult",
  );
  karte8.append(
    statBalken(
      stufenSpulen.map((st, nr) => ({
        name: st.name,
        wert: spulZahl[nr],
        farbe: "#338ced",
      })),
      anzahlText,
    ),
  );

  raster.append(
    karte1,
    karte2,
    karte2b,
    karte3,
    karte4,
    karte5,
    karte6,
    karte7,
    karte8,
    karte9,
    karte9b,
    karte10,
  );
  return abschnitt;
}

// 7. Listen und Archiv
// beispielListen: Listen aus den Beispieldaten (sonst null = echte Listen)
function statListenAbschnitt(geschaut, beispielListen) {
  const { abschnitt, raster } = statAbschnitt("Listen und Archiv");

  const kacheln = [];
  for (const name in LISTEN) {
    const liste = beispielListen
      ? beispielListen[name]
      : listeLaden(name).filter(istUngesehen);
    kacheln.push(
      statKachel(
        String(liste.length),
        LISTEN[name].titel + " gerade",
        statDauer(statSumme(liste, (v) => v.sekunden || 0)),
      ),
    );
    // Liegezeit: geschaute Videos = hinzugefügt bis geschaut,
    // Videos, die noch drin sind = hinzugefügt bis jetzt
    const ausListe = geschaut.filter(
      (e) => e.quelle === name && e.hinzugefuegt,
    );
    const zeitenGeschaut = ausListe.map((e) => e.start - e.hinzugefuegt);
    const zeitenNochDrin = liste.map((v) => Date.now() - v.datum.getTime());
    const alle = zeitenGeschaut.concat(zeitenNochDrin);
    const schnitt = (zeiten) =>
      zeiten.length
        ? statSpanne(statSumme(zeiten, (x) => x) / zeiten.length)
        : "–";
    const liegezeit = statKachel(
      schnitt(alle),
      "Ø Liegezeit in " + LISTEN[name].symbol,
      liste.length + " drin · " + ausListe.length + " geschaut",
    );
    // Aufteilung beim Drüberfahren
    liegezeit.title =
      "Noch drin: Ø " +
      schnitt(zeitenNochDrin) +
      "\nGeschaut: Ø " +
      schnitt(zeitenGeschaut);
    kacheln.push(liegezeit);
    const laengste = zeitenNochDrin.length ? Math.max(...zeitenNochDrin) : 0;
    kacheln.push(
      statKachel(
        laengste ? statSpanne(laengste) : "–",
        "Liegt am längsten in " + LISTEN[name].symbol,
        laengste
          ? liste[zeitenNochDrin.indexOf(laengste)].titel
          : "",
      ),
    );
  }
  abschnitt.insertBefore(statKachelReihe(kacheln), raster);

  const karte = statKarte(
    "Archiv-Fortschritt",
    "Gesehene Videos pro Archiv-Kanal",
    true,
  );
  if (beispielListen) {
    karte.append(statLeer("Zeigt immer deine echten Archiv-Kanäle."));
  }
  const archivGesehen = archivGesehenLaden();
  let etwas = false;
  for (const handle of ARCHIV_KANAELE) {
    const cache = archivCacheLesen(handle);
    const info = JSON.parse(localStorage.getItem("kanal_" + handle) || "null");
    const name = info ? info.name : handle;
    if (!cache) {
      karte.append(
        statElement("p", "stat-leer", name + ": noch nicht geöffnet"),
      );
      continue;
    }
    const eintrag = KANAELE.find((k) => k.handle === handle) || {
      handle: handle,
    };
    const videos = cache.videos.filter((v) => {
      v.kanalEintrag = eintrag;
      return videoPasst(v);
    });
    const gesehen = videos.filter(
      (v) => archivGesehen[v.id] !== undefined,
    ).length;
    karte.append(
      statFortschritt(
        name,
        gesehen,
        videos.length,
        statThemaFarbe(statThema(handle)),
      ),
    );
    etwas = true;
  }
  if (!etwas && ARCHIV_KANAELE.length === 0) {
    karte.append(statLeer());
  }
  raster.append(karte);
  return abschnitt;
}

// 8. Rekorde
function statRekordeAbschnitt(verlauf, geschaut, verlaufAlle) {
  const { abschnitt } = statAbschnitt("Rekorde im Zeitraum");

  const proTag = {};
  const videosProTag = {};
  for (const e of verlauf) {
    const tag = statTagesbeginn(e.start);
    proTag[tag] = (proTag[tag] || 0) + e.gespielt;
  }
  for (const e of geschaut) {
    const tag = statTagesbeginn(e.start);
    videosProTag[tag] = (videosProTag[tag] || 0) + 1;
  }
  const besterTag = Object.keys(proTag).sort(
    (a, b) => proTag[b] - proTag[a],
  )[0];
  const meisteVideos = Object.keys(videosProTag).sort(
    (a, b) => videosProTag[b] - videosProTag[a],
  )[0];
  const laengstes = geschaut.slice().sort((a, b) => b.sek - a.sek)[0];
  const laengsteSitzung = verlauf
    .slice()
    .sort((a, b) => b.gespielt - a.gespielt)[0];
  const schnellstes = geschaut
    .filter(statUploadZaehlt)
    .sort((a, b) => a.start - a.hochgeladen - (b.start - b.hochgeladen))[0];
  const spaetestes = verlauf
    .slice()
    .sort(
      (a, b) =>
        ((new Date(b.start).getHours() + 20) % 24) -
        ((new Date(a.start).getHours() + 20) % 24),
    )[0];
  const kanaele = statProKanal(verlauf, geschaut, []);
  const liebling = Object.values(kanaele).sort(
    (a, b) => b.watchtime - a.watchtime,
  )[0];
  const serien = statSerien(verlaufAlle);

  const kacheln = [
    statKachel(
      besterTag ? statDauer(proTag[besterTag]) : "–",
      "Meiste Watchtime an einem Tag",
      besterTag ? statDatum(Number(besterTag)) : "",
    ),
    statKachel(
      meisteVideos ? String(videosProTag[meisteVideos]) : "–",
      "Meiste Videos an einem Tag",
      meisteVideos ? statDatum(Number(meisteVideos)) : "",
    ),
    statKachel(
      laengstes ? statDauer(laengstes.sek) : "–",
      "Längstes geschautes Video",
      laengstes ? laengstes.titel : "",
    ),
    statKachel(
      laengsteSitzung ? statDauer(laengsteSitzung.gespielt) : "–",
      "Längste Zeit an einem Video",
      laengsteSitzung ? laengsteSitzung.titel : "",
    ),
    statKachel(
      schnellstes
        ? statSpanne(schnellstes.start - schnellstes.hochgeladen)
        : "–",
      "Am schnellsten nach dem Upload",
      schnellstes ? schnellstes.titel : "",
    ),
    statKachel(
      spaetestes
        ? statUhrzeit(spaetestes.start).split(" ").pop() + " Uhr"
        : "–",
      "Spätestes Schauen",
      spaetestes ? spaetestes.titel : "",
    ),
    statKachel(
      liebling && liebling.watchtime > 0 ? liebling.name : "–",
      "Lieblingskanal",
      liebling && liebling.watchtime > 0 ? statDauer(liebling.watchtime) : "",
    ),
    statKachel(statTage(serien.laengste), "Längste Serie (insgesamt)"),
  ];
  abschnitt.append(statKachelReihe(kacheln));
  return abschnitt;
}

// 9. Verlauf: die letzten Videos
function statVerlaufAbschnitt(verlauf) {
  const { abschnitt, raster } = statAbschnitt("Verlauf");
  const karte = statKarte(
    "Zuletzt",
    "Alle Einträge im Zeitraum, neueste oben",
    true,
  );
  karte.append(
    statTabelle(
      [
        "Wann",
        "Video",
        "Kanal",
        "Videolänge",
        "Geschaut",
        "Tempo",
        "Wie",
        "Gerät",
      ],
      verlauf
        .slice()
        .sort((a, b) => b.start - a.start)
        .map((e) => [
          // Eingerechnete Abbrüche mit löschen, sonst tauchen sie einzeln auf
          statLoeschZelle(e, e.titel, [
            "yt_" + e.id + "_" + e.start,
            ...(e.zusammengefasst || []).map((s) => "yt_" + s),
          ]),
          e.titel,
          e.kanal,
          statDauer(e.sek),
          statDauer(e.gespielt),
          e.gespielt > 0 && e.art !== "extern"
            ? (e.inhalt / e.gespielt).toFixed(2).replace(".", ",") + "x"
            : "–",
          statWieZelle(e),
          statGeraetZelle(e),
        ]),
    ),
  );
  raster.append(karte);
  return abschnitt;
}

// 10. Über die Daten
function statDatenAbschnitt(verlaufAlle, startseiteAlle) {
  const { abschnitt } = statAbschnitt("Über die Daten");
  const anfaenge = verlaufAlle
    .map((e) => e.start)
    .concat(startseiteAlle.map((e) => e.erstmals));
  const text = statElement(
    "p",
    "stat-leer",
    (anfaenge.length
      ? "Wird mitgeschrieben seit " + statDatum(Math.min(...anfaenge)) + ". "
      : "") +
      verlaufAlle.length +
      " Verlauf-Einträge, " +
      startseiteAlle.length +
      " Startseiten-Videos. Die Daten liegen nur in diesem Browser und (wenn verbunden) in deinem versteckten Google-Drive-App-Ordner.",
  );
  const knopf = statElement(
    "button",
    "archiv-knopf",
    "⬇ Daten als Datei herunterladen",
  );
  knopf.addEventListener("click", () => {
    const datei = new Blob(
      [
        JSON.stringify(
          {
            verlauf: verlaufAlle,
            startseite: statBeispiel
              ? statBeispiel.startseite
              : statStartseiteLaden(),
          },
          null,
          1,
        ),
      ],
      { type: "application/json" },
    );
    if (inDerApp) {
      datei.text().then((inhalt) =>
        window.FokusApp.postMessage(
          JSON.stringify({
            aktion: "datei",
            name: "fokus-tube-statistik.json",
            text: inhalt,
          }),
        ),
      );
      return;
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(datei);
    link.download = "fokus-tube-statistik.json";
    link.click();
    URL.revokeObjectURL(link.href);
  });
  abschnitt.append(text, knopf);
  return abschnitt;
}

// --- Beispieldaten (nur zum Ausprobieren, nichts wird gespeichert) ---

// null = echte Daten. Sonst { profil, verlauf, startseite, listen }
let statBeispiel = null;

const STAT_BEISPIEL_PROFILE = {
  normal: {
    text: "Durchschnitt",
    tage: 100,
    schauLust: 0.45, // wie gern Videos von der Startseite geschaut werden
    listenLust: 0.12,
    pausenTage: 0.12, // Anteil Tage ganz ohne Schauen
    tempo: [1, 1.25, 1.5, 1.5, 1.75, 2],
    spulen: 0.6, // Vorspul-Sprünge pro 10 Min. Video
    abbrechen: 0.12,
    spaeterLust: 0.6, // wie oft Videos aus 📌/🕒 später geschaut werden
    archiv: 0.15, // Archiv-Videos pro Tag im Schnitt
    geraete: { standpc: 0.35, laptop: 0.2, handy: 0.45 },
  },
  viel: {
    text: "Vielschauer",
    tage: 100,
    schauLust: 0.95,
    listenLust: 0.03,
    pausenTage: 0,
    tempo: [1.75, 2, 2, 2],
    spulen: 2.5,
    abbrechen: 0.04,
    spaeterLust: 0.85,
    archiv: 2.5,
    geraete: { standpc: 0.7, laptop: 0.05, handy: 0.25 },
  },
  wenig: {
    text: "Wenig Zeit",
    tage: 100,
    schauLust: 0.1,
    listenLust: 0.4,
    pausenTage: 0.55,
    tempo: [1, 1, 1, 1.25],
    spulen: 0.1,
    abbrechen: 0.4,
    spaeterLust: 0.2,
    archiv: 0.02,
    geraete: { standpc: 0.05, laptop: 0.25, handy: 0.7 },
  },
};

// Zufall mit Startwert: gleiche Zahl = gleiche Beispieldaten
function statZufall(startwert) {
  let a = startwert >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function statBeispielBauen(profilName, startwert) {
  const p = STAT_BEISPIEL_PROFILE[profilName];
  const zufall = statZufall(startwert);
  const zwischen = (a, b) => a + zufall() * (b - a);
  const eins = (liste) => liste[Math.floor(zufall() * liste.length)];
  const jetzt = Date.now();
  const anfang = jetzt - p.tage * TAG_MS;

  // Tage ohne Schauen (Urlaub, viel los …)
  const pausen = new Set();
  for (let t = 0; t < p.tage; t++) {
    if (zufall() < p.pausenTage) {
      pausen.add(statTagSchluessel(jetzt - t * TAG_MS));
    }
  }

  // Wann geschaut wird: meist abends, am Wochenende auch tagsüber
  const uhrzeitWaehlen = (tagMs) => {
    const wochenende = statWochentag(tagMs) >= 5;
    const stunden = wochenende
      ? [10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]
      : [7, 12, 13, 17, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 0];
    const stunde = eins(stunden);
    return statTagesbeginn(tagMs) + (stunde + zufall()) * 60 * 60 * 1000;
  };
  // Nächster Zeitpunkt ab "ab", an dem geschaut werden kann
  const schauZeit = (ab) => {
    for (let versuch = 0; versuch < 20; versuch++) {
      const tag = ab + versuch * TAG_MS;
      if (pausen.has(statTagSchluessel(tag))) {
        continue;
      }
      const zeit = uhrzeitWaehlen(tag);
      if (zeit > ab && zeit < jetzt) {
        return zeit;
      }
    }
    return null;
  };
  const geraetWaehlen = (zeit) => {
    const stunde = new Date(zeit).getHours();
    const g = Object.assign({}, p.geraete);
    if (stunde >= 22 || stunde < 6) {
      g.handy *= 2.5; // spät abends eher im Bett
    }
    let summe = 0;
    for (const k in g) summe += g[k];
    let r = zufall() * summe;
    for (const k in g) {
      r -= g[k];
      if (r <= 0) return k;
    }
    return "handy";
  };

  // Kanäle mit Eigenschaften
  const laengeNachThema = {
    Sport: [6, 15],
    Wissen: [8, 25],
    "Bastel-Stuff": [12, 28],
    Unterhaltung: [8, 45],
    Filme: [15, 70],
    Sonstiges: [5, 30],
  };
  // Nur abonnierte Kanäle (KANAELE) und Archiv-Kanäle
  const handles = new Set(KANAELE.map((k) => k.handle).concat(ARCHIV_KANAELE));
  const kanaele = [...handles].map((handle) => {
    const info = JSON.parse(localStorage.getItem("kanal_" + handle) || "null");
    const eintrag = KANAELE.find((k) => k.handle === handle);
    const thema = statThema(handle);
    return {
      handle: handle,
      name: info ? info.name : handle.replace("@", ""),
      thema: thema,
      extern: eintrag ? eintrag.extern === true : false,
      proWoche: zufall() < 0.15 ? zwischen(1.5, 5) : zwischen(0.1, 1),
      laenge: laengeNachThema[thema] || laengeNachThema.Sonstiges,
      lust: Math.min(1, p.schauLust * zwischen(0.3, 1.7)),
      tempo: eins(p.tempo),
    };
  });

  const verlauf = [];
  const startseite = {};
  const listen = { merkliste: [], watchLater: [] };
  let nr = 0;

  // Ein Abspielen im Player
  const sitzung = (video, kanal, start, art, anteil, quelle, extra) => {
    const sek = video.sek;
    const tempo = kanal.tempo === 1 && zufall() < 0.15 ? 1.25 : kanal.tempo;
    // Gedrückt gehaltenes 2x: manchmal ein paar Prozent schneller
    const echtTempo = zufall() < 0.2 ? Math.min(tempo * 1.08, 2) : tempo;
    const vor = Math.round((sek / 600) * p.spulen * zwischen(0, 2));
    const vorSek = vor * eins([5, 10, 10, 10, 20, 30]);
    const inhalt = Math.max(sek * anteil - vorSek, 5);
    const gespielt = inhalt / echtTempo;
    const zurueck = zufall() < 0.25 ? Math.ceil(zwischen(0, 3)) : 0;
    verlauf.push(
      Object.assign(
        {
          id: video.id,
          titel: video.titel,
          kanal: kanal.name,
          handle: kanal.handle,
          thema: kanal.thema,
          sek: sek,
          hochgeladen: video.hochgeladen,
          hinzugefuegt: null,
          quelle: quelle,
          geraet: geraetWaehlen(start),
          start: start,
          ende: Math.min(start + gespielt * 1000, jetzt),
          gespielt: gespielt,
          inhalt: inhalt,
          position: art === "ende" ? sek : Math.round(sek * anteil),
          vor: vor,
          vorSek: vorSek,
          zurueck: zurueck,
          zurueckSek: zurueck * 10,
          tempo: tempo,
          art: art,
          fertig: art !== "abgebrochen",
        },
        extra || {},
      ),
    );
  };
  const extern = (video, kanal, start) => {
    verlauf.push({
      id: video.id,
      titel: video.titel,
      kanal: kanal.name,
      handle: kanal.handle,
      thema: kanal.thema,
      sek: video.sek,
      hochgeladen: video.hochgeladen,
      hinzugefuegt: null,
      quelle: "home",
      geraet: geraetWaehlen(start),
      start: start,
      ende: start,
      gespielt: video.sek,
      inhalt: video.sek,
      position: video.sek,
      vor: 0,
      vorSek: 0,
      zurueck: 0,
      zurueckSek: 0,
      tempo: 1,
      art: "extern",
      fertig: true,
    });
  };
  // Geschaut: bis zum Schluss oder mit ✓
  const schauen = (video, kanal, start, quelle, extra) => {
    if (kanal.extern) {
      extern(video, kanal, start);
      return;
    }
    if (zufall() < 0.5) {
      sitzung(video, kanal, start, "ende", 1, quelle, extra);
    } else {
      sitzung(video, kanal, start, "knopf", zwischen(0.8, 1), quelle, extra);
    }
  };

  // Uploads der abonnierten Kanäle -> Startseite
  const abonniert = new Set(KANAELE.map((k) => k.handle));
  for (const kanal of kanaele.filter((k) => abonniert.has(k.handle))) {
    const anzahl = Math.round(
      ((kanal.proWoche * p.tage) / 7) * zwischen(0.7, 1.3),
    );
    for (let i = 0; i < anzahl; i++) {
      nr++;
      const hochgeladen = zwischen(anfang, jetzt);
      const video = {
        id: "beispiel" + nr,
        titel: kanal.name + ": Beispielvideo " + nr,
        sek: Math.round(zwischen(kanal.laenge[0], kanal.laenge[1]) * 60),
        hochgeladen: hochgeladen,
      };
      const eintrag = {
        titel: video.titel,
        kanal: kanal.name,
        handle: kanal.handle,
        thema: kanal.thema,
        sek: video.sek,
        hochgeladen: hochgeladen,
        erstmals: hochgeladen + zwischen(0.2, 6) * 60 * 60 * 1000,
        zuletzt: jetzt,
        ende: null,
        endeAm: null,
      };
      if (eintrag.erstmals > jetzt) {
        continue; // noch nicht gesehen, dass es da ist
      }
      startseite[video.id] = eintrag;
      const ablauf = hochgeladen + TAGE_ZURUECK * TAG_MS;
      const r = zufall();
      // Lange Videos werden seltener sofort geschaut
      const lust = kanal.lust * (video.sek > 2400 ? 0.6 : 1);
      const zeit = schauZeit(
        eintrag.erstmals + zwischen(0, 3) * TAG_MS * (1 - lust),
      );

      if (r < lust && zeit && zeit < ablauf) {
        // Erst angefangen, später weiter (wird wie im echten Verlauf
        // zusammengefasst)
        if (!kanal.extern && zufall() < p.abbrechen) {
          const anteil = zwischen(0.1, 0.5);
          sitzung(video, kanal, zeit, "abgebrochen", anteil, "home");
          const weiter = schauZeit(zeit + zwischen(1, 150) * 60 * 60 * 1000);
          if (weiter && weiter < ablauf) {
            schauen(video, kanal, weiter, "home");
            eintrag.ende = "gesehen";
            eintrag.endeAm = weiter;
          }
          continue;
        }
        schauen(video, kanal, zeit, zufall() < 0.2 ? "themen" : "home");
        eintrag.ende = "gesehen";
        eintrag.endeAm = zeit;
      } else if (r < lust + p.listenLust && zeit && zeit < ablauf) {
        const liste = zufall() < 0.6 ? "merkliste" : "watchLater";
        eintrag.ende = liste;
        eintrag.endeAm = zeit;
        const spaeter = schauZeit(zeit + zwischen(0.5, 20) * TAG_MS);
        if (spaeter && zufall() < p.spaeterLust) {
          eintrag.spaeterGesehen = spaeter;
          schauen(video, kanal, spaeter, liste, { hinzugefuegt: zeit });
        } else {
          listen[liste].push({
            id: video.id,
            titel: video.titel,
            kanal: kanal.name,
            datum: new Date(zeit),
            sekunden: video.sek,
          });
        }
      } else if (r < lust + p.listenLust + 0.06 && zeit && zeit < ablauf) {
        // Ohne Schauen abgehakt (✓ auf der Karte)
        sitzung(video, kanal, zeit, "markiert", 0, "home");
        Object.assign(verlauf[verlauf.length - 1], {
          gespielt: 0,
          inhalt: 0,
          position: 0,
          vor: 0,
          vorSek: 0,
          zurueck: 0,
          zurueckSek: 0,
          ende: zeit,
        });
        eintrag.ende = "abgehakt";
        eintrag.endeAm = zeit;
      } else if (ablauf < jetzt) {
        // Mal reingeschaut, dann doch nicht
        if (zufall() < 0.1 && zeit && zeit < ablauf && !kanal.extern) {
          const anteil = zwischen(0.05, 0.4);
          sitzung(video, kanal, zeit, "abgebrochen", anteil, "home");
        }
        eintrag.ende = "verpasst";
        eintrag.endeAm = ablauf;
      }
    }
  }

  // Archiv: alte Videos nebenbei
  const archivVideos = [];
  for (let t = 0; t < p.tage; t++) {
    // z. B. 2,5 pro Tag = 2 sicher, ein drittes mit 50 %
    const anzahl = Math.floor(p.archiv) + (zufall() < p.archiv % 1 ? 1 : 0);
    for (let i = 0; i < anzahl; i++) {
      archivVideos.push(t);
    }
  }
  for (const t of archivVideos) {
    const handle = eins(ARCHIV_KANAELE);
    const kanal = kanaele.find((k) => k.handle === handle);
    const zeit = schauZeit(jetzt - (t + 1) * TAG_MS);
    if (!kanal || !zeit) {
      continue;
    }
    nr++;
    const video = {
      id: "beispiel" + nr,
      titel: kanal.name + ": altes Archiv-Video " + nr,
      sek: Math.round(zwischen(kanal.laenge[0], kanal.laenge[1]) * 60),
      hochgeladen: jetzt - zwischen(200, 3000) * TAG_MS,
    };
    schauen(video, kanal, zeit, "archiv");
  }

  // Per Link in 📌 gelegt (fremde Kanäle)
  for (let i = 0; i < 6; i++) {
    nr++;
    const kanal = {
      handle: "Link",
      name: eins(["Fremdkanal A", "Fremdkanal B", "Doku-Kanal"]),
      thema: "Sonstiges",
      extern: false,
      tempo: eins(p.tempo),
    };
    const rein = zwischen(anfang, jetzt - TAG_MS);
    const video = {
      id: "beispiel" + nr,
      titel: kanal.name + ": Link-Video " + nr,
      sek: Math.round(zwischen(10, 50) * 60),
      hochgeladen: rein - zwischen(1, 400) * TAG_MS,
    };
    const zeit = schauZeit(rein + zwischen(0.2, 15) * TAG_MS);
    if (zeit && zufall() < 0.6) {
      schauen(video, kanal, zeit, "merkliste", { hinzugefuegt: rein });
    } else {
      listen.merkliste.push({
        id: video.id,
        titel: video.titel,
        kanal: kanal.name,
        datum: new Date(rein),
        sekunden: video.sek,
      });
    }
  }

  return {
    profil: profilName,
    startwert: startwert,
    verlauf: statVerlaufZusammenfassen(verlauf),
    startseite: startseite,
    listen: listen,
  };
}

// Leiste oben auf der Statistik-Seite: Beispieldaten an/aus, Profil wählen
function statBeispielLeisteBauen() {
  const reihe = statElement("div", "stat-geraet stat-beispiel-leiste");
  if (!statBeispiel) {
    const knopf = statElement(
      "button",
      "archiv-knopf",
      "🧪 Beispieldaten ansehen",
    );
    knopf.title = "Zeigt erfundene Daten, deine echten bleiben unverändert";
    knopf.addEventListener("click", () => {
      statBeispiel = statBeispielBauen("normal", 1);
      statistikAnzeigen();
    });
    reihe.append(knopf);
    return reihe;
  }
  reihe.classList.add("stat-beispiel-aktiv");
  reihe.append(
    statElement(
      "span",
      "stat-geraet-text",
      "🧪 Beispieldaten (erfunden, nichts wird gespeichert):",
    ),
  );
  for (const name in STAT_BEISPIEL_PROFILE) {
    const knopf = statElement(
      "button",
      "archiv-knopf",
      STAT_BEISPIEL_PROFILE[name].text,
    );
    knopf.classList.toggle("aktiv", statBeispiel.profil === name);
    knopf.addEventListener("click", () => {
      statBeispiel = statBeispielBauen(name, statBeispiel.startwert);
      statistikAnzeigen();
    });
    reihe.append(knopf);
  }
  const wuerfeln = statElement("button", "archiv-knopf", "🎲 Neu würfeln");
  wuerfeln.addEventListener("click", () => {
    statBeispiel = statBeispielBauen(
      statBeispiel.profil,
      Math.floor(Math.random() * 1e9),
    );
    statistikAnzeigen();
  });
  const zurueck = statElement("button", "archiv-knopf", "✕ Meine Daten");
  zurueck.addEventListener("click", () => {
    statBeispiel = null;
    statistikAnzeigen();
  });
  reihe.append(wuerfeln, zurueck);
  return reihe;
}


// --- Öffnen und Schließen ---

function statistikOeffnen() {
  statistikOffen = true;
  document.body.classList.add("statistik-offen");
  document.getElementById("statistik-bereich").hidden = false;
  const statKnopf = document.getElementById("statistik-knopf");
  statKnopf.textContent = "✕";
  statKnopf.title = "Statistik schließen";
  // Läuft ein Video? Anhalten, sonst hört man es, ohne es zu sehen
  if (player !== null && player.pauseVideo) {
    player.pauseVideo();
  }
  statistikAnzeigen();
  window.scrollTo({ top: 0 });
  // Daten vom anderen Gerät holen und dann neu zeichnen
  Promise.all([statistikAbgleichen(), streamingAbgleichen()]).then(() => {
    if (statistikOffen) {
      statistikAnzeigen();
    }
  });
}

function statistikSchliessen() {
  if (!statistikOffen) {
    return;
  }
  statistikOffen = false;
  statBeispiel = null; // beim nächsten Öffnen wieder echte Daten
  document.body.classList.remove("statistik-offen");
  document.getElementById("statistik-bereich").hidden = true;
  const statKnopf = document.getElementById("statistik-knopf");
  statKnopf.textContent = "📊";
  statKnopf.title = "Statistik";
  document.getElementById("stat-tipp").hidden = true;
}

document.getElementById("statistik-knopf").addEventListener("click", () => {
  if (statistikOffen) {
    statistikSchliessen();
  } else {
    statistikOeffnen();
  }
});

// Kleines Infofeld, wenn man mit der Maus über einen Balken fährt
// (am Handy: antippen)
function statTippZeigen(ereignis) {
  const tipp = document.getElementById("stat-tipp");
  const ziel = ereignis.target.closest("[data-tipp]");
  if (!ziel || !statistikOffen) {
    tipp.hidden = true;
    return;
  }
  tipp.textContent = ziel.dataset.tipp;
  tipp.hidden = false;
  const breite = tipp.offsetWidth;
  let links = ereignis.clientX + 14;
  if (links + breite > window.innerWidth - 8) {
    links = Math.max(8, ereignis.clientX - breite - 14);
  }
  tipp.style.left = links + "px";
  tipp.style.top = ereignis.clientY + 14 + "px";
}

const statBereich = document.getElementById("statistik-bereich");
statBereich.addEventListener("pointermove", statTippZeigen);
statBereich.addEventListener("pointerdown", statTippZeigen);
statBereich.addEventListener("pointerleave", () => {
  document.getElementById("stat-tipp").hidden = true;
});
window.addEventListener("scroll", () => {
  document.getElementById("stat-tipp").hidden = true;
});

// ===== 14. STREAMING (Disney+, Netflix, Mediatheken …) =====

// Die Daten schreibt die Handy-App "Fokus-Tube Streaming" nach Drive
// (streaming.json). Fokus-Tube liest sie nur und zeigt sie in der Statistik.
// Die Zeiten vom PC misst die Browser-Erweiterung "Fokus-Tube Streaming (PC)".
// Sie gibt sie an diese Seite, und Fokus-Tube legt sie in streaming-pc.json ab.
// Zwei Dateien, damit sich Handy und PC nie gegenseitig überschreiben.
//   { stand: letzte Übergabe (ms), eintraege: [{ dienst, titel, zusatz,
//     start, ende (ms), gespielt, laenge (Sek.), geraet }] }

const STREAMING_DIENSTE = {
  disney: { name: "Disney+", farbe: "#338ced" },
  netflix: { name: "Netflix", farbe: "#e5484d" },
  prime: { name: "Prime Video", farbe: "#00a888" },
  ard: { name: "ARD Mediathek", farbe: "#9b7bf0" },
  zdf: { name: "ZDFmediathek", farbe: "#e76624" },
  joyn: { name: "Joyn", farbe: "#d28e05" },
  rtl: { name: "RTL+", farbe: "#e24d8b" },
};

function streamingDienst(schluessel) {
  return (
    STREAMING_DIENSTE[schluessel] || { name: schluessel, farbe: "#8a8a8a" }
  );
}

function streamingLesen(name) {
  return JSON.parse(
    localStorage.getItem(name) || '{"stand":0,"eintraege":[]}',
  );
}

// Handy und PC zusammen, ohne Gelöschtes. "stand" ist die letzte Meldung vom Handy.
function streamingLaden() {
  const handy = streamingLesen("streaming");
  const pc = streamingLesen("streamingPc");
  const geloescht = statGeloeschtLaden();
  const eigene = streamingEigeneTitelLaden();
  return {
    stand: handy.stand,
    standPc: pc.stand,
    eintraege: handy.eintraege
      .concat(pc.eintraege)
      .filter((e) => geloescht["st_" + e.dienst + "_" + e.start] === undefined)
      .map((e) => {
        const eigener = eigene[e.dienst + "_" + e.start];
        return eigener && eigener.titel
          ? { ...e, titel: eigener.titel, eigenerTitel: true }
          : { ...e, ...streamingSerieTrennen(e) };
      }),
  };
}

// Serie in den Titel, Folge in den Zusatz. Dann zählt die Statistik alle Folgen
// einer Serie zusammen. Jeder Dienst meldet das etwas anders:
//   "Folge 8 · Staffel 5 | Babylon Berlin", Zusatz "Babylon Berlin" (ARD)
//   "Folge 3", Zusatz "Serie"
//   "Serie: Staffel 1, Folge 3" oder "Serie (S01/E03)"
function streamingSerieTrennen(e) {
  const titel = (e.titel || "").trim();
  const zusatz = (e.zusatz || "").trim();
  const istFolge = /^(Folge|Staffel|Episode|S\d+)\b/i;

  const strich = titel.lastIndexOf(" | ");
  if (strich > 0) {
    const vorn = titel.slice(0, strich);
    const hinten = titel.slice(strich + 3);
    if (hinten === zusatz || istFolge.test(vorn)) {
      return { titel: hinten, zusatz: vorn };
    }
  }
  if (zusatz && istFolge.test(titel) && !istFolge.test(zusatz)) {
    return { titel: zusatz, zusatz: titel };
  }
  const hinten = titel.match(
    /^(.+?)\s*[:,(|·–-]\s*((?:Staffel \d|Folge \d|S\d+\s*[:/.]?\s*E\d).*?)\)?$/i,
  );
  if (hinten) {
    return {
      titel: hinten[1],
      zusatz: hinten[2] + (zusatz ? " · " + zusatz : ""),
    };
  }
  return { titel: titel, zusatz: zusatz };
}

// --- Titel von Hand (✎ im Streaming-Verlauf) ---

// Joyn meldet am Handy keinen Titel. localStorage "streamingTitel" und Drive
// "streaming-titel.json": { Dienst_Start: { titel, am } }, der neueste gilt.
// Eigene Datei, damit Handy-App und Erweiterung ihn nicht überschreiben.
function streamingEigeneTitelLaden() {
  return JSON.parse(localStorage.getItem("streamingTitel") || "{}");
}

function streamingTitelSetzen(e, titel) {
  const eigene = streamingEigeneTitelLaden();
  eigene[e.dienst + "_" + e.start] = { titel: titel.trim(), am: Date.now() };
  localStorage.setItem("streamingTitel", JSON.stringify(eigene));

  const hoehe = window.scrollY; // beim Neuzeichnen an derselben Stelle bleiben
  statistikAnzeigen();
  window.scrollTo({ top: hoehe, behavior: "instant" });
  statistikAbgleichen(); // läuft im Hintergrund, falls mit Google verbunden
}

async function streamingTitelAbgleichen() {
  const ausDrive = await driveLesen("streaming-titel.json", {});
  const zusammen = { ...ausDrive };
  let neuer = false;
  const lokal = streamingEigeneTitelLaden();
  for (const schluessel in lokal) {
    if (!zusammen[schluessel] || lokal[schluessel].am > zusammen[schluessel].am) {
      zusammen[schluessel] = lokal[schluessel];
      neuer = true;
    }
  }
  localStorage.setItem("streamingTitel", JSON.stringify(zusammen));
  if (neuer) {
    await driveSchreiben("streaming-titel.json", zusammen);
  }
}

// Spalte "Titel": Serie oder Film, klein dahinter die Folge. Fehlt der Titel
// (oder ist er von Hand), kommt ein ✎ zum Eintragen dazu.
function streamingTitelZelle(e, bekannte) {
  const zelle = statElement("div", "stat-titel-zelle", streamingTitel(e));
  if (e.zusatz) {
    zelle.append(statElement("span", "stat-folge", " " + e.zusatz));
  }
  const fehlt = streamingTitel(e) === STREAMING_OHNE_TITEL;
  if (statBeispiel || !(fehlt || e.eigenerTitel)) {
    return { element: zelle };
  }
  const stift = statElement("button", "stat-stift", "✎");
  stift.type = "button";
  stift.title = fehlt ? "Titel eintragen" : "Titel ändern";
  stift.setAttribute("aria-label", stift.title);
  stift.addEventListener("click", () => {
    const form = statElement("form", "stat-titel-form");
    const feld = statElement("input", "");
    feld.placeholder = "Serie oder Film";
    feld.setAttribute("aria-label", "Serie oder Film");
    feld.value = fehlt ? "" : e.titel;
    // Schon bekannte Titel vorschlagen, damit alle Folgen gleich heißen
    const liste = statElement("datalist", "");
    liste.id = "stat-titel-liste";
    for (const titel of bekannte) {
      const vorschlag = statElement("option", "");
      vorschlag.value = titel;
      liste.append(vorschlag);
    }
    feld.setAttribute("list", liste.id);
    const fertig = statElement("button", "archiv-knopf", "✓");
    fertig.title = "Speichern";
    fertig.setAttribute("aria-label", "Titel speichern");
    form.append(feld, liste, fertig);
    form.addEventListener("submit", (ereignis) => {
      ereignis.preventDefault();
      streamingTitelSetzen(e, feld.value);
    });
    feld.addEventListener("keydown", (ereignis) => {
      if (ereignis.key === "Escape") {
        form.replaceWith(zelle);
      }
    });
    zelle.replaceWith(form);
    feld.focus();
  });
  zelle.append(stift);
  return { element: zelle };
}

// Fügt PC-Einträge zusammen. Bei doppelten zählt der mit mehr geschauter Zeit.
function streamingPcZusammen(a, b) {
  const alle = new Map();
  for (const e of a.concat(b)) {
    const schluessel = e.dienst + "_" + e.start;
    const bisher = alle.get(schluessel);
    if (bisher === undefined || e.gespielt >= bisher.gespielt) {
      alle.set(schluessel, e);
    }
  }
  return [...alle.values()].sort((x, y) => x.start - y.start);
}

async function streamingAbgleichen() {
  // Frische Zeiten bei der Erweiterung abholen (ohne sie passiert nichts)
  window.postMessage({ typ: "fokus-tube-pc-frage" }, location.origin);
  if (googleZugang === null) {
    return; // nicht verbunden -> nichts zu tun
  }
  try {
    const ausDrive = await driveLesen("streaming.json", null);
    if (ausDrive !== null) {
      localStorage.setItem("streaming", JSON.stringify(ausDrive));
    }
    await streamingPcAbgleichen();
  } catch (problem) {
    console.error("Streaming-Abgleich fehlgeschlagen:", problem);
  }
}

async function streamingPcAbgleichen() {
  const ausDrive = (await driveLesen("streaming-pc.json", null)) || {
    stand: 0,
    eintraege: [],
  };
  // Erst nach dem Laden lesen: Die Erweiterung kann inzwischen geliefert haben
  const lokal = streamingLesen("streamingPc");
  const zusammen = {
    stand: Math.max(ausDrive.stand, lokal.stand),
    eintraege: streamingPcZusammen(ausDrive.eintraege, lokal.eintraege),
  };
  localStorage.setItem("streamingPc", JSON.stringify(zusammen));
  if (
    JSON.stringify(zusammen.eintraege) !== JSON.stringify(ausDrive.eintraege)
  ) {
    await driveSchreiben("streaming-pc.json", zusammen);
  }
}

// Die Erweiterung liefert die Zeiten vom PC
window.addEventListener("message", (e) => {
  if (
    e.source !== window ||
    e.data?.typ !== "fokus-tube-pc" ||
    !Array.isArray(e.data.eintraege)
  ) {
    return;
  }
  const bisher = streamingLesen("streamingPc");
  // Die Erweiterung kennt nur "pc", diese Seite weiß: PC oder Laptop
  const vomPc = e.data.eintraege.map((x) => ({ ...x, geraet: statGeraet() }));
  const eintraege = streamingPcZusammen(bisher.eintraege, vomPc);
  if (JSON.stringify(eintraege) === JSON.stringify(bisher.eintraege)) {
    return; // nichts Neues
  }
  localStorage.setItem(
    "streamingPc",
    JSON.stringify({ stand: Date.now(), eintraege: eintraege }),
  );
  if (googleZugang !== null) {
    streamingPcAbgleichen().catch((problem) =>
      console.error("Streaming-Abgleich fehlgeschlagen:", problem),
    );
  }
  if (statistikOffen) {
    statistikAnzeigen();
  }
});

// Manche Apps melden statt des Titels nur eine interne Nummer
const STREAMING_OHNE_TITEL = "Titel nicht gemeldet";

function streamingTitel(e) {
  const titel = (e.titel || "").trim();
  return titel === "" || /^amzn1\.|^(?=.*\d)[A-Z0-9]{10,}$/.test(titel)
    ? STREAMING_OHNE_TITEL
    : titel;
}

// Erfundene Einträge für die 🧪 Beispieldaten (letzte 100 Tage)
function streamingBeispiel() {
  const zufall = statZufall(7);
  const titel = [
    ["disney", "Beispielserie A", 1500],
    ["disney", "Beispielfilm B", 7200],
    ["netflix", "Beispielserie C", 2700],
    ["ard", "Beispieldoku D", 2640],
    ["zdf", "Beispielkrimi E", 5400],
    ["joyn", "Beispielshow F", 4200],
  ];
  const eintraege = [];
  for (let tag = 100; tag >= 0; tag--) {
    if (zufall() < 0.5) {
      continue;
    }
    const [dienst, name, laenge] = titel[Math.floor(zufall() * titel.length)];
    const start =
      statTagesbeginn(Date.now() - tag * TAG_MS) +
      (18 + zufall() * 4) * 60 * 60 * 1000;
    const gespielt = Math.round(laenge * (0.3 + 0.7 * zufall()));
    if (start + gespielt * 1000 > Date.now()) {
      continue;
    }
    eintraege.push({
      dienst: dienst,
      titel: name,
      start: start,
      ende: start + gespielt * 1000,
      gespielt: gespielt,
      laenge: laenge,
      geraet: "handy",
    });
  }
  return { stand: Date.now(), eintraege: eintraege };
}

function statStreamingAbschnitt(verlauf, grenzen, eimer, eimerText) {
  const { abschnitt, raster } = statAbschnitt("Streaming");
  const daten = statBeispiel ? streamingBeispiel() : streamingLaden();
  const alle = daten.eintraege.filter(
    (e) => statGeraetFilter === "alle" || e.geraet === statGeraetFilter,
  );
  // "Alles" beginnt sonst beim ersten YouTube-Video
  const von = statZeitraum === "alles" ? 0 : grenzen.von;
  const eintraege = alle.filter((e) => e.start >= von);

  if (eintraege.length === 0) {
    const karte = statKarte("Streaming-Dienste", "", true);
    karte.append(
      statLeer(
        daten.stand || daten.standPc
          ? undefined
          : "Noch keine Daten. Sie kommen von der App „Fokus-Tube Streaming“ auf deinem Handy und der Browser-Erweiterung am PC.",
      ),
    );
    raster.append(karte);
    return abschnitt;
  }

  const gesamt = statSumme(eintraege, "gespielt");
  const youtube = statSumme(verlauf, "gespielt");
  // Ø pro Tag seit Beginn der Statistik (oder dem ersten Streaming davor)
  const ersterTag = Math.max(
    von,
    Math.min(
      grenzen.ersterTag,
      statTagesbeginn(Math.min(...alle.map((e) => e.start))),
    ),
  );
  const tage =
    Math.round((statTagesbeginn(Date.now()) - ersterTag) / TAG_MS) + 1;

  // Summen pro Dienst und pro Titel
  const proDienst = new Map();
  const proTitel = new Map();
  for (const e of eintraege) {
    proDienst.set(e.dienst, (proDienst.get(e.dienst) || 0) + e.gespielt);
    const name = streamingTitel(e);
    const schluessel = e.dienst + "|" + name;
    const bisher = proTitel.get(schluessel) || {
      name: name,
      dienst: e.dienst,
      gespielt: 0,
      tage: new Set(),
    };
    bisher.gespielt += e.gespielt;
    bisher.tage.add(statTagSchluessel(e.start));
    proTitel.set(schluessel, bisher);
  }
  const dienste = [...proDienst.keys()].sort(
    (a, b) => proDienst.get(b) - proDienst.get(a),
  );
  const titel = [...proTitel.values()].sort((a, b) => b.gespielt - a.gespielt);

  abschnitt.insertBefore(
    statKachelReihe([
      statKachel(statDauer(gesamt), "Streaming geschaut"),
      statKachel(statDauer(gesamt / tage), "Ø pro Tag", "in " + statTage(tage)),
      statKachel(
        statProzent(gesamt, gesamt + youtube),
        "Anteil Streaming",
        "YouTube: " + statDauer(youtube),
      ),
      statKachel(
        daten.stand ? statUhrzeit(daten.stand) : "–",
        "Letzte Meldung vom Handy",
        daten.standPc ? "PC: " + statUhrzeit(daten.standPc) : undefined,
      ),
    ]),
    raster,
  );

  const zeitKarte = statKarte(
    "Streaming pro " + eimerText,
    "Geschaute Zeit, nach Dienst",
    true,
  );
  zeitKarte.append(
    statSaeulen(
      eimer.map((spalte) => {
        const drin = eintraege.filter(
          (e) => e.start >= spalte.von && e.start < spalte.bis,
        );
        const teile = dienste.map((dienst) => ({
          name: streamingDienst(dienst).name,
          farbe: streamingDienst(dienst).farbe,
          wert: statSumme(
            drin.filter((e) => e.dienst === dienst),
            "gespielt",
          ),
        }));
        return {
          beschriftung: spalte.text,
          teile: teile,
          tipp:
            spalte.lang +
            ": " +
            statDauer(statSumme(teile, "wert")) +
            teile
              .filter((t) => t.wert > 0)
              .map((t) => "\n" + t.name + ": " + statDauer(t.wert))
              .join(""),
        };
      }),
      statDauer,
      60,
    ),
    statLegende(
      dienste.map((dienst) => ({
        text: streamingDienst(dienst).name,
        farbe: streamingDienst(dienst).farbe,
      })),
    ),
  );

  const dienstKarte = statKarte("Zeit pro Dienst", "Geschaute Zeit");
  dienstKarte.append(
    statBalken(
      dienste.map((dienst) => ({
        name: streamingDienst(dienst).name,
        wert: proDienst.get(dienst),
        farbe: streamingDienst(dienst).farbe,
      })),
      statDauer,
    ),
  );

  const titelKarte = statKarte(
    "Zeit pro Serie oder Film",
    "Geschaute Zeit, alle Folgen einer Serie zusammen",
  );
  titelKarte.append(
    statBalken(
      titel.map((t) => ({
        name: t.name,
        wert: t.gespielt,
        farbe: streamingDienst(t.dienst).farbe,
        tipp:
          t.name +
          " (" +
          streamingDienst(t.dienst).name +
          "): " +
          statDauer(t.gespielt) +
          " an " +
          (t.tage.size === 1 ? "1 Tag" : t.tage.size + " Tagen"),
      })),
      statDauer,
    ),
  );

  const bekannteTitel = [...new Set(alle.map(streamingTitel))]
    .filter((name) => name !== STREAMING_OHNE_TITEL)
    .sort((a, b) => a.localeCompare(b, "de"));
  const verlaufKarte = statKarte(
    "Streaming-Verlauf",
    "Alle Einträge im Zeitraum, neueste oben",
    true,
  );
  verlaufKarte.append(
    statTabelle(
      ["Wann", "Titel", "Dienst", "Länge", "Geschaut"],
      eintraege
        .slice()
        .sort((a, b) => b.start - a.start)
        .map((e) => [
          statLoeschZelle(e, streamingTitel(e), [
            "st_" + e.dienst + "_" + e.start,
          ]),
          streamingTitelZelle(e, bekannteTitel),
          streamingDienst(e.dienst).name,
          e.laenge ? statDauer(e.laenge) : "–",
          statDauer(e.gespielt),
        ]),
    ),
  );

  raster.append(zeitKarte, dienstKarte, titelKarte, verlaufKarte);
  return abschnitt;
}

// ===== 15. GESAMT (YouTube und Streaming zusammen) =====

const GESAMT_FARBEN = { youtube: "#e5484d", streaming: "#338ced" };

// verlaufAlle = YouTube-Verlauf, schon nach Gerät gefiltert
function statGesamtAbschnitt(verlaufAlle, startseiteAlle) {
  const { abschnitt, raster } = statAbschnitt("Gesamt");
  const streamingDaten = statBeispiel ? streamingBeispiel() : streamingLaden();
  const streamingAlle = streamingDaten.eintraege.filter(
    (e) => statGeraetFilter === "alle" || e.geraet === statGeraetFilter,
  );
  const alle = verlaufAlle.concat(streamingAlle).filter((e) => e.gespielt > 0);
  if (alle.length === 0) {
    const karte = statKarte("YouTube und Streaming zusammen", "", true);
    karte.append(statLeer());
    raster.append(karte);
    return abschnitt;
  }

  // Eigene Grenzen, damit "Alles" auch beim ersten Streaming-Eintrag anfängt
  const grenzen = statZeitraumGrenzen(
    verlaufAlle.concat(streamingAlle),
    startseiteAlle,
  );
  const eimer = statEimerBauen(grenzen);
  const eimerText =
    grenzen.tage <= 45 ? "Tag" : grenzen.tage <= 400 ? "Woche" : "Monat";
  const imZeitraum = (e) => e.start >= grenzen.von;
  const youtube = verlaufAlle.filter(imZeitraum);
  const streaming = streamingAlle.filter(imZeitraum);
  const eintraege = alle.filter(imZeitraum);
  const gesamt = statSumme(eintraege, "gespielt");

  // Vor dem ersten Eintrag wurde nichts gestreamt (nicht nur nicht gemessen),
  // deshalb zählt der ganze Zeitraum seit Beginn der Statistik
  const streamingSumme = statSumme(streaming, "gespielt");
  const youtubeSumme = gesamt - streamingSumme;
  const mitStreaming = gesamt > 0 && streamingAlle.length > 0;

  const davorVon = grenzen.von - (grenzen.bis - grenzen.von);
  let vergleich = "";
  if (statZeitraum !== "alles" && grenzen.ersterTag <= davorVon) {
    const davor = statSumme(
      alle.filter((e) => e.start >= davorVon && e.start < grenzen.von),
      "gespielt",
    );
    const prozent = davor ? Math.round((gesamt / davor - 1) * 100) : null;
    vergleich =
      prozent === null
        ? "davor: nichts"
        : (prozent > 0
            ? "▲ " + prozent + " % mehr"
            : prozent < 0
              ? "▼ " + -prozent + " % weniger"
              : "= gleich viel") +
          " als davor (" +
          statDauer(davor) +
          ")";
  }

  // Rekorde
  const proTag = {};
  for (const e of eintraege) {
    const tag = statTagesbeginn(e.start);
    proTag[tag] = (proTag[tag] || 0) + e.gespielt;
  }
  const besterTag = Object.keys(proTag).sort(
    (a, b) => proTag[b] - proTag[a],
  )[0];
  const serien = statSerien(alle);

  abschnitt.insertBefore(
    statKachelReihe([
      statKachel(statDauer(gesamt), "Schauzeit gesamt", vergleich),
      statKachel(
        statDauer(gesamt / grenzen.schnittTage),
        "Ø pro Tag, gesamt",
        grenzen.schnittTage < grenzen.tage
          ? "über " + statTage(grenzen.schnittTage) + " mit Daten"
          : "",
      ),
      statKachel(
        mitStreaming ? statProzent(youtubeSumme, gesamt) : "–",
        "Anteil YouTube",
        mitStreaming
          ? statDauer(youtubeSumme)
          : "Noch kein Streaming gemessen",
      ),
      statKachel(
        mitStreaming ? statProzent(streamingSumme, gesamt) : "–",
        "Anteil Streaming",
        mitStreaming
          ? statDauer(streamingSumme)
          : "Noch kein Streaming gemessen",
      ),
      statKachel(
        besterTag ? statDauer(proTag[besterTag]) : "–",
        "Längster Tag im Zeitraum",
        besterTag ? statDatum(Number(besterTag)) : "",
      ),
      statKachel(
        statTage(serien.aktuell),
        "In Folge etwas geschaut",
        "Längste: " + statTage(serien.laengste),
      ),
    ]),
    raster,
  );

  const zeitKarte = statKarte(
    "Schauzeit pro " + eimerText,
    "YouTube und Streaming",
    true,
  );
  const summeIn = (liste, spalte) =>
    statSumme(
      liste.filter((e) => e.start >= spalte.von && e.start < spalte.bis),
      "gespielt",
    );
  zeitKarte.append(
    statSaeulen(
      eimer.map((spalte) => {
        const yt = summeIn(youtube, spalte);
        const st = summeIn(streaming, spalte);
        return {
          beschriftung: spalte.text,
          tipp:
            spalte.lang +
            ": " +
            statDauer(yt + st) +
            (yt ? "\nYouTube: " + statDauer(yt) : "") +
            (st ? "\nStreaming: " + statDauer(st) : ""),
          teile: [
            { wert: yt, farbe: GESAMT_FARBEN.youtube },
            { wert: st, farbe: GESAMT_FARBEN.streaming },
          ],
        };
      }),
      (sek) => Math.round(sek / 60) + " Min.",
      60,
    ),
    statLegende([
      { text: "YouTube", farbe: GESAMT_FARBEN.youtube },
      { text: "Streaming", farbe: GESAMT_FARBEN.streaming },
    ]),
  );

  // Top-Liste: YouTube-Kanäle, Serien und Filme zusammen
  const top = Object.values(statProKanal(youtube, [], [])).map((k) => ({
    name: k.name,
    wert: k.watchtime,
    farbe: GESAMT_FARBEN.youtube,
    woher: "YouTube",
  }));
  const proTitel = new Map();
  for (const e of streaming) {
    const dienst = streamingDienst(e.dienst).name;
    const titel = streamingTitel(e);
    const schluessel = dienst + "|" + titel;
    if (!proTitel.has(schluessel)) {
      proTitel.set(schluessel, {
        name: titel,
        wert: 0,
        farbe: GESAMT_FARBEN.streaming,
        woher: dienst,
      });
    }
    proTitel.get(schluessel).wert += e.gespielt;
  }
  const topKarte = statKarte(
    "Top-Liste",
    "Kanäle, Serien und Filme nach Schauzeit",
    true,
  );
  topKarte.append(
    statBalken(
      top
        .concat([...proTitel.values()])
        .filter((z) => z.wert > 0)
        .sort((a, b) => b.wert - a.wert)
        .map((z) => ({
          name: z.name,
          wert: z.wert,
          farbe: z.farbe,
          tipp: z.name + " (" + z.woher + "): " + statDauer(z.wert),
        })),
      statDauer,
    ),
  );

  // Nach Wochentag und Uhrzeit, wie in "Wann du schaust", aber aufgeteilt
  const aufteilen = (anzahl, platz) => {
    const summen = Array.from({ length: anzahl }, () => ({ yt: 0, st: 0 }));
    for (const e of youtube) {
      summen[platz(e)].yt += e.gespielt;
    }
    for (const e of streaming) {
      summen[platz(e)].st += e.gespielt;
    }
    return summen;
  };
  const geteilteSaeulen = (saeulen) => [
    statSaeulen(
      saeulen.map((s) => ({
        beschriftung: s.text,
        tipp:
          s.tipp +
          (s.yt ? "\nYouTube: " + statDauer(s.yt) : "") +
          (s.st ? "\nStreaming: " + statDauer(s.st) : ""),
        teile: [
          { wert: s.yt, farbe: GESAMT_FARBEN.youtube },
          { wert: s.st, farbe: GESAMT_FARBEN.streaming },
        ],
      })),
      (sek) => Math.round(sek / 60) + " Min.",
      60,
    ),
    statLegende([
      { text: "YouTube", farbe: GESAMT_FARBEN.youtube },
      { text: "Streaming", farbe: GESAMT_FARBEN.streaming },
    ]),
  ];

  // Schnitt pro Wochentag: wie oft kommt er im Zeitraum vor?
  const wieOft = [0, 0, 0, 0, 0, 0, 0];
  for (let t = grenzen.schnittVon; t <= grenzen.bis; t = t + TAG_MS) {
    wieOft[statWochentag(statTagesbeginn(t + TAG_MS / 2))]++;
  }
  const wochentagKarte = statKarte(
    "Nach Wochentag",
    "Ø Schauzeit pro Wochentag im Zeitraum",
  );
  wochentagKarte.append(
    ...geteilteSaeulen(
      aufteilen(7, (e) => statWochentag(e.start)).map((summe, nr) => {
        const mal = Math.max(wieOft[nr], 1);
        return {
          text: WOCHENTAGE[nr],
          tipp:
            WOCHENTAGE[nr] +
            ": Ø " +
            statDauer((summe.yt + summe.st) / mal) +
            " (" +
            wieOft[nr] +
            "× im Zeitraum, zusammen " +
            statDauer(summe.yt + summe.st) +
            ")",
          yt: summe.yt / mal,
          st: summe.st / mal,
        };
      }),
    ),
  );

  const uhrzeitKarte = statKarte(
    "Nach Uhrzeit",
    "Wann ein Video, eine Folge oder ein Film gestartet wurde",
  );
  uhrzeitKarte.append(
    ...geteilteSaeulen(
      aufteilen(24, (e) => new Date(e.start).getHours()).map(
        (summe, stunde) => ({
          text: String(stunde),
          tipp:
            stunde +
            "–" +
            (stunde + 1) +
            " Uhr: " +
            statDauer(summe.yt + summe.st),
          yt: summe.yt,
          st: summe.st,
        }),
      ),
    ),
  );

  const tagStunde = WOCHENTAGE.map(() => new Array(24).fill(0));
  for (const e of eintraege) {
    tagStunde[statWochentag(e.start)][new Date(e.start).getHours()] +=
      e.gespielt;
  }
  const rasterKarte = statKarte(
    "Wann du insgesamt schaust",
    "Wochentag × Uhrzeit, je heller, desto mehr Schauzeit",
    true,
  );
  rasterKarte.append(statRaster(tagStunde, statDauer));

  raster.append(
    zeitKarte,
    topKarte,
    wochentagKarte,
    uhrzeitKarte,
    rasterKarte,
  );
  return abschnitt;
}
