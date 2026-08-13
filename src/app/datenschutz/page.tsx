import { type Metadata } from "next";

import { LegalPage, LegalSection, Placeholder } from "~/app/_components/legal";

export const metadata: Metadata = {
  title: "Datenschutzerklärung – ReviewClick",
};

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutzerklärung" updated="13. August 2026">
      <LegalSection title="1. Verantwortlicher">
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist:
        </p>
        <p>
          Moritz Foglia
          <br />
          Leihgesterner Weg 36
          <br />
          35392 Gießen
          <br />
          E-Mail: moritz-10@web.de
          <br />
          Telefon: 015757118724
        </p>
      </LegalSection>

      <LegalSection title="2. Ihre Rechte als betroffene Person">
        <p>Sie haben jederzeit das Recht:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten
            personenbezogenen Daten zu verlangen,
          </li>
          <li>
            gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger
            oder Vervollständigung Ihrer bei uns gespeicherten
            personenbezogenen Daten zu verlangen,
          </li>
          <li>
            gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten
            personenbezogenen Daten zu verlangen, soweit nicht die
            Verarbeitung zur Ausübung des Rechts auf freie
            Meinungsäußerung und Information, zur Erfüllung einer
            rechtlichen Verpflichtung, aus Gründen des öffentlichen
            Interesses oder zur Geltendmachung, Ausübung oder Verteidigung
            von Rechtsansprüchen erforderlich ist,
          </li>
          <li>
            gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer
            personenbezogenen Daten zu verlangen,
          </li>
          <li>
            gemäß Art. 20 DSGVO Ihre personenbezogenen Daten, die Sie uns
            bereitgestellt haben, in einem strukturierten, gängigen und
            maschinenlesbaren Format zu erhalten oder die Übermittlung an
            einen anderen Verantwortlichen zu verlangen,
          </li>
          <li>
            gemäß Art. 7 Abs. 3 DSGVO Ihre einmal erteilte Einwilligung
            jederzeit gegenüber uns zu widerrufen, und
          </li>
          <li>
            gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu
            beschweren.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Erfassung allgemeiner Informationen beim Besuch unserer Website">
        <p>
          Wenn Sie auf unsere Website zugreifen, werden automatisch mittels
          eines Cookies oder durch unseren Hosting-Anbieter Informationen
          allgemeiner Natur erfasst (z. B. verwendeter Browser, verwendetes
          Betriebssystem, Datum und Uhrzeit des Zugriffs, gekürzte
          IP-Adresse). Diese Daten werden ausschließlich zur
          Sicherstellung eines störungsfreien Betriebs sowie zur
          Verbesserung unseres Angebots verarbeitet und lassen keine
          Rückschlüsse auf Ihre Person zu. Rechtsgrundlage ist Art. 6 Abs.
          1 lit. f DSGVO (berechtigtes Interesse).
        </p>
        <p>
          Unsere Website wird gehostet bei:
          <br />
          Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.
        </p>
        <p>
          Da Vercel seinen Sitz in den USA hat, kann es dabei zu einer
          Übermittlung personenbezogener Daten (z. B. der IP-Adresse) in ein
          Drittland kommen. Die Verarbeitung erfolgt auf Grundlage der
          EU-Standardvertragsklauseln (Art. 46 DSGVO), die wir mit Vercel im
          Rahmen des Vercel Data Processing Addendum vereinbart haben.
          Weitere Informationen finden Sie in der Datenschutzerklärung von
          Vercel:{" "}
          <a
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noreferrer"
            className="text-gold-400 underline hover:text-gold-300"
          >
            vercel.com/legal/privacy-policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="4. Kontaktformular">
        <p>
          Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen,
          werden Ihre Angaben aus dem Formular – Name, Betriebsname,
          E-Mail-Adresse sowie Ihre optionale Nachricht – zum Zwecke der
          Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen
          bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht
          ohne Ihre Einwilligung weiter, mit Ausnahme des in Abschnitt 5
          genannten Dienstleisters, dessen wir uns zum Versand bedienen.
        </p>
        <p>
          Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6
          Abs. 1 lit. b DSGVO (Bearbeitung einer vorvertraglichen Anfrage)
          bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
          Beantwortung von Anfragen).
        </p>
        <p>
          Die im Kontaktformular eingegebenen Daten verbleiben bei uns, bis
          Sie uns zur Löschung auffordern, Ihre Einwilligung zur
          Speicherung widerrufen oder der Zweck für die Datenspeicherung
          entfällt (z. B. nach abgeschlossener Bearbeitung Ihrer Anfrage).
          Zwingende gesetzliche Bestimmungen – insbesondere
          Aufbewahrungsfristen – bleiben unberührt.
        </p>
      </LegalSection>

      <LegalSection title="5. Versand über Resend">
        <p>
          Für den Versand der über das Kontaktformular eingehenden
          Anfragen per E-Mail nutzen wir den Dienst{" "}
          <a
            href="https://resend.com"
            target="_blank"
            rel="noreferrer"
            className="text-gold-400 underline hover:text-gold-300"
          >
            Resend
          </a>{" "}
          (Resend, Inc., USA). Dabei werden die von Ihnen im Kontaktformular
          eingegebenen Daten an Resend übermittelt und von dort per E-Mail
          an uns zugestellt.
        </p>
        <p>
          Da Resend seinen Sitz in den USA hat, kann es zu einer
          Übermittlung personenbezogener Daten in ein Drittland kommen. Wir
          haben mit Resend einen Auftragsverarbeitungsvertrag geschlossen
          bzw. die Verarbeitung erfolgt auf Grundlage der EU-Standardvertragsklauseln
          (Art. 46 DSGVO), um ein angemessenes Datenschutzniveau
          sicherzustellen. Weitere Informationen finden Sie in der
          Datenschutzerklärung von Resend:{" "}
          <a
            href="https://resend.com/legal/privacy-policy"
            target="_blank"
            rel="noreferrer"
            className="text-gold-400 underline hover:text-gold-300"
          >
            resend.com/legal/privacy-policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="6. Cookies">
        <p>
          Diese Website setzt aktuell keine Cookies zu Marketing- oder
          Analysezwecken ein. Sollten künftig Cookies (z. B. für
          Reichweitenmessung) verwendet werden, wird diese
          Datenschutzerklärung entsprechend angepasst und – soweit
          erforderlich – vorab Ihre Einwilligung eingeholt.
        </p>
      </LegalSection>

      <LegalSection title="7. SSL- bzw. TLS-Verschlüsselung">
        <p>
          Diese Seite nutzt aus Sicherheitsgründen eine SSL- bzw.
          TLS-Verschlüsselung zum Schutz der Übertragung vertraulicher
          Inhalte. Eine verschlüsselte Verbindung erkennen Sie an dem
          Präfix „https://“ und dem Schloss-Symbol in Ihrer Browserzeile.
        </p>
      </LegalSection>

      <LegalSection title="8. Änderung dieser Datenschutzerklärung">
        <p>
          Wir behalten uns vor, diese Datenschutzerklärung anzupassen,
          damit sie stets den aktuellen rechtlichen Anforderungen entspricht
          oder um Änderungen unserer Leistungen umzusetzen. Für Ihren
          erneuten Besuch gilt dann die neue Datenschutzerklärung.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
