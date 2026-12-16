import { formatNaira } from "@/lib/format";
import type { Food } from "@/lib/types";

export default function FoodCard({ food }: { food: Food }) {
  return (
    <article
      className={`overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-2 hover:border-gold/60 ${
        food.is_available ? "" : "opacity-60"
      }`}
    >
      <div className="relative mb-5 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-gold/30 to-transparent text-6xl">
        🍽️
        {!food.is_available && (
          <span className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold">
            Sold out
          </span>
        )}
      </div>
      <h3 className="font-display text-xl font-semibold">{food.name}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-white/60">
        {food.description}
      </p>
      <p className="mt-4 text-lg font-bold text-gold">
        {formatNaira(food.price)}
      </p>
    </article>
  );
}