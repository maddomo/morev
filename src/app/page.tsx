import { Suspense } from "react";

import { Contact } from "~/app/_components/contact";
import { Faq } from "~/app/_components/faq";
import { Footer } from "~/app/_components/footer";
import { Hero, TrustBar } from "~/app/_components/hero";
import { HowItWorks } from "~/app/_components/how-it-works";
import { Nav } from "~/app/_components/nav";
import { Products } from "~/app/_components/products";
import { Reviews } from "~/app/_components/reviews";
import { api, HydrateClient } from "~/trpc/server";

export default async function Home() {
  const stats = await api.review.stats();

  // Damit die Bewertungs-Reihe auf dem Client sofort gefüllt ist
  void api.review.all.prefetch();
  void api.review.stats.prefetch();
  //<TrustBar>
  /**<Suspense fallback={<div className="h-96" />}>
          <Reviews />
        </Suspense>
        
  */

  return (
    <HydrateClient>
      <Nav />
      <main>
        <Hero reviewCount={stats.count} average={stats.average} />
        <HowItWorks />
        <Products />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </HydrateClient>
  );
}
