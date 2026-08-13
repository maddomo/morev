import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { env } from "~/env";
import { resend } from "~/server/resend";

export interface Review {
  id: number;
  /** Name der Person, die die Bewertung abgegeben hat */
  author: string;
  /** Betrieb + Ort, z.B. "Trattoria Bella · München" */
  business: string;
  /** Branche – wird als Badge angezeigt */
  industry: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  /** Freitext für das konkrete Ergebnis, z.B. "+142 Bewertungen in 3 Monaten" */
  result: string;
}

/**
 * Platzhalter-Bewertungen. Hier später durch echte Kundenstimmen ersetzen
 * (oder gegen eine DB / die Google Places API austauschen).
 */
const reviews: Review[] = [
  {
    id: 1,
    author: "Marco R.",
    business: "Trattoria Bella · München",
    industry: "Restaurant",
    rating: 5,
    quote:
      "Wir hatten in zwei Jahren 60 Bewertungen. Nach dem Aufstellen der Schilder auf den Tischen kamen im ersten Quartal über 140 dazu. Die Gäste finden es einfach spannend, das Handy dranzuhalten.",
    result: "+142 Bewertungen in 3 Monaten",
  },
  {
    id: 2,
    author: "Sandra K.",
    business: "Haarwerk Friseure · Köln",
    industry: "Friseur",
    rating: 5,
    quote:
      "Ich habe mich früher immer unwohl gefühlt, aktiv nach einer Bewertung zu fragen. Jetzt liegt die Karte an der Kasse und das Thema erledigt sich von selbst.",
    result: "3,9 → 4,7 Sterne",
  },
  {
    id: 3,
    author: "Tobias E.",
    business: "Autohaus Ehlert · Dortmund",
    industry: "Kfz-Werkstatt",
    rating: 5,
    quote:
      "Einmal eingerichtet, danach nie wieder angefasst. Kein Abo, keine App, kein Aufwand für mein Team. Genau so muss so etwas funktionieren.",
    result: "Platz 1 in der lokalen Suche",
  },
  {
    id: 4,
    author: "Lena B.",
    business: "Studio Nord Nails · Hamburg",
    industry: "Beauty",
    rating: 5,
    quote:
      "Die Verarbeitung ist wirklich hochwertig, das Schild sieht nicht nach Werbung aus. Passt bei uns optisch perfekt an den Empfang.",
    result: "+68 Bewertungen",
  },
  {
    id: 5,
    author: "Ahmet Y.",
    business: "Bistro Levante · Berlin",
    industry: "Gastronomie",
    rating: 5,
    quote:
      "Für uns war entscheidend, dass auch ältere Gäste klarkommen. Über den QR-Code auf der Rückseite klappt es bei jedem, auch ohne NFC.",
    result: "4,2 → 4,8 Sterne",
  },
  {
    id: 6,
    author: "Julia W.",
    business: "Praxis Dr. Weiß · Stuttgart",
    industry: "Praxis",
    rating: 5,
    quote:
      "Versand kam nach drei Tagen, fertig eingerichtet auf unser Google-Profil. Auspacken, hinstellen, läuft.",
    result: "+91 Bewertungen",
  },
];

const contactSchema = z.object({
  name: z.string().min(2, "Bitte gib deinen Namen an."),
  business: z.string().min(2, "Bitte gib deinen Betrieb an."),
  email: z.string().email("Bitte gib eine gültige E-Mail-Adresse an."),
  message: z.string().max(1000).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const reviewRouter = createTRPCRouter({
  all: publicProcedure.query(() => reviews),

  stats: publicProcedure.query(() => {
    const average =
      reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

    return {
      count: reviews.length,
      average: Math.round(average * 10) / 10,
    };
  }),

  /**
   * Nimmt eine Anfrage aus dem Kontaktformular entgegen und verschickt sie per
   * E-Mail (Resend) an die hinterlegte Zieladresse.
   */
  contact: publicProcedure.input(contactSchema).mutation(async ({ input }) => {
    const { error } = await resend.emails.send({
      from: `ReviewClick <${env.RESEND_FROM_EMAIL}>`,
      to: env.CONTACT_RECEIVER_EMAIL,
      replyTo: input.email,
      subject: `Neue Anfrage: ${input.business}`,
      text: [
        `Name: ${input.name}`,
        `Betrieb: ${input.business}`,
        `E-Mail: ${input.email}`,
        "",
        "Nachricht:",
        input.message ?? "(keine Angabe)",
      ].join("\n"),
    });

    if (error) {
      console.error("Resend-Versand fehlgeschlagen:", error);
      throw new Error("E-Mail konnte nicht versendet werden.");
    }

    return {
      ok: true as const,
      message: `Danke ${input.name}! Wir melden uns innerhalb von 24 Stunden bei dir.`,
    };
  }),
});
