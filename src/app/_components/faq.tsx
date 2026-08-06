const faqs = [
  {
    question: "Funktioniert das mit jedem Handy?",
    answer:
      "Alle iPhones ab dem XR und praktisch jedes Android-Gerät der letzten Jahre lesen NFC direkt aus dem Sperrbildschirm – ohne App. Für ältere Geräte ist zusätzlich ein QR-Code aufgedruckt, damit wirklich niemand außen vor bleibt.",
  },
  {
    question: "Muss ich etwas installieren oder ein Konto anlegen?",
    answer:
      "Nein. Das Schild kommt fertig programmiert bei dir an. Du stellst es hin, das war's. Auch deine Kunden brauchen keine App und keine Registrierung.",
  },
  {
    question: "Gibt es laufende Kosten?",
    answer:
      "Nein, du zahlst einmalig für das Schild. Kein Abo, keine Gebühr pro Bewertung, keine Vertragslaufzeit.",
  },
  {
    question: "Ist das mit den Google-Richtlinien vereinbar?",
    answer:
      "Ja. Du darfst deine Kunden aktiv um eine Bewertung bitten – das Schild macht genau das einfacher. Nicht erlaubt wäre es, Bewertungen zu kaufen, zu belohnen oder nur zufriedene Kunden gezielt herauszufiltern. Genau deshalb führt unser Link immer direkt und ungefiltert zum offiziellen Google-Bewertungsfenster.",
  },
  {
    question: "Kann ich das Ziel später ändern?",
    answer:
      "Ja. Wenn du zum Beispiel den Betrieb umbenennst oder auf ein anderes Portal verweisen willst, ändern wir den hinterlegten Link – das Schild selbst bleibt.",
  },
  {
    question: "Wie schnell ist die Lieferung?",
    answer:
      "Standardschilder sind in der Regel in 2–4 Werktagen bei dir. Individuell bedruckte Varianten mit deinem Logo brauchen etwa eine Woche.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-24">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">
          FAQ
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Häufige Fragen
        </h2>
      </div>

      <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-white marker:content-none">
              {faq.question}
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 text-white/50 transition group-open:rotate-45 group-open:border-gold-500 group-open:text-gold-500">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="size-3.5"
                  aria-hidden
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
