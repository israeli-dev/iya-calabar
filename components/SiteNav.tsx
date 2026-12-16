import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import AuthButtons from "@/components/AuthButtons";

export default function SiteNav() {
  return (
    <Navbar
      authSlot={
        <Suspense fallback={<div className="h-9 w-36" />}>
          <AuthButtons />
        </Suspense>
      }
    />
  );
}