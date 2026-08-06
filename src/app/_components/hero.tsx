import Link from "next/link";

import { ArrowIcon, GoogleIcon, NfcIcon, StarIcon } from "./icons";

export function Hero({
  reviewCount,
  average,
}: {
  reviewCount: number;
  average: number;
}) {
  return (
    <section className="relative overflow-hidden">
      {/* Warmer Lichtkegel hinter dem Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-gold-500/15 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/70">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-mint-400" />
              <span className="relative inline-flex size-2 rounded-full bg-mint-500" />
            </span>
            Ohne App · Ohne Abo · In 5 Minuten startklar
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ein Tipp aufs Handy –{" "}
            <span className="text-gold-500">und deine Google-Bewertung</span>{" "}
            ist da.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
            Unsere NFC-Schilder und -Karten bringen deine Gäste und Kunden mit
            einer einzigen Berührung direkt in dein Google-Bewertungsfenster.
            Kein Suchen, kein Tippen, keine Ausreden. Für Restaurants, Friseure,
            Werkstätten, Praxen und alle, die lokal gefunden werden wollen.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#anfrage"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 font-semibold text-ink-950 transition hover:bg-gold-400"
            >
              Schild sichern
              <ArrowIcon className="size-4" />
            </Link>
            <Link
              href="#so-gehts"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
            >
              So funktioniert's
            </Link>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <dt className="text-sm text-white/50">Ø Bewertung</dt>
              <dd className="mt-1 flex items-baseline gap-1.5 text-2xl font-bold text-white">
                {average.toFixed(1)}
                <StarIcon className="size-4 text-gold-500" />
              </dd>
            </div>
            <div>
              <dt className="text-sm text-white/50">Kundenstimmen</dt>
              <dd className="mt-1 text-2xl font-bold text-white">
                {reviewCount}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-white/50">Lieferzeit</dt>
              <dd className="mt-1 text-2xl font-bold text-white">2–4 Tage</dd>
            </div>
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

/** Handy, das über einem NFC-Schild schwebt – reines CSS/SVG, keine Bilddatei nötig. */
function HeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-sm justify-center lg:max-w-none">
      <div className="relative aspect-square w-full max-w-md">
        {/* Das Schild */}
        <div className="absolute bottom-4 left-1/2 w-64 -translate-x-1/2 rotate-[-6deg] rounded-2xl border border-white/10 bg-linear-to-br from-ink-700 to-ink-900 p-6 shadow-2xl shadow-black/60">
          <div className="flex items-center gap-2 text-gold-500">
            <NfcIcon className="size-6" />
            <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Tap here
            </span>
          </div>
          <p className="mt-4 text-xl font-bold leading-snug text-white">
            Wie war's bei uns?
          </p>
          <p className="mt-1 text-sm text-white/50">
            Handy antippen und bewerten
          </p>
          <div className="mt-4 flex gap-1 text-gold-500">
            {Array.from({ length: 5 }, (_, index) => (
              <StarIcon key={index} className="size-5" />
            ))}
          </div>
        </div>

        {/* Das Handy */}
        <div className="absolute right-0 top-0 w-52 rotate-[5deg] rounded-[2rem] border border-white/15 bg-ink-800 p-2.5 shadow-2xl shadow-black/70">
          <div className="rounded-[1.5rem] bg-white p-4">
            <div className="flex items-center gap-2">
              <GoogleIcon className="size-6" />
              <div className="h-2 w-20 rounded-full bg-slate-200" />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-900">
              Bewertung schreiben
            </p>
            <div className="mt-2 flex gap-1 text-gold-500">
              {Array.from({ length: 5 }, (_, index) => (
                <StarIcon key={index} className="size-5" />
              ))}
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="h-2 w-3/5 rounded-full bg-slate-200" />
            </div>
            <div className="mt-4 rounded-full bg-[#1a73e8] py-2 text-center text-xs font-semibold text-white">
              Posten
            </div>
          </div>
        </div>

        {/* NFC-Wellen zwischen Handy und Schild */}
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative size-4">
            <span className="absolute inline-flex size-full animate-pulse-ring rounded-full border-2 border-gold-500" />
            <span className="absolute inline-flex size-full animate-pulse-ring rounded-full border-2 border-gold-500 [animation-delay:0.8s]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Kleine Vertrauensleiste unter dem Hero */
export function TrustBar() {
  const industries = [
    "Restaurants",
    "Friseure",
    "Cafés",
    "Kfz-Werkstätten",
    "Arztpraxen",
    "Nagelstudios",
    "Hotels",
    "Bäckereien",
  ];

  return (
    <div className="border-y border-white/5 bg-ink-900/50">
      <div className="mx-auto max-w-6xl px-5 py-6">
        <p className="text-center text-xs uppercase tracking-widest text-white/35">
          Im Einsatz bei
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-white/45">
          {industries.map((industry) => (
            <span key={industry}>{industry}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
