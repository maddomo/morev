import { CheckIcon } from "./icons";

const steps = [
  {
    number: "01",
    title: "Du schickst uns deinen Google-Link",
    text: "Wir brauchen nur den Namen deines Betriebs. Den Rest – Google-Profil finden, Bewertungslink erzeugen, Schild programmieren – erledigen wir für dich.",
  },
  {
    number: "02",
    title: "Wir liefern fertig eingerichtet",
    text: "Dein Schild kommt vorprogrammiert an. Auspacken, auf den Tresen oder Tisch stellen, fertig. Keine App, keine Registrierung, keine Software.",
  },
  {
    number: "03",
    title: "Kunde hält das Handy dran",
    text: "Ein kurzer Tipp und das Google-Bewertungsfenster öffnet sich sofort – ohne dass jemand suchen oder tippen muss. Wer kein NFC hat, nutzt den QR-Code auf der Rückseite.",
  },
  {
    number: "04",
    title: "Deine Bewertungen wachsen",
    text: "Mehr und bessere Bewertungen heben dich im lokalen Google-Ranking. Du wirst häufiger gefunden – und häufiger gewählt.",
  },
];

const benefits = [
  "Funktioniert mit jedem modernen Smartphone (iPhone ab XR, Android)",
  "QR-Code auf der Rückseite für ältere Geräte",
  "Einmal zahlen statt monatliches Abo",
  "Keine Batterie, kein Strom, keine Wartung",
  "Wasserfest und wischbar – auch für die Gastronomie",
  "Ziel-Link jederzeit änderbar",
];

export function HowItWorks() {
  return (
    <section id="so-gehts" className="mx-auto max-w-6xl px-5 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">
          So funktioniert's
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Von der Bestellung zur ersten Bewertung –{" "}
          <span className="text-white/40">in unter einer Woche.</span>
        </h2>
      </div>

      <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li
            key={step.number}
            className="relative rounded-2xl border border-white/10 bg-ink-900 p-6 transition hover:border-gold-500/40"
          >
            <span className="text-4xl font-bold text-white/10">
              {step.number}
            </span>
            <h3 className="mt-3 text-lg font-semibold text-white">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              {step.text}
            </p>
          </li>
        ))}
      </ol>

      <ul className="mt-14 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-3 text-white/70">
            <CheckIcon className="mt-0.5 size-5 shrink-0 text-mint-400" />
            <span className="text-sm">{benefit}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
