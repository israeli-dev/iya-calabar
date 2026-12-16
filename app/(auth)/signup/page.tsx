import AuthShell from "@/components/auth/AuthShell";
import SignupForm from "@/components/auth/SignupForm";

export const metadata = { title: "Sign up | Iya Calabar" };

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Sign up to order food and track your orders."
    >
      <SignupForm />
    </AuthShell>
  );
}