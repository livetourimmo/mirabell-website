"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { disableGoogleAnalytics } from "@/lib/google-analytics";
import { EMBEDS, type EmbedId } from "@/lib/legal";

/**
 * Einwilligungsverwaltung.
 *
 * Grundsatz: Einwilligungspflichtige Embeds werden erst geladen, wenn eine
 * Einwilligung vorliegt. Ausnahme ist das Google-Tag im Einwilligungsmodus
 * (components/google-tag.tsx): Es lädt immer, setzt aber erst nach «Alle
 * akzeptieren» Cookies. Ein Banner, der erst zustimmt, nachdem die Tracker
 * längst geladen sind, wäre wirkungslos — deshalb hängt das Rendern der iframes
 * am Zustand hier und nicht bloss an einem Hinweistext.
 *
 * Nicht jedes eingebettete Element ist einwilligungspflichtig: Was nichts im
 * Browser ablegt und von einem eigenen Auftragsbearbeiter stammt, lädt immer
 * (siehe einwilligungspflichtig in lib/legal.ts). Sonst verschwänden die
 * Wohnungspreise hinter einer Schranke, die niemand freiwillig anklickt.
 *
 * Gespeichert wird ausschliesslich lokal im Browser (localStorage), nicht in
 * einem Cookie: Die Entscheidung muss den Browser nie verlassen.
 */

/** Hochzählen, wenn sich die eingebundenen Dienste ändern — fragt erneut nach. */
const CONSENT_VERSION = 2;
const STORAGE_KEY = "mirabell-consent";
/** Nach dieser Zeit verfällt der Entscheid und der Banner fragt erneut. */
const GUELTIG_TAGE = 365;
/**
 * Freigaben einzelner Inhalte («… laden» im Platzhalter) gelten für den Besuch:
 * im sessionStorage, über alle Unterseiten, bis der Tab geschlossen wird.
 */
const BESUCH_KEY = "mirabell-consent-besuch";

interface StoredConsent {
  version: number;
  externeMedien: boolean;
  zeitpunkt: string;
}

interface ConsentContextValue {
  /** false, solange localStorage noch nicht gelesen wurde (SSR und erster Frame). */
  bereit: boolean;
  /** true, wenn noch nie entschieden wurde — dann zeigt der Banner. */
  offen: boolean;
  externeMedienErlaubt: boolean;
  /** Einzeln freigegebene Embeds ("nur dieses eine laden"), gilt für diesen Besuch (Tab). */
  einzelfreigaben: Set<EmbedId>;
  darfLaden: (id: EmbedId) => boolean;
  alleAkzeptieren: () => void;
  nurNotwendige: () => void;
  einmaligLaden: (id: EmbedId) => void;
  /** Öffnet die Einstellungen erneut, z. B. über den Link im Footer. */
  einstellungenOeffnen: () => void;
  einstellungenOffen: boolean;
  einstellungenSchliessen: () => void;
  zeitpunkt: string | null;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

function lesen(): StoredConsent | null {
  try {
    const roh = window.localStorage.getItem(STORAGE_KEY);
    if (!roh) return null;
    const wert = JSON.parse(roh) as StoredConsent;
    // Bei geänderter Version verfällt die alte Einwilligung bewusst.
    if (wert.version !== CONSENT_VERSION) return null;
    // Älter als GUELTIG_TAGE (oder ohne Zeitpunkt): erneut fragen.
    const alter = Date.now() - new Date(wert.zeitpunkt ?? 0).getTime();
    if (!(alter >= 0 && alter < GUELTIG_TAGE * 24 * 60 * 60 * 1000)) return null;
    return wert;
  } catch {
    // Privater Modus oder blockierter Speicher: wie "noch nicht entschieden"
    // behandeln — im Zweifel wird nichts geladen.
    return null;
  }
}

function besuchLesen(): Set<EmbedId> {
  try {
    const roh = window.sessionStorage.getItem(BESUCH_KEY);
    return new Set(roh ? (JSON.parse(roh) as EmbedId[]) : []);
  } catch {
    return new Set();
  }
}

function besuchSchreiben(ids: Set<EmbedId>) {
  try {
    if (ids.size === 0) window.sessionStorage.removeItem(BESUCH_KEY);
    else window.sessionStorage.setItem(BESUCH_KEY, JSON.stringify([...ids]));
  } catch {
    // Nicht speicherbar: Die Freigabe gilt dann nur für diese Seite.
  }
}

function schreiben(wert: StoredConsent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wert));
  } catch {
    // Nicht speicherbar: Die Entscheidung gilt dann nur für diese Sitzung.
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [bereit, setBereit] = useState(false);
  const [gespeichert, setGespeichert] = useState<StoredConsent | null>(null);
  const [einzelfreigaben, setEinzelfreigaben] = useState<Set<EmbedId>>(new Set());
  const [einstellungenOffen, setEinstellungenOffen] = useState(false);

  useEffect(() => {
    setGespeichert(lesen());
    setEinzelfreigaben(besuchLesen());
    setBereit(true);
  }, []);

  const setzen = useCallback((externeMedien: boolean) => {
    const wert: StoredConsent = {
      version: CONSENT_VERSION,
      externeMedien,
      zeitpunkt: new Date().toISOString(),
    };
    schreiben(wert);
    setGespeichert(wert);
    setEinstellungenOffen(false);
  }, []);

  const alleAkzeptieren = useCallback(() => setzen(true), [setzen]);
  const nurNotwendige = useCallback(() => {
    // Widerruf muss auch die Einzelfreigaben zurücknehmen, sonst bliebe ein
    // bereits geladenes Embed trotz "Nur notwendige" weiter sichtbar.
    // Google Analytics bleibt im Einwilligungsmodus geladen, setzt nach dem
    // Widerruf aber keine Cookies mehr; die vorhandenen werden gelöscht.
    disableGoogleAnalytics();
    setEinzelfreigaben(new Set());
    besuchSchreiben(new Set());
    setzen(false);
  }, [setzen]);

  const einmaligLaden = useCallback((id: EmbedId) => {
    setEinzelfreigaben((vorher) => {
      const neu = new Set(vorher).add(id);
      besuchSchreiben(neu);
      return neu;
    });
  }, []);

  const externeMedienErlaubt = gespeichert?.externeMedien === true;

  const darfLaden = useCallback(
    (id: EmbedId) =>
      !EMBEDS[id].einwilligungspflichtig ||
      externeMedienErlaubt ||
      einzelfreigaben.has(id),
    [externeMedienErlaubt, einzelfreigaben]
  );

  const wert = useMemo<ConsentContextValue>(
    () => ({
      bereit,
      offen: bereit && gespeichert === null,
      externeMedienErlaubt,
      einzelfreigaben,
      darfLaden,
      alleAkzeptieren,
      nurNotwendige,
      einmaligLaden,
      einstellungenOeffnen: () => setEinstellungenOffen(true),
      einstellungenOffen,
      einstellungenSchliessen: () => setEinstellungenOffen(false),
      zeitpunkt: gespeichert?.zeitpunkt ?? null,
    }),
    [
      bereit,
      gespeichert,
      externeMedienErlaubt,
      einzelfreigaben,
      darfLaden,
      alleAkzeptieren,
      nurNotwendige,
      einmaligLaden,
      einstellungenOffen,
    ]
  );

  return <ConsentContext.Provider value={wert}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent muss innerhalb von <ConsentProvider> verwendet werden.");
  return ctx;
}
