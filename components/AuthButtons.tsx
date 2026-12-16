import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/(auth)/actions";

export default async function AuthButtons() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <>
        <Link href="/login" className="hover:text-gold">
          Log in
        </Link>
        <Link
          href="/signup"
          className="rounded-full bg-gold px-5 py-2 font-semibold text-black transition hover:brightness-110"
        >
          Sign up
        </Link>
      </>
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const firstName = profile?.full_name?.split(" ")[0] ?? "there";

  return (
    <>
      {profile?.role === "admin" && (
        <Link href="/admin" className="hover:text-gold">
          Admin
        </Link>
      )}
      <span className="hidden text-white/70 sm:block">Hi, {firstName}</span>
      <form action={logout}>
        <button
          type="submit"
          className="rounded-full border border-white/30 px-5 py-2 font-semibold transition hover:border-gold hover:text-gold"
        >
          Log out
        </button>
      </form>
    </>
  );
}