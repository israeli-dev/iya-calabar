import { createClient } from "@/lib/supabase/server";
import FoodCard from "@/components/FoodCard";
import Reveal from "@/components/Reveal";
import type { Category } from "@/lib/types";

export default async function MenuList() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select(
      "id, name, sort_order, foods(id, name, description, price, image_url, is_available)"
    )
    .order("sort_order")
    .order("name", { referencedTable: "foods" });

  if (error) {
    console.error("Menu error:", error.message);
    return (
      <p className="text-center text-white/60">
        We couldn&apos;t load the menu right now. Please try again shortly.
      </p>
    );
  }

  const categories = ((data ?? []) as unknown as Category[]).filter(
    (c) => c.foods.length > 0
  );

  if (categories.length === 0) {
    return (
      <p className="text-center text-white/60">
        The menu is being updated. Please check back soon.
      </p>
    );
  }

  return (
    <div className="space-y-16">
      {categories.map((category) => (
        <section key={category.id}>
          <h2 className="font-display mb-6 border-b border-gold/30 pb-3 text-3xl font-bold">
            {category.name}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {category.foods.map((food, i) => (
              <Reveal key={food.id} delay={Math.min(i * 0.08, 0.4)}>
                <FoodCard food={food} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}