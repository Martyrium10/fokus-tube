// ===== 1. EINSTELLUNGEN =====

// Dein API-Schlüssel aus der Google Cloud Console
const API_SCHLUESSEL = "AIzaSyAlja7QyN3Q3NV3aIukl4mYXGBfA2--nr0";

// Client-ID für den Google-Login (darf öffentlich sein)
const GOOGLE_CLIENT_ID =
  "517234073856-u9pj75tgenbkvuadfdv5ngc94m51rkqb.apps.googleusercontent.com";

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
    // Von welchem Kanal es kommt (wichtig fürs Archiv-Gesehen)
    kanalHandle: video.kanalHandle || video.kanalEintrag.handle,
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
      kanalEintrag: { handle: "Link", extern: !details.status.embeddable },
    };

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
function videoErledigt(video) {
  alsGesehenMarkieren(video.id);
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
  videosAnzeigen(ungesehen);
  return { passende: passende, ungesehen: ungesehen };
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
}

// Spielt ein Video im Player oben auf der Seite ab
function videoAbspielen(video) {
  if (video.kanalEintrag.extern) {
    window.open("https://www.youtube.com/watch?v=" + video.id, "_blank");
    return;
  }
  if (!playerApiBereit) {
    document.getElementById("status").textContent =
      "Der Player lädt noch, bitte gleich noch einmal klicken.";
    return;
  }

  aktuellesVideo = video;
  document.getElementById("player-titel").textContent = video.titel;

  if (player === null) {
    // Erster Klick: Player erstellen
    player = new YT.Player("player", {
      videoId: video.id,
      playerVars: {
        autoplay: 1,
        rel: 0,
        origin: window.location.origin,
      },
      events: {
        onStateChange: playerStatusGeaendert,
      },
    });
  } else {
    // Player gibt es schon: nur das Video wechseln
    player.loadVideoById(video.id);
  }

  // Nach oben zum Player scrollen
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Wird von YouTube aufgerufen, wenn sich der Zustand ändert (Start, Pause, Ende …)
function playerStatusGeaendert(ereignis) {
  // Beim Start eines Videos unser gewähltes Tempo setzen
  // (YouTube setzt es bei einem neuen Video sonst auf 1 zurück)
  if (ereignis.data === YT.PlayerState.PLAYING) {
    if (player.getPlaybackRate() !== gewaehltesTempo) {
      player.setPlaybackRate(gewaehltesTempo);
    }
  }

  if (ereignis.data === YT.PlayerState.ENDED) {
    videoBeendet(aktuellesVideo);
  }
}

// Wird aufgerufen, wenn ein Video fertig ist: am Ende ODER per "Fertig"-Knopf.
// Später kommt hier noch die Google-Tasks-Anzeige dazu.
function videoBeendet(video) {
  if (video === null) {
    return; // nichts zu tun, z. B. bei doppelter Ende-Meldung von YouTube
  }

  aktuellesVideo = null;

  // Player anhalten, damit keine YouTube-Vorschläge erscheinen
  if (player !== null && player.stopVideo) {
    player.stopVideo();
  }

  videoErledigt(video);
  document.getElementById("player-titel").textContent = "✓ " + video.titel;
}

// "Fertig gesehen"-Knopf
function videoVorzeitigFertig() {
  videoBeendet(aktuellesVideo);
}

document
  .getElementById("fertig-knopf")
  .addEventListener("click", videoVorzeitigFertig);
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

// ===== 9. ZWISCHENSPEICHER (Cache) =====

const CACHE_MINUTEN = 30;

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
async function alleVideosHolen(neuLaden) {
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

  // Nur die normale Liste zwischenspeichern, nicht die einmalige 10-Tage-Liste
  if (alleVideos.length > 0 && tageAktuell === TAGE_ZURUECK) {
    cacheSchreiben(alleVideos);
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
  allesAbgleichen(); // gleicht alles mit Drive ab und baut die Liste neu auf
}

// Merkt sich den Zugang (auch im localStorage) und stellt den Ablauf-Timer
function googleZugangSetzen(token, bis) {
  googleZugang = token;
  localStorage.setItem("googleZugang", JSON.stringify({ token: token, bis: bis }));
  googleKnopfZeigen();

  // 2 Minuten vor dem Ablaufen still abmelden, damit kein Abgleich
  // mit einem abgelaufenen Zugang scheitert
  clearTimeout(googleAblaufTimer);
  googleAblaufTimer = setTimeout(
    googleZugangVergessen,
    bis - Date.now() - 2 * 60 * 1000,
  );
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
  const text = localStorage.getItem("googleZugang");
  if (text) {
    const gespeichert = JSON.parse(text);
    if (gespeichert.bis - Date.now() > 2 * 60 * 1000) {
      googleZugangSetzen(gespeichert.token, gespeichert.bis);
      console.log("Google-Zugang vom letzten Mal übernommen.");
      return;
    }
  }
  googleZugangVergessen();
}

// Text und Farbe des Google-Knopfs
function googleKnopfZeigen() {
  const knopf = document.getElementById("google-knopf");
  if (googleZugang !== null) {
    knopf.textContent = "☁ Verbunden";
    knopf.classList.add("verbunden");
  } else if (localStorage.getItem("googleWarVerbunden")) {
    knopf.textContent = "☁ Neu verbinden";
    knopf.classList.remove("verbunden");
  } else {
    knopf.textContent = "☁ Mit Google verbinden";
    knopf.classList.remove("verbunden");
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

document.getElementById("google-knopf").addEventListener("click", () => {
  if (googleZugang !== null) {
    allesAbgleichen(); // schon verbunden -> nur abgleichen
  } else {
    mitGoogleVerbinden();
  }
});

googleZugangLaden();

// ===== 10b. GOOGLE DRIVE (versteckter App-Ordner) =====

// Dateiname -> ID der Datei in Drive. Dauerhaft gemerkt, damit nicht
// bei jedem Abgleich erst gesucht werden muss.
let driveDateiIds = JSON.parse(localStorage.getItem("driveDateiIds") || "{}");

// Schickt eine Anfrage an Google Drive, mit unserem Zugangs-Token
async function driveAnfrage(adresse, methode, inhalt) {
  const antwort = await fetch(adresse, {
    method: methode,
    headers: {
      Authorization: "Bearer " + googleZugang,
      "Content-Type": "application/json",
    },
    body: inhalt,
  });

  if (antwort.status === 401) {
    googleVerbindungVerloren();
    throw new Error("Google-Zugang ist abgelaufen");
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
    return leer;
  }
  return JSON.parse(text);
}

// Schreibt eine Datei nach Drive
async function driveSchreiben(name, inhalt) {
  await mitDateiId(name, async (id) => {
    const adresse =
      "https://www.googleapis.com/upload/drive/v3/files/" +
      id +
      "?uploadType=media";
    await driveAnfrage(adresse, "PATCH", JSON.stringify(inhalt));
  });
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
  googleZugangVergessen();
  document.getElementById("fehler").textContent =
    "Google-Zugang abgelaufen. „↻ Aktualisieren“ verbindet neu.";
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
async function allesAbgleichen() {
  if (googleZugang === null) {
    return; // nicht verbunden -> nichts zu tun
  }
  await Promise.all([
    gesehenAbgleichen(),
    listeAbgleichen("merkliste"),
    listeAbgleichen("watchLater"),
    archivGesehenAbgleichen(),
  ]);
  if (listeGeladen) {
    hauptlisteZusammenstellen();
  }
}

async function start(neuLaden, tage = TAGE_ZURUECK) {
  tageAktuell = tage;
  const status = document.getElementById("status");
  const fehler = document.getElementById("fehler");
  status.textContent = "Lade Videos …";
  fehler.textContent = "";
  letzterFehler = null;

  try {
    alteEintraegeAufraeumen();
    // Drive-Abgleich läuft nebenher, die Liste wird danach von selbst neu gebaut
    allesAbgleichen();

    // Beim ersten Laden sofort die zuletzt gespeicherten Videos zeigen,
    // auch wenn sie älter als CACHE_MINUTEN sind. YouTube lädt im Hintergrund.
    if (!listeGeladen) {
      const alteVideos = cacheLesen(true);
      if (alteVideos) {
        kanalVideos = alteVideos.filter(videoPasst);
        listeGeladen = true;
        hauptlisteZusammenstellen();
        status.textContent += " · wird aktualisiert …";
      }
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
      "Keine Verbindung zu YouTube. Bist du online? Dann oben auf „Aktualisieren“ klicken.";
  }
}

// "↻ Aktualisieren" (und "🕘 Letzte 10 Tage"): Ist der Google-Zugang
// abgelaufen, wird im selben Klick still neu verbunden. YouTube lädt
// gleichzeitig, der Drive-Abgleich startet, sobald Google antwortet.
function aktualisieren(tage) {
  if (googleZugang === null && localStorage.getItem("googleWarVerbunden")) {
    mitGoogleVerbinden();
  }
  start(true, tage);
}

document
  .getElementById("neu-laden-knopf")
  .addEventListener("click", () => aktualisieren(TAGE_ZURUECK));

document
  .getElementById("zehn-tage-knopf")
  .addEventListener("click", () => aktualisieren(TAGE_ERWEITERT));
start();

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
