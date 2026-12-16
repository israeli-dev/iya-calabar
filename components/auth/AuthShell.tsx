import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8">
        <Link
          href="/"
          className="font-display text-xl font-bold text-gold hover:brightness-110"
        >
          ← Iya Calabar
        </Link>
        <h1 className="font-display mt-6 text-3xl font-bold">{title}</h1>
        <p className="mb-8 mt-2 text-sm text-white/60">{subtitle}</p>
        {children}
      </div>
    </main>
  );
}