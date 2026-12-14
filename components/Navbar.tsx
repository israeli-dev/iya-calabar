"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 py-3 backdrop-blur-md" : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-wide text-gold"
        >
          Iya Calabar
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <a href="#dishes" className="hidden hover:text-gold sm:block">
            Menu
          </a>
          <a href="#visit" className="hidden hover:text-gold sm:block">
            Visit us
          </a>
          <Link href="/login" className="hover:text-gold">
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-gold px-5 py-2 font-semibold text-black transition hover:brightness-110"
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}