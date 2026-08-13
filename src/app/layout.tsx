import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
  title: "ReviewClick – NFC-Schilder für mehr Google-Bewertungen",
  description:
    "Mit einem Tipp aufs Handy direkt zur Google-Bewertung. NFC-Schilder und Karten für Restaurants, Friseure, Werkstätten und Praxen. Ohne App, ohne Abo.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  openGraph: {
    title: "TapReview – NFC-Schilder für mehr Google-Bewertungen",
    description:
      "Ein Tipp aufs Handy, fertig ist die Bewertung. Für Restaurants, Friseure, Werkstätten und Praxen.",
    locale: "de_DE",
    type: "website",
  },
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${geist.variable}`}>
      <body className="font-sans">
        <TRPCReactProvider>{children}</TRPCReactProvider>
      </body>
    </html>
  );
}
