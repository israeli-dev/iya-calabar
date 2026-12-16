import { Suspense } from "react";
import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import HeroSecondaryCta from "@/components/HeroSecondaryCta";
import FeaturedDishes from "@/components/FeaturedDishes";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <SiteNav />
      <Hero
        secondaryCta={
          <Suspense fallback={<div className="h-12 w-44" />}>
            <HeroSecondaryCta />
          </Suspense>
        }
      />
      <FeaturedDishes />
      <Footer />
    </main>
  );
}