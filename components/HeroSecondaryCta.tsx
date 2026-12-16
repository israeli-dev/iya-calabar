import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const buttonClass =
  "rounded-full border border-white/30 px-8 py-3 font-semibold transition hover:border-gold hover:text-gold";

export default async function HeroSecondaryCta() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims) {
    return (
      <Link href="/menu" className={buttonClass}>
        View full menu
      </Link>
    );
  }

  return (
    <Link href="/signup" className={buttonClass}>
      Create account
    </Link>
  );
}