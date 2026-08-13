import Link from "next/link";

import { NfcIcon } from "./icons";

const links = [
  { href: "#so-gehts", label: "So funktioniert's" },
  { href: "#produkte", label: "Produkte" },
  { href: "#bewertungen", label: "Bewertungen" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-gold-500 text-ink-950">
            <NfcIcon className="size-5" />
          </span>
          <span className="text-lg tracking-tight">ReviewClick</span>
        </Link>

        <ul className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#anfrage"
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-gold-400"
        >
          Jetzt anfragen
        </Link>
      </nav>
    </header>
  );
}
