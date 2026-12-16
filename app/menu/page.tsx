import { Suspense } from "react";
import SiteNav from "@/components/SiteNav"; 
import Footer from "@/components/Footer";
import MenuList from "@/components/MenuList";
import MenuSkeleton from "@/components/MenuSkeleton";

export const metadata = {
  title: "Menu | Iya Calabar",
  description: "See everything on the Iya Calabar menu, with prices.",
};

export default function MenuPage() {
  return (
    <main>
      <SiteNav />
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-32">
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-gold">
            Iya Calabar
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-6xl">
            Our Menu
          </h1>
        </div>
        <Suspense fallback={<MenuSkeleton />}>
          <MenuList />
        </Suspense>
      </section>
      <Footer />
    </main>
  );
}