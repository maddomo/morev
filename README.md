# TapReview

Landingpage für NFC-Schilder, mit denen Restaurants, Friseure, Werkstätten und
Praxen mehr Google-Bewertungen sammeln. Gebaut mit dem [T3 Stack](https://create.t3.gg/):
Next.js (App Router), TypeScript, Tailwind CSS v4 und tRPC.

## Starten

```bash
npm install
npm run dev      # http://localhost:3000
```

Weitere Skripte: `npm run build`, `npm run start`, `npm run typecheck`.

## Aufbau

Die Seite ist eine einzelne Route ([src/app/page.tsx](src/app/page.tsx)), die aus
Abschnitten in [src/app/_components/](src/app/_components/) zusammengesetzt ist:

| Datei | Abschnitt |
| --- | --- |
| `nav.tsx` | Sticky-Navigation |
| `hero.tsx` | Hero inkl. Handy-/Schild-Visual (reines CSS, keine Bilddateien) und Branchenleiste |
| `how-it-works.tsx` | 4 Schritte + Vorteilsliste |
| `products.tsx` | Tischaufsteller, Thekenschild, NFC-Karte inkl. Preisen |
| `reviews.tsx` | Endlos laufende Reihe mit Kundenbewertungen |
| `faq.tsx` | Häufige Fragen |
| `contact.tsx` | Anfrageformular |
| `footer.tsx` | Footer |

## Inhalte anpassen

Alles Inhaltliche steht als Daten oben in der jeweiligen Datei – kein JSX
umbauen nötig.

- **Bewertungen und Kennzahlen:** das `reviews`-Array in
  [src/server/api/routers/review.ts](src/server/api/routers/review.ts). Der
  Schnitt und die Anzahl im Hero werden daraus berechnet.
- **Produkte und Preise:** das `products`-Array in `products.tsx`.
- **FAQ:** das `faqs`-Array in `faq.tsx`.
- **Farben, Schriften, Animationen:** der `@theme`-Block in
  [src/styles/globals.css](src/styles/globals.css).

## Noch offen

- Das Kontaktformular validiert serverseitig, **verschickt aber noch nichts** –
  die Anfrage wird nur geloggt. In der `contact`-Mutation in `review.ts` ist die
  Stelle für E-Mail-Versand (z.B. Resend) oder CRM-Anbindung.
- `/impressum` und `/datenschutz` sind im Footer verlinkt, existieren aber noch
  nicht.
