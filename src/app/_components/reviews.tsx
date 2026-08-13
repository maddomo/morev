"use client";

import type { Review } from "~/server/api/routers/review";
import { api } from "~/trpc/react";

import { GoogleIcon, StarIcon, StarRating } from "./icons";

export function Reviews() {
  const [reviews] = api.review.all.useSuspenseQuery();
  const [stats] = api.review.stats.useSuspenseQuery();

  return (
    <section id="bewertungen" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">
              Bewertungen
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Was meine Kunden sagen
            </h2>
            <p className="mt-4 text-white/55">
              Betriebe, die ihre Schilder seit mindestens drei Monaten im
              Einsatz haben.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-ink-900 px-5 py-4">
            <GoogleIcon className="size-9" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">
                  {stats.average.toFixed(1)}
                </span>
                <StarRating rating={Math.round(stats.average)} />
              </div>
              <p className="mt-0.5 text-xs text-white/45">
                aus {stats.count} Bewertungen
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Endlos laufende Reihe – bei Hover und reduzierter Bewegung pausiert sie */}
      <div className="relative mt-12 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-ink-950 to-transparent sm:w-32"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-ink-950 to-transparent sm:w-32"
        />

        <div className="marquee-track flex w-max animate-marquee gap-5 px-5">
          {[...reviews, ...reviews].map((review, index) => (
            <ReviewCard
              key={`${review.id}-${index}`}
              review={review}
              // Die zweite Hälfte ist nur eine visuelle Kopie für die Endlosschleife
              aria-hidden={index >= reviews.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  review,
  ...props
}: { review: Review } & React.HTMLAttributes<HTMLElement>) {
  return (
    <figure
      className="flex w-80 shrink-0 flex-col rounded-2xl border border-white/10 bg-ink-900 p-6 transition hover:border-white/25"
      {...props}
    >
      <div className="flex items-center justify-between">
        <StarRating rating={review.rating} />
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/50">
          {review.industry}
        </span>
      </div>

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/70">
        „{review.quote}“
      </blockquote>

      <figcaption className="mt-5 border-t border-white/10 pt-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold-500/15 text-sm font-semibold text-gold-400">
            {review.author.charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {review.author}
            </p>
            <p className="truncate text-xs text-white/45">{review.business}</p>
          </div>
        </div>
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-mint-400">
          <StarIcon className="size-3" />
          {review.result}
        </p>
      </figcaption>
    </figure>
  );
}
