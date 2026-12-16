import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import FoodCard from "@/components/FoodCard";
import Reveal from "@/components/Reveal";
import MenuSkeleton from "@/components/MenuSkeleton";
import type { Food } from "@/lib/types";

async function DishGrid() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("foods")
    .select("id, name, description, price, image_url, is_available")
    .eq("is_available", true)
    .order("created_at")
    .limit(4);

  if (error) {
    console.error("Featured dishes error:", error.message);
  }

  const foods = (data ?? []) as Food[];

  if (foods.length === 0) {
    return (
      <p className="text-center text-white/60">
        Nothing is available right now. Please check back soon.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {foods.map((food, i) => (
        <Reveal key={food.id} delay={i * 0.12}>
          <FoodCard food={food} />
        </Reveal>
      ))}
    </div>
  );
}

export default function FeaturedDishes() {
  return (
    <section id="dishes" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-gold">
          On the menu
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
          Available today
        </h2>
      </div>

      <Suspense fallback={<MenuSkeleton />}>
        <DishGrid />
      </Suspense>

      <div className="mt-12 text-center">
        <Link
          href="/menu"
          className="inline-block rounded-full border border-gold px-8 py-3 font-semibold text-gold transition hover:bg-gold hover:text-black"
        >
          View full menu →
        </Link>
      </div>
    </section>
  );
}