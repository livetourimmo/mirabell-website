/**
 * Einzige Quelle für Rechtsangaben und eingebundene Drittdienste.
 *
 * Impressum, Datenschutzerklärung, Cookie-Banner und die Consent-Schranken vor
 * den Embeds lesen alle aus dieser Datei. So kann die Auflistung in der
 * Datenschutzerklärung nicht auseinanderlaufen mit dem, was tatsächlich
 * blockiert bzw. freigegeben wird.
 */

export const VERANTWORTLICHE = {
  name: "Salus Fidelity GmbH",
  strasse: "Einsiedlerstrasse 21",
  plz: "8834",
  ort: "Schindellegi",
  land: "Schweiz",
  telefon: "+41 44 593 96 05",
  telefonHref: "tel:+41445939605",
  email: "info@salusfidelity.ch",
  website: "salusfidelity.ch",
  websiteHref: "https://salusfidelity.ch",
  uid: "CHE-241.330.097",
  handelsregister: "CH-130-4032334-8",
} as const;

export interface Projektbeteiligte {
  rolle: string;
  name: string;
  adresse: readonly string[];
  email?: string;
  /** Ohne Protokoll — wird als sichtbarer Linktext verwendet. */
  domain?: string;
  /** Mit Telefon erscheinen die Kontaktzeilen beschriftet (Telefon, E-Mail, Web). */
  telefon?: string;
  telefonHref?: string;
}

/**
 * Alle Domains wurden vor dem Verlinken geprüft und liefern die erwartete
 * Seite aus. Die Links tragen bewusst kein rel="nofollow": sie sollen als
 * echte Partnerverweise zählen. rel="noopener" bleibt aus Sicherheitsgründen.
 */
export const PROJEKTBETEILIGTE: readonly Projektbeteiligte[] = [
  {
    rolle: "Bauherrschaft & Realisation",
    name: "Salus Fidelity GmbH",
    adresse: ["Einsiedlerstrasse 21", "8834 Schindellegi"],
    email: "info@salusfidelity.ch",
    domain: "salusfidelity.ch",
  },
  {
    rolle: "Verkauf & Beratung",
    name: "Keller ImmoVermarktung GmbH",
    adresse: ["Lindenstrasse 35", "8738 Uetliburg"],
    email: "info@keller-immovermarktung.ch",
    domain: "keller-immovermarktung.ch",
  },
  {
    rolle: "Architektur",
    name: "Hasler Limacher Architekten GmbH",
    adresse: ["Werner-Kälin-Strasse 3", "8840 Einsiedeln"],
    email: "info@hasler-limacher.ch",
    domain: "hasler-limacher.ch",
  },
  {
    rolle: "Baumanagement",
    name: "Lienert Partner AG",
    adresse: ["Mühlestrasse 3", "8840 Einsiedeln"],
    domain: "lienert-partner.ch",
  },
  {
    rolle: "Konzept & Realisierung Website",
    name: "liveTour Immobilienmarketing GmbH",
    adresse: ["Wellhauserweg 41a", "8500 Frauenfeld", "Schweiz"],
    telefon: "071 575 23 17",
    telefonHref: "tel:+41715752317",
    email: "info@livetour.ch",
    domain: "www.livetour.ch",
  },
] as const;

/* ========================================================================== */
/* Auftragsbearbeiter — laufen ohne Einwilligung, weil für den Betrieb nötig   */
/* ========================================================================== */

export const AUFTRAGSBEARBEITER = [
  {
    name: "Vercel Inc.",
    sitz: "Vereinigte Staaten",
    zweck:
      "Hosting und Auslieferung der Website. Die Auslieferung erfolgt über den Standort Frankfurt (fra1); die Serverfunktion für das Kontaktformular wird ebenfalls in Frankfurt ausgeführt.",
    daten: "IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser- und Gerätekennung (Server-Logs)",
    datenschutz: "https://vercel.com/legal/privacy-policy",
  },
  {
    name: "Resend (Plus Five Five, Inc.)",
    sitz: "Vereinigte Staaten",
    zweck: "Technischer Versand der E-Mail, die aus dem Kontaktformular erzeugt wird.",
    daten: "Alle im Kontaktformular eingegebenen Angaben sowie Absender- und Empfängeradresse",
    datenschutz: "https://resend.com/legal/privacy-policy",
  },
  {
    name: "liveTour Immobilienmarketing GmbH",
    sitz: "Schweiz",
    zweck:
      "Technische Umsetzung, Betrieb und Wartung der Website. Anfragen aus dem Kontaktformular werden nicht an liveTour übermittelt.",
    daten:
      "Zugriff auf die Server-Logs im Rahmen von Betrieb, Wartung und Fehlersuche",
    datenschutz: "https://www.livetour.ch",
  },
] as const;

/**
 * Gemeinsam verantwortliche Stelle für die Anfragen aus dem Kontaktformular
 * (Art. 26 DSGVO). Die E-Mail-Adresse muss mit der Umgebungsvariablen
 * CONTACT_TO_EMAIL übereinstimmen — sonst behauptet die Datenschutzerklärung
 * einen anderen Empfänger als den, an den die E-Mail tatsächlich geht.
 */
export const MITVERANTWORTLICHE = {
  name: "Keller ImmoVermarktung GmbH",
  rolle: "Vermarktung, Beratung und Verkauf",
  strasse: "Lindenstrasse 35",
  plzOrt: "8738 Uetliburg",
  land: "Schweiz",
  email: "info@keller-immovermarktung.ch",
  telefon: "058 101 22 33",
  telefonHref: "tel:+41581012233",
} as const;

/**
 * Das «Wesentliche der Vereinbarung» nach Art. 26 Abs. 2 DSGVO. Muss betroffenen
 * Personen zugänglich sein, deshalb wird es in der Datenschutzerklärung
 * ausgegeben und nicht bloss intern dokumentiert.
 */
export const GEMEINSAME_VERANTWORTUNG = [
  {
    wer: VERANTWORTLICHE.name,
    was: "Betreibt die Website, stellt das Kontaktformular bereit und verantwortet die technische Sicherheit sowie die Übermittlung der Anfrage. Erfüllt die Informationspflicht mit dieser Datenschutzerklärung.",
  },
  {
    wer: "Keller ImmoVermarktung GmbH",
    was: "Bearbeitet die eingegangene Anfrage inhaltlich, nimmt Kontakt auf und betreut Interessentinnen und Interessenten im Beratungs- und Verkaufsprozess.",
  },
  {
    wer: "Beide gemeinsam",
    was: "Haben festgelegt, dass Auskunfts-, Berichtigungs- und Löschbegehren bei beiden Stellen geltend gemacht werden können und intern an die jeweils zuständige Stelle weitergeleitet werden. Unabhängig davon bleibt jede Stelle für die Sicherheit der bei ihr bearbeiteten Daten selbst verantwortlich.",
  },
] as const;

/* ========================================================================== */
/* Einwilligungspflichtige Embeds                                             */
/* ========================================================================== */

export type EmbedId = "navigator" | "rundgang" | "karte";

export interface EmbedDienst {
  id: EmbedId;
  /** Bezeichnung im Banner, in den Einstellungen und in der Datenschutzerklärung. */
  titel: string;
  anbieter: string;
  sitz: string;
  /** Host, der beim Laden kontaktiert wird. */
  host: string;
  zweck: string;
  /** Was der Dienst nachweislich nachlädt — im August 2026 im Browser geprüft. */
  drittdienste: string;
  setztCookies: boolean;
  datenschutz: string;
  /**
   * Ob das Embed erst nach einer Einwilligung geladen werden darf.
   *
   * Einwilligung braucht es dort, wo etwas auf dem Gerät gespeichert wird oder
   * Dienste Dritter nachgeladen werden. Ein Embed, das nichts ablegt und von
   * einem unserer eigenen Auftragsbearbeiter stammt, fällt nicht darunter — es
   * bleibt sichtbar, auch wenn nur das Notwendige erlaubt wurde.
   */
  einwilligungspflichtig: boolean;
  /** Warum ohne Einwilligung geladen wird. Nur bei einwilligungspflichtig: false. */
  begruendung?: string;
  /**
   * Vorschau der Klick-zum-Laden-Schranke. Ein echtes Bild statt einer leeren
   * Box: Nur so ist erkennbar, was sich hinter der Sperre verbirgt — sonst
   * klickt niemand, der nicht ohnehin weiss, was dort steht.
   */
  vorschau?: { src: string; alt: string };
  /** Beschriftung des Buttons, der das Embed lädt. */
  aktion?: string;
}

export const EMBEDS: Record<EmbedId, EmbedDienst> = {
  navigator: {
    id: "navigator",
    titel: "Immobiliennavigator",
    anbieter: "liveTour Immobilienmarketing GmbH",
    sitz: "Schweiz",
    host: "lvt-gamma.vercel.app",
    zweck:
      "Interaktive Übersicht der 13 Wohnungen mit Gebäudeansicht, Filter und Detailangaben.",
    drittdienste:
      "Lädt keine Werbe- oder Analysedienste nach. Die Daten stammen aus einer Datenbank im EU-Raum (Irland).",
    setztCookies: false,
    datenschutz: "https://www.livetour.ch",
    // Ohne Einwilligung: liveTour betreibt diese Website ohnehin als
    // Auftragsbearbeiter, der Navigator speichert nichts im Browser und lädt
    // keine fremden Dienste nach. Die Preise dürfen deshalb nicht hinter einer
    // Einwilligungsschranke verschwinden — sie sind der Kern des Angebots.
    einwilligungspflichtig: false,
    begruendung:
      "Der Navigator stammt von liveTour, die diese Website ohnehin in unserem Auftrag technisch betreibt. Er speichert nichts auf Ihrem Gerät, bindet keine Analyse- oder Werbedienste ein und übermittelt keine Daten in Drittstaaten. Er wird deshalb immer angezeigt — auch dann, wenn Sie nur die notwendigen Funktionen erlauben.",
  },
  rundgang: {
    id: "rundgang",
    titel: "Virtueller Rundgang (360°)",
    anbieter: "CloudPano LLC",
    sitz: "Vereinigte Staaten",
    host: "app.cloudpano.com",
    zweck: "360°-Begehung der Musterwohnung.",
    drittdienste:
      "Bindet beim Laden zusätzlich Google Tag Manager, Google Analytics, DoubleClick (Google-Werbenetzwerk), den Facebook-Pixel (Meta), PostHog, Sentry und Cloudflare-Analysen ein.",
    setztCookies: true,
    datenschutz: "https://www.cloudpano.com/privacy-policy",
    einwilligungspflichtig: true,
    vorschau: {
      src: "/images/innen1.jpg",
      alt: "Offener Wohn- und Kochbereich der Musterwohnung mit Seesicht",
    },
    aktion: "360°-Rundgang starten",
  },
  karte: {
    id: "karte",
    titel: "Interaktive Umgebungskarte",
    // Lagekarte von liveTour (seit 2026-12-02 statt Atlist): gehostet bei Vercel
    // (fra1), Kartenkacheln und Schriften von swisstopo (vectortiles.geo.admin.ch).
    anbieter: "liveTour Immobilienmarketing GmbH",
    sitz: "Schweiz",
    host: "map.livetour.ch",
    zweck: "Karte mit dem Standort von Mirabell und Punkten in der Umgebung.",
    drittdienste:
      "Lädt keine Werbe- oder Analysedienste nach. Die Karte wird beim Aufruf der Seite «Lage» direkt von map.livetour.ch geladen (Hosting Vercel, Serverregion Frankfurt am Main). Die Kartenkacheln kommen vom Bundesamt für Landestopografie swisstopo (vectortiles.geo.admin.ch), die Orte aus OpenStreetMap und vom Bundesamt für Verkehr. Dabei wird technisch die IP-Adresse an Vercel und swisstopo übermittelt; kein Tracking.",
    setztCookies: false,
    datenschutz: "https://www.livetour.ch/datenschutz",
    // Seit 2026-12-02 ohne Einwilligung (Auftrag Kushtrim): keine Cookies, kein Tracking.
    einwilligungspflichtig: false,
    begruendung:
      "Die Lagekarte stammt von liveTour, die diese Website ohnehin in unserem Auftrag technisch betreibt. Sie speichert nichts auf Ihrem Gerät und bindet keine Analyse- oder Werbedienste ein; die Kartenkacheln liefert das Bundesamt für Landestopografie swisstopo. Sie wird deshalb immer angezeigt.",
    vorschau: {
      src: "/images/lage-mirabell.jpg",
      alt: "Blick über Uetliburg Richtung Obersee, der Standort von Mirabell ist markiert",
    },
    aktion: "Interaktive Karte laden",
  },
};

export const EMBED_LISTE = Object.values(EMBEDS);

/** Embeds, die eine Einwilligung brauchen — Banner, Einstellungen, Kapitel 5. */
export const EINWILLIGUNG_EMBEDS = EMBED_LISTE.filter((d) => d.einwilligungspflichtig);

/** Embeds, die ohne Einwilligung laden dürfen — als solche auch auszuweisen. */
export const FREIE_EMBEDS = EMBED_LISTE.filter((d) => !d.einwilligungspflichtig);

/** Datum der letzten inhaltlichen Überarbeitung der Rechtstexte. */
export const STAND = "27. Oktober 2026";

/** Stand der Datenschutzerklärung, wenn nur sie geändert wurde (Impressum behält STAND). */
export const DATENSCHUTZ_STAND = "11. Dezember 2026";
