import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Eyebrow } from "@/components/eyebrow";
import { ConsentEinstellungenLink } from "@/components/consent/consent-settings-link";
import {
  AUFTRAGSBEARBEITER,
  DATENSCHUTZ_STAND,
  EINWILLIGUNG_EMBEDS,
  FREIE_EMBEDS,
  GEMEINSAME_VERANTWORTUNG,
  MITVERANTWORTLICHE,
  VERANTWORTLICHE,
} from "@/lib/legal";

export const metadata = pageMetadata(
  "Datenschutz",
  "Datenschutzerklärung von Mirabell in Uetliburg: Informationen zur Bearbeitung von Personendaten, eingebundenen Diensten und Ihren Rechten.",
  "/datenschutz",
  { noindex: true },
);

export default function DatenschutzPage() {
  return (
    <>
      <Nav overPhoto={false} />
      <main className="flex-1">
        <section className="shell py-section-mobile md:py-section">
          <div className="max-w-3xl">
            <Eyebrow>Rechtliches</Eyebrow>
            <h1 className="mt-3 font-heading text-4xl text-primary md:text-5xl">
              Datenschutzerklärung
            </h1>
            <p className="mt-5 text-foreground-muted">
              Mit dieser Datenschutzerklärung informieren wir darüber, welche Personendaten
              wir im Zusammenhang mit dieser Website zum Neubauprojekt Mirabell bearbeiten
              — wofür, wie, wo und wie lange. Ausserdem informieren wir über die Rechte
              der Personen, deren Daten wir bearbeiten.
            </p>
            <p className="mt-4 text-foreground-muted">
              Wir unterliegen dem schweizerischen Datenschutzrecht, insbesondere dem
              Bundesgesetz über den Datenschutz (DSG) und der Datenschutzverordnung (DSV),
              sowie allenfalls anwendbarem ausländischem Recht wie der
              Datenschutz-Grundverordnung (DSGVO) der Europäischen Union. Die Europäische
              Kommission anerkennt, dass das schweizerische Datenschutzrecht einen
              angemessenen Datenschutz gewährleistet.
            </p>

            <div className="mt-14 flex flex-col gap-12">
              <Abschnitt nummer="1" titel="Verantwortliche Stelle">
                <p>Verantwortlich für die Bearbeitung von Personendaten auf dieser Website ist:</p>
                <p className="mt-4">
                  {VERANTWORTLICHE.name}
                  <br />
                  {VERANTWORTLICHE.strasse}
                  <br />
                  {VERANTWORTLICHE.plz} {VERANTWORTLICHE.ort}
                  <br />
                  {VERANTWORTLICHE.land}
                  <br />
                  <a href={`mailto:${VERANTWORTLICHE.email}`} className="hover:text-primary">
                    {VERANTWORTLICHE.email}
                  </a>
                  <br />
                  <a href={VERANTWORTLICHE.telefonHref} className="hover:text-primary">
                    {VERANTWORTLICHE.telefon}
                  </a>
                </p>
                <p className="mt-4">
                  Für Fragen zum Datenschutz und zur Ausübung Ihrer Rechte wenden Sie sich
                  bitte an diese Adresse.
                </p>
                <Hinweis>
                  Für die Anfragen aus dem Kontaktformular sind wir gemeinsam mit der{" "}
                  {MITVERANTWORTLICHE.name} verantwortlich. Einzelheiten dazu und die
                  Kernpunkte unserer Vereinbarung finden Sie unter Ziffer 4.
                </Hinweis>
              </Abschnitt>

              <Abschnitt nummer="2" titel="Grundsätze und Rechtsgrundlagen">
                <p>
                  Personendaten sind alle Angaben, die sich auf eine bestimmte oder
                  bestimmbare natürliche Person beziehen. Bearbeiten umfasst jeden Umgang
                  mit Personendaten, unabhängig von den angewandten Mitteln und Verfahren
                  — etwa das Erheben, Speichern, Verwenden, Bekanntgeben, Aufbewahren und
                  Löschen.
                </p>
                <p className="mt-4">
                  Wir bearbeiten nur jene Personendaten, die für den jeweiligen Zweck
                  erforderlich sind, und nur so lange, wie es für diesen Zweck oder
                  gesetzlich nötig ist. Daten, deren Bearbeitung nicht mehr erforderlich
                  ist, werden gelöscht oder anonymisiert.
                </p>
                <p className="mt-4">
                  Soweit die DSGVO anwendbar ist, stützen wir die Bearbeitung auf
                  mindestens eine der folgenden Rechtsgrundlagen:
                </p>
                <Liste>
                  <li>
                    <strong className="font-medium text-primary">Art. 6 Abs. 1 lit. b DSGVO</strong>{" "}
                    — Bearbeitung zur Durchführung vorvertraglicher Massnahmen auf Ihre
                    Anfrage hin, insbesondere bei Kaufinteresse an einer Wohnung.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Art. 6 Abs. 1 lit. a DSGVO</strong>{" "}
                    — Ihre Einwilligung, namentlich für das Laden der eingebundenen
                    Inhalte Dritter und für Analyse-Cookies von Google Analytics.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Art. 6 Abs. 1 lit. f DSGVO</strong>{" "}
                    — unsere berechtigten Interessen am sicheren, zuverlässigen und
                    nutzerfreundlichen Betrieb der Website sowie am Schutz vor Missbrauch.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Art. 6 Abs. 1 lit. c DSGVO</strong>{" "}
                    — Erfüllung rechtlicher Verpflichtungen, etwa gesetzlicher
                    Aufbewahrungspflichten.
                  </li>
                </Liste>
              </Abschnitt>

              <Abschnitt nummer="3" titel="Aufruf der Website (Server-Logs)">
                <p>
                  Bei jedem Aufruf dieser Website werden technisch bedingt Daten an unseren
                  Hosting-Anbieter übermittelt und dort protokolliert. Erfasst werden
                  insbesondere: IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene
                  Seite, übertragene Datenmenge, HTTP-Statuscode, Browsertyp und -version,
                  Betriebssystem sowie gegebenenfalls die zuvor besuchte Seite (Referrer).
                </p>
                <p className="mt-4">
                  Diese Bearbeitung ist erforderlich, um die Website überhaupt ausliefern,
                  ihre Stabilität sichern und Missbrauch erkennen zu können. Eine
                  Zuordnung dieser Daten zu einer bestimmten Person nehmen wir nicht vor.
                </p>
                <Hinweis>
                  Wir verwenden Vercel Web Analytics für aggregierte Besucherstatistiken
                  ohne Analyse-Cookies. Zusätzlich nutzen wir Google Analytics 4 im
                  Einwilligungsmodus: Ohne Ihre Einwilligung läuft es nur eingeschränkt
                  ohne Cookies, Cookies setzt es erst nach «Alle akzeptieren».
                </Hinweis>
                <h3 className="mt-6 font-heading text-xl text-primary">Google Analytics 4 (Einwilligungsmodus)</h3>
                <p className="mt-4">
                  Anbieter ist Google Ireland Limited, Gordon House, Barrow Street,
                  Dublin 4, Irland. Wir nutzen Google Analytics im Einwilligungsmodus
                  (Consent Mode). Das Google-Tag wird bei jedem Seitenaufruf geladen;
                  dabei erhält Google Ihre IP-Adresse sowie Angaben zu Browser, Gerät
                  und aufgerufener Seite. Solange Sie nicht über «Alle akzeptieren»
                  eingewilligt haben, setzt Google keine Cookies und speichert keine
                  Kennungen in Ihrem Browser. Übermittelt werden dann nur cookielose
                  Signale, aus denen Google die Nutzung der Website statistisch
                  hochrechnet. Ausserdem erfassen wir, ob eine Kontaktanfrage erfolgreich übermittelt wurde; bei dieser Erfolgsmessung übertragen wir nur die Herkunftsseite des Formulars, keine Namen, E-Mail-Adressen, Telefonnummern oder Nachrichten.
                  Zusätzlich erfasst Google Analytics Messwerte zur Ladezeit und
                  Reaktionsgeschwindigkeit der Seiten (Core Web Vitals), damit wir die
                  Geschwindigkeit der Website verbessern können; dafür gelten dieselben
                  Einstellungen wie für die übrige Statistik.
                </p>
                <p className="mt-4">
                  Nach Ihrer Zustimmung werden unter anderem Seitenaufrufe,
                  Verweisquellen sowie Browser- und Geräteinformationen zur Auswertung
                  der Website-Nutzung verarbeitet und einzelnen Besuchen zugeordnet.
                  Google Analytics verwendet dafür Cookies wie _ga und eine
                  projektspezifische _ga-Kennung.
                  Wir konfigurieren deren Laufzeit auf ein Jahr; bei erneuter Nutzung
                  kann die Laufzeit erneuert werden. Eine Verarbeitung in den USA ist
                  möglich. Google-Signale, Werbefunktionen und Werbepersonalisierung sind in unserer
                  Einbindung deaktiviert.
                </p>
                <p className="mt-4">
                  Grundlage für die Analyse-Cookies ist Ihre Einwilligung (soweit die
                  DSGVO anwendbar ist: Art. 6 Abs. 1 lit. a DSGVO), für die
                  cookielosen Signale unser berechtigtes Interesse an einer
                  Reichweitenmessung (Art. 6 Abs. 1 lit. f DSGVO). Sie können Ihre
                  Zustimmung jederzeit über den Knopf «Datenschutz-Einstellungen» unten
                  rechts oder die Cookie-Einstellungen im Footer und «Nur notwendige»
                  widerrufen. Dabei lehnen wir die Speicherung für
                  Google Analytics wieder ab und entfernen die von unserer Einbindung
                  verwendeten Analyse-Cookies; danach werden wieder nur cookielose
                  Signale übermittelt. Bereits erhobene
                  Daten werden dadurch nicht rückwirkend gelöscht.
                </p>
                <p className="mt-4">
                  Weitere Informationen: <a href="https://policies.google.com/privacy" className="underline">Google-Datenschutzerklärung</a>
                  {" "}und <a href="https://vercel.com/docs/analytics/privacy-policy" className="underline">Datenschutz bei Vercel Web Analytics</a>.
                </p>
              </Abschnitt>

              <Abschnitt nummer="4" titel="Kontaktformular">
                <p>
                  Wenn Sie das Kontaktformular nutzen, bearbeiten wir die von Ihnen
                  eingegebenen Angaben, um Ihre Anfrage zu beantworten und Sie im
                  Zusammenhang mit dem Projekt Mirabell zu beraten.
                </p>
                <p className="mt-4">Erhoben werden:</p>
                <Liste>
                  <li>
                    <strong className="font-medium text-primary">Pflichtangaben:</strong> Name,
                    E-Mail-Adresse und Nachricht.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Freiwillige Angaben:</strong>{" "}
                    Telefonnummer, Strasse, Postleitzahl, Ort sowie die Wohnung, für die
                    Sie sich interessieren.
                  </li>
                </Liste>
                <p className="mt-4">
                  Aus diesen Angaben wird eine E-Mail erzeugt und an die mit der
                  Vermarktung betraute Stelle übermittelt, welche Ihre Anfrage inhaltlich
                  bearbeitet:
                </p>
                <p className="mt-4">
                  {MITVERANTWORTLICHE.name}
                  <br />
                  {MITVERANTWORTLICHE.strasse}
                  <br />
                  {MITVERANTWORTLICHE.plzOrt}
                  <br />
                  {MITVERANTWORTLICHE.land}
                  <br />
                  <a
                    href={`mailto:${MITVERANTWORTLICHE.email}`}
                    className="hover:text-primary"
                  >
                    {MITVERANTWORTLICHE.email}
                  </a>
                  <br />
                  <a href={MITVERANTWORTLICHE.telefonHref} className="hover:text-primary">
                    {MITVERANTWORTLICHE.telefon}
                  </a>
                </p>
                <p className="mt-4">
                  Ihre E-Mail-Adresse wird als Antwortadresse gesetzt, damit Ihnen direkt
                  geantwortet werden kann. Eine Nutzung für Werbung oder eine Weitergabe
                  zu anderen Zwecken findet nicht statt.
                </p>

                <h3 className="mt-8 font-heading text-lg text-primary">
                  Gemeinsame Verantwortlichkeit
                </h3>
                <p className="mt-2">
                  Für die Bearbeitung der Anfragen aus dem Kontaktformular sind die{" "}
                  {VERANTWORTLICHE.name} und die {MITVERANTWORTLICHE.name} gemeinsam
                  verantwortlich (Art. 26 DSGVO). Wir haben in einer Vereinbarung
                  festgelegt, wer welche Pflichten erfüllt. Deren wesentlicher Inhalt:
                </p>
                <div className="mt-5 flex flex-col gap-4">
                  {GEMEINSAME_VERANTWORTUNG.map((rolle) => (
                    <div key={rolle.wer} className="border-t border-border pt-4">
                      <p className="font-medium text-primary">{rolle.wer}</p>
                      <p className="mt-1 text-left! text-sm">{rolle.was}</p>
                    </div>
                  ))}
                </div>
                <Hinweis>
                  Sie können Ihre Rechte als betroffene Person bei jeder der beiden
                  Stellen geltend machen — unabhängig davon, wie wir die Aufgaben
                  untereinander aufgeteilt haben.
                </Hinweis>
                <p className="mt-4">
                  Die Angaben werden nicht in einer Datenbank dieser Website gespeichert,
                  sondern ausschliesslich per E-Mail übermittelt. Wir bewahren die Anfrage
                  so lange auf, wie es für die Bearbeitung und allfällige Anschlussfragen
                  erforderlich ist, längstens jedoch bis zum Abschluss der Vermarktung des
                  Projekts, und darüber hinaus, soweit gesetzliche Aufbewahrungspflichten
                  bestehen.
                </p>
                <p className="mt-4">
                  Zum Schutz vor automatisierten Einsendungen enthält das Formular ein für
                  Menschen unsichtbares Feld. Wird dieses ausgefüllt, verwerfen wir die
                  Einsendung. Dabei werden Name und E-Mail-Adresse zur Fehlersuche
                  kurzzeitig in den Server-Logs vermerkt.
                </p>
              </Abschnitt>

              <Abschnitt nummer="5" titel="Eingebundene Inhalte Dritter">
                <p>
                  Auf dieser Website binden wir Inhalte ein, die von Drittanbietern
                  bereitgestellt werden. Inhalte, die eigene Cookies setzen oder weitere
                  Dienste nachladen, werden{" "}
                  <strong className="font-medium text-primary">
                    erst geladen, nachdem Sie eingewilligt haben
                  </strong>
                  . Ohne Ihre Einwilligung wird keine Verbindung zu diesen Anbietern
                  aufgebaut und es werden keine Daten an sie übermittelt.
                </p>
                <p className="mt-4">
                  Beim Laden erhält der jeweilige Anbieter technisch zwingend Ihre
                  IP-Adresse und Angaben zu Ihrem Browser. Anbieter mit Sitz ausserhalb
                  der Schweiz und des Europäischen Wirtschaftsraums bearbeiten diese Daten
                  in ihrem Sitzstaat. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1
                  lit. a DSGVO; Art. 17 DSG).
                </p>

                <div className="mt-7 flex flex-col gap-5">
                  {EINWILLIGUNG_EMBEDS.map((dienst) => (
                    <div
                      key={dienst.id}
                      className="rounded-[var(--radius-base)] border border-border bg-surface p-5"
                    >
                      <p className="font-heading text-lg text-primary">{dienst.titel}</p>
                      <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-[10rem_1fr]">
                        <dt className="font-medium text-primary">Anbieter</dt>
                        <dd>
                          {dienst.anbieter}, {dienst.sitz}
                        </dd>
                        <dt className="font-medium text-primary">Aufgerufener Host</dt>
                        <dd>{dienst.host}</dd>
                        <dt className="font-medium text-primary">Zweck</dt>
                        <dd>{dienst.zweck}</dd>
                        <dt className="font-medium text-primary">Cookies</dt>
                        <dd>
                          {dienst.setztCookies
                            ? "Der Anbieter setzt eigene Cookies und speichert Daten im Browser."
                            : "Der Anbieter setzt keine Cookies."}
                        </dd>
                        <dt className="font-medium text-primary">Weitere Dienste</dt>
                        <dd>{dienst.drittdienste}</dd>
                        <dt className="font-medium text-primary">Datenschutz</dt>
                        <dd>
                          <a
                            href={dienst.datenschutz}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2 hover:text-primary"
                          >
                            Erklärung des Anbieters
                          </a>
                        </dd>
                      </dl>
                    </div>
                  ))}
                </div>

                <h3 className="mt-9 font-heading text-lg text-primary">
                  Inhalte, die ohne Einwilligung geladen werden
                </h3>
                <p className="mt-2">
                  Die folgenden Inhalte werden von einem Dienstleister bereitgestellt, der
                  diese Website in unserem Auftrag betreibt. Sie speichern nichts auf Ihrem
                  Gerät, binden keine Analyse- oder Werbedienste ein und übermitteln keine
                  Daten in Drittstaaten. Sie sind damit Teil des Betriebs der Website und
                  werden ohne gesonderte Einwilligung angezeigt (Art. 6 Abs. 1 lit. f
                  DSGVO; Art. 31 DSG). Übermittelt wird dabei — technisch zwingend — Ihre
                  IP-Adresse an den unten genannten Host.
                </p>

                <div className="mt-5 flex flex-col gap-5">
                  {FREIE_EMBEDS.map((dienst) => (
                    <div
                      key={dienst.id}
                      className="rounded-[var(--radius-base)] border border-border bg-surface p-5"
                    >
                      <p className="font-heading text-lg text-primary">{dienst.titel}</p>
                      <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-[10rem_1fr]">
                        <dt className="font-medium text-primary">Anbieter</dt>
                        <dd>
                          {dienst.anbieter}, {dienst.sitz}
                        </dd>
                        <dt className="font-medium text-primary">Aufgerufener Host</dt>
                        <dd>{dienst.host}</dd>
                        <dt className="font-medium text-primary">Zweck</dt>
                        <dd>{dienst.zweck}</dd>
                        <dt className="font-medium text-primary">Cookies</dt>
                        <dd>
                          {dienst.setztCookies
                            ? "Der Anbieter setzt eigene Cookies und speichert Daten im Browser."
                            : "Der Anbieter setzt keine Cookies."}
                        </dd>
                        <dt className="font-medium text-primary">Weitere Dienste</dt>
                        <dd>{dienst.drittdienste}</dd>
                        <dt className="font-medium text-primary">Warum ohne Einwilligung</dt>
                        <dd>{dienst.begruendung}</dd>
                        <dt className="font-medium text-primary">Datenschutz</dt>
                        <dd>
                          <a
                            href={dienst.datenschutz}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2 hover:text-primary"
                          >
                            Erklärung des Anbieters
                          </a>
                        </dd>
                      </dl>
                    </div>
                  ))}
                </div>

                <Hinweis>
                  Ihre Auswahl speichern wir lokal in Ihrem Browser (Local Storage, kein
                  Cookie); sie gilt zwölf Monate, danach fragen wir erneut. Laden Sie einen
                  einzelnen Inhalt direkt an seiner Stelle, gilt diese Freigabe nur für den
                  aktuellen Besuch: Sie wird im Sitzungsspeicher des Browsers vermerkt
                  (Session Storage) und beim Schliessen des Tabs gelöscht. Sie können Ihre
                  Einwilligung jederzeit mit Wirkung für die Zukunft ändern oder widerrufen,
                  über den Knopf «Datenschutz-Einstellungen» unten rechts oder hier:{" "}
                  <ConsentEinstellungenLink /> Bereits erfolgte
                  Bearbeitungen bleiben davon unberührt. Cookies, die ein Anbieter bereits
                  gesetzt hat, löschen Sie über die Einstellungen Ihres Browsers.
                </Hinweis>
              </Abschnitt>

              <Abschnitt nummer="6" titel="Auftragsbearbeiter und Empfänger">
                <p>
                  Für den Betrieb dieser Website ziehen wir spezialisierte Dienstleister
                  bei. Diese bearbeiten Personendaten ausschliesslich in unserem Auftrag
                  und nach unseren Weisungen. Diese Dienste sind für den Betrieb der
                  Website erforderlich und laufen deshalb unabhängig von einer
                  Einwilligung.
                </p>
                <div className="mt-6 flex flex-col gap-5">
                  {AUFTRAGSBEARBEITER.map((dienst) => (
                    <div key={dienst.name} className="border-t border-border pt-4">
                      <p className="font-medium text-primary">
                        {dienst.name} <span className="font-normal">· {dienst.sitz}</span>
                      </p>
                      <p className="mt-1.5 text-left! text-sm">{dienst.zweck}</p>
                      <p className="mt-1.5 text-left! text-sm">
                        <span className="font-medium text-primary">Daten:</span> {dienst.daten}
                      </p>
                      <a
                        href={dienst.datenschutz}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block text-sm underline underline-offset-2 hover:text-primary"
                      >
                        Datenschutzerklärung des Anbieters
                      </a>
                    </div>
                  ))}
                </div>
                <p className="mt-6">
                  Die Anfragen aus dem Kontaktformular gehen inhaltlich nicht an diese
                  Dienstleister, sondern an die {MITVERANTWORTLICHE.name},{" "}
                  {MITVERANTWORTLICHE.plzOrt}. Diese ist keine Auftragsbearbeiterin,
                  sondern gemeinsam mit uns verantwortlich (siehe Ziffer 4). Darüber
                  hinaus geben wir Personendaten nur an weitere am Projekt beteiligte
                  Stellen weiter, soweit dies zur Beantwortung Ihrer Anfrage erforderlich
                  ist.
                </p>
              </Abschnitt>

              <Abschnitt nummer="7" titel="Bekanntgabe ins Ausland">
                <p>
                  Wir bearbeiten Personendaten grundsätzlich in der Schweiz und im
                  Europäischen Wirtschaftsraum. Die Website wird über den Standort
                  Frankfurt ausgeliefert; auch die Serverfunktion des Kontaktformulars
                  wird dort ausgeführt.
                </p>
                <p className="mt-4">
                  Eine Bekanntgabe in die Vereinigten Staaten findet statt beim
                  technischen Versand der Kontaktformular-E-Mail über Resend, bei der
                  Nutzung von Google Analytics (Google kann Daten in die USA
                  übermitteln) sowie — sofern Sie einwilligen — beim Laden des
                  virtuellen Rundgangs. Die Vereinigten Staaten verfügen nach Einschätzung des
                  Schweizerischen Bundesrates und der Europäischen Kommission über keinen
                  generell angemessenen Datenschutz. Wir stützen solche Übermittlungen
                  daher auf Standarddatenschutzklauseln beziehungsweise auf Ihre
                  ausdrückliche Einwilligung. Auf Anfrage geben wir gerne Auskunft über
                  die getroffenen Garantien.
                </p>
              </Abschnitt>

              <Abschnitt nummer="8" titel="Datensicherheit">
                <p>
                  Wir treffen angemessene technische und organisatorische Massnahmen, um
                  die Vertraulichkeit, Verfügbarkeit und Integrität der bearbeiteten
                  Personendaten zu schützen. Der Zugriff auf diese Website erfolgt
                  ausschliesslich über eine verschlüsselte Verbindung (HTTPS mit
                  TLS). Eine absolute Sicherheit kann bei der Übermittlung von Daten über
                  das Internet jedoch nicht gewährleistet werden.
                </p>
              </Abschnitt>

              <Abschnitt nummer="9" titel="Ihre Rechte">
                <p>
                  Sie haben im Rahmen des anwendbaren Datenschutzrechts insbesondere
                  folgende Rechte:
                </p>
                <Liste>
                  <li>
                    <strong className="font-medium text-primary">Auskunft</strong> darüber, ob
                    und welche Personendaten wir über Sie bearbeiten, samt den zur
                    Wahrnehmung Ihrer Rechte nötigen Angaben.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Berichtigung</strong>{" "}
                    unrichtiger und Vervollständigung unvollständiger Daten.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Löschung</strong> Ihrer Daten
                    sowie <strong className="font-medium text-primary">Einschränkung</strong>{" "}
                    der Bearbeitung.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Widerspruch</strong> gegen die
                    Bearbeitung mit Wirkung für die Zukunft.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Datenherausgabe und
                    -übertragung</strong> in einem gängigen elektronischen Format.
                  </li>
                  <li>
                    <strong className="font-medium text-primary">Widerruf einer
                    Einwilligung</strong> jederzeit mit Wirkung für die Zukunft.
                  </li>
                </Liste>
                <p className="mt-4">
                  Wenden Sie sich zur Ausübung dieser Rechte an die unter Ziffer 1
                  genannte Adresse. Betreffen Ihre Rechte eine Anfrage aus dem
                  Kontaktformular, können Sie sich wahlweise auch direkt an die{" "}
                  {MITVERANTWORTLICHE.name} wenden (Ziffer 4) — wir leiten Anliegen
                  intern an die zuständige Stelle weiter.
                </p>
                <p className="mt-4">
                  Wir sind verpflichtet, Ihre Identität mit angemessenen Mitteln zu
                  prüfen, und bitten Sie um Mitwirkung. Im rechtlich zulässigen Rahmen
                  können wir die Ausübung von Rechten einschränken oder verweigern, etwa
                  gestützt auf gesetzliche Aufbewahrungspflichten oder den Schutz Dritter.
                </p>
                <p className="mt-4">
                  Sie haben zudem das Recht, Ihre Ansprüche auf dem Rechtsweg
                  durchzusetzen oder sich bei einer Aufsichtsbehörde zu beschweren.
                  Zuständige Behörde in der Schweiz ist der Eidgenössische Datenschutz-
                  und Öffentlichkeitsbeauftragte (EDÖB). Soweit die DSGVO anwendbar ist,
                  können Sie sich an die Datenschutz-Aufsichtsbehörde Ihres
                  Aufenthaltsstaates im Europäischen Wirtschaftsraum wenden.
                </p>
              </Abschnitt>

              <Abschnitt nummer="10" titel="Änderungen">
                <p>
                  Wir können diese Datenschutzerklärung jederzeit anpassen und ergänzen,
                  insbesondere wenn sich die eingesetzten Dienste ändern. Massgebend ist
                  die jeweils auf dieser Seite veröffentlichte Fassung. Ändern sich die
                  einwilligungspflichtigen Inhalte, holen wir Ihre Einwilligung erneut
                  ein.
                </p>
              </Abschnitt>
            </div>

            <p className="mt-14 border-t border-border pt-6 text-sm text-foreground-muted">
              Stand: {DATENSCHUTZ_STAND} ·{" "}
              <Link href="/impressum" className="underline underline-offset-2 hover:text-primary">
                Impressum
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Abschnitt({
  nummer,
  titel,
  children,
}: {
  nummer: string;
  titel: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-heading text-xl text-primary md:text-2xl">
        <span className="text-accent">{nummer}.</span> {titel}
      </h2>
      <div className="mt-3 text-foreground-muted">{children}</div>
    </section>
  );
}

function Liste({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 marker:text-accent">{children}</ul>
  );
}

function Hinweis({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 border-l-[3px] border-primary bg-secondary/20 px-5 py-4">
      <p className="text-left! text-sm text-foreground">{children}</p>
    </div>
  );
}
