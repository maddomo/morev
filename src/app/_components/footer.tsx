import Link from "next/link";

import { NfcIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-md bg-gold-500 text-ink-950">
            <NfcIcon className="size-4" />
          </span>
          <span className="font-semibold text-white">ReviewClick</span>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/45">
          <Link href="#produkte" className="transition hover:text-white">
            Produkte
          </Link>
          <Link href="#bewertungen" className="transition hover:text-white">
            Bewertungen
          </Link>
          <Link href="#faq" className="transition hover:text-white">
            FAQ
          </Link>
          <Link href="/impressum" className="transition hover:text-white">
            Impressum
          </Link>
          <Link href="/datenschutz" className="transition hover:text-white">
            Datenschutz
          </Link>
        </nav>

        <p className="text-sm text-white/35">
          © {new Date().getFullYear()} ReviewClick
        </p>
      </div>
    </footer>
  );
}
