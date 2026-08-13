import type { ReactNode } from "react";

import { Footer } from "./footer";
import { Nav } from "./nav";

/**
 * Gemeinsames Grundgerüst für rechtliche Seiten (Impressum, Datenschutz).
 */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto max-w-3xl px-5 py-20">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-white/35">Stand: {updated}</p>

          <div className="mt-10">{children}</div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/65">
        {children}
      </div>
    </section>
  );
}

/**
 * Markiert Stellen, an denen echte persönliche/geschäftliche Daten
 * eingetragen werden müssen. Optisch bewusst auffällig, damit vor dem
 * Live-Schalten der Seite nichts vergessen wird.
 */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded bg-gold-500/10 px-1.5 py-0.5 font-mono text-[0.85em] whitespace-nowrap text-gold-400">
      [{children}]
    </span>
  );
}
