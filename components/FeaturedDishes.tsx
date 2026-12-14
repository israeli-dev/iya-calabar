"use client";

import { motion } from "framer-motion";
import { formatNaira } from "@/lib/format";

// Sample data only. Names and prices are placeholders.
const dishes = [
  {
    id: 1,
    name: "Afang Soup",
    description: "Afang leaves, periwinkle, assorted meat and stockfish.",
    price: 350000,
    emoji: "🍲",
  },
  {
    id: 2,
    name: "Edikang Ikong",
    description: "Rich vegetable soup with waterleaf and pumpkin leaves.",
    price: 400000,
    emoji: "🥬",
  },
  {
    id: 3,
    name: "Ekpang Nkukwo",
    description: "Grated cocoyam pottage slow-cooked in palm oil.",
    price: 300000,
    emoji: "🍃",
  },
  {
    id: 4,
    name: "Fisherman's Soup",
    description: "Fresh fish and seafood in a spicy, peppery broth.",
    price: 500000,
    emoji: "🐟",
  },
];

export default function FeaturedDishes() {
  return (
    <section id="dishes" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-gold">
          On the menu
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
          Available today
        </h2>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dishes.map((dish, i) => (
          <motion.article
            key={dish.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-2 hover:border-gold/60"
          >
            <div className="mb-5 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-gold/30 to-transparent text-6xl">
              {dish.emoji}
            </div>
            <h3 className="font-display text-xl font-semibold">{dish.name}</h3>
            <p className="mt-2 text-sm text-white/60">{dish.description}</p>
            <p className="mt-4 text-lg font-bold text-gold">
              {formatNaira(dish.price)}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}