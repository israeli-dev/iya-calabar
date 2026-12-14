"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(11,7,5,0.55), rgba(11,7,5,0.95)), url('/images/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-gold/20 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 text-sm uppercase tracking-[0.4em] text-gold"
        >
          Authentic Calabar Kitchen
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-display text-5xl font-bold leading-tight sm:text-7xl"
        >
          Taste the soul of <span className="text-gold">Calabar</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mx-auto mt-6 max-w-xl text-lg text-white/75"
        >
          Rich soups and home-style dishes, cooked fresh daily. See what is
          available today and order in minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#dishes"
            className="rounded-full bg-gold px-8 py-3 font-semibold text-black transition hover:brightness-110"
          >
            See today&apos;s food
          </a>
          <Link
            href="/signup"
            className="rounded-full border border-white/30 px-8 py-3 font-semibold transition hover:border-gold hover:text-gold"
          >
            Create account
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 text-2xl text-gold/70"
      >
        ↓
      </motion.div>
    </section>
  );
}