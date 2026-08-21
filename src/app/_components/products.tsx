import Image from "next/image";
import Link from "next/link";

import { ArrowIcon, CheckIcon, NfcIcon, StarIcon } from "./icons";
import prod1 from "../../../public/prod12.jpeg";

interface Product {
  slug: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  features: string[];
  highlight?: string;
  accent: "gold" | "plain";
  image?: typeof prod1;
}

const products: Product[] = [
  {
    slug: "tischaufsteller",
    name: "Tischaufsteller",
    tagline: "Für Restaurants, Cafés und Bars",
    price: "39 €",
    priceNote: "pro Stück",
    features: [
      "Kompaktes Format: 12,75 × 7,6 cm",
      "Langlebiges PVC",
      "Standfuß, kippsicher",
      "Design beklebt",
    ],
    accent: "gold",
    image: prod1,
  },
];

export function Products() {
  return (
    <section id="produkte" className="border-y border-white/5 bg-ink-900/40">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">
            Produkte
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Der Tischaufsteller. Weitere Formate folgen.
          </h2>
          <p className="mt-4 text-white/55">
            Kommt fertig programmiert auf dein Google-Profil. Einmalpreis,
            kein Abo, keine laufenden Kosten.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 sm:max-w-3xl">
          {products.map((product) => (
            <article
              key={product.slug}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                product.accent === "gold"
                  ? "border-gold-500/50 bg-linear-to-b from-gold-500/10 to-transparent"
                  : "border-white/10 bg-ink-900"
              }`}
            >
              {product.highlight && (
                <span className="absolute -top-3 left-7 rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-ink-950">
                  {product.highlight}
                </span>
              )}

              <ProductPreview accent={product.accent} image={product.image} />

              <h3 className="mt-6 text-xl font-semibold text-white">
                {product.name}
              </h3>
              <p className="mt-1 text-sm text-white/50">{product.tagline}</p>

              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">
                  {product.price}
                </span>
                <span className="text-xs text-white/40">
                  {product.priceNote}
                </span>
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-white/65"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-mint-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="#anfrage"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  product.accent === "gold"
                    ? "bg-gold-500 text-ink-950 hover:bg-gold-400"
                    : "border border-white/15 text-white hover:border-white/40 hover:bg-white/5"
                }`}
              >
                Anfragen
                <ArrowIcon className="size-4" />
              </Link>
            </article>
          ))}

          <article className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 p-7 text-center">
            <div className="grid h-36 w-full place-items-center rounded-xl border border-dashed border-white/10">
              <span className="text-3xl text-white/20">+</span>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white/70">
              Weitere Formate
            </h3>
            <p className="mt-1 text-sm text-white/40">
              Es kommen bald noch mehr Produkte dazu.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/** Produktvorschau: zeigt ein Foto, falls vorhanden, sonst eine stilisierte Grafik. */
function ProductPreview({
  accent,
  image,
}: {
  accent: Product["accent"];
  image?: Product["image"];
}) {
  return (
    <div
      className={`grid place-items-center overflow-hidden rounded-xl border ${
        image ? "aspect-3/4 w-full" : "h-36"
      } ${
        accent === "gold"
          ? "border-gold-500/25 bg-ink-950/50"
          : "border-white/10 bg-ink-950/50"
      }`}
    >
      {image ? (
        <Image
          src={image}
          alt=""
          className="h-full w-full object-cover"
          placeholder="blur"
        />
      ) : (
        <div className="rounded-lg border border-white/10 bg-linear-to-br from-ink-700 to-ink-800 px-6 py-4 text-center shadow-lg">
          <NfcIcon className="mx-auto size-6 text-gold-500" />
          <p className="mt-2 text-xs font-semibold text-white">Bewerte uns</p>
          <div className="mt-1.5 flex justify-center gap-0.5 text-gold-500">
            {Array.from({ length: 5 }, (_, index) => (
              <StarIcon key={index} className="size-2.5" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
