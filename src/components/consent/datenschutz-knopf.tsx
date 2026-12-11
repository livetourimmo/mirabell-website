"use client";

import { useConsent } from "@/components/consent/consent-provider";

/**
 * Dauerhaft sichtbarer Knopf unten rechts: öffnet die Einstellungen, damit
 * sich ein Entscheid (auch ein reflexartiges «Nur notwendige») jederzeit
 * ändern lässt. Ergänzt den Link im Footer.
 *
 * Erscheint erst, wenn entschieden wurde (vorher ist der Banner offen), und
 * nicht, solange die Einstellungen offen sind. Liegt unter Navigation (z-50)
 * und Banner (z-60).
 */
export function DatenschutzKnopf() {
  const { bereit, offen, einstellungenOffen, einstellungenOeffnen } = useConsent();

  if (!bereit || offen || einstellungenOffen) return null;

  return (
    <button
      type="button"
      onClick={einstellungenOeffnen}
      aria-label="Datenschutz-Einstellungen"
      title="Datenschutz-Einstellungen"
      className={
        "fixed z-40 grid h-11 w-11 place-items-center rounded-full print:hidden " +
        "right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] " +
        "border border-border bg-surface text-primary " +
        "shadow-[0_8px_24px_rgba(44,58,66,0.12)] transition-opacity duration-200 hover:opacity-80"
      }
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
        <path
          d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="m8.8 12.2 2.2 2.2 4.2-4.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
