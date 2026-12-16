import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = { title: "Log in | Iya Calabar" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to order your favourite Calabar dishes."
    >
      <LoginForm />
    </AuthShell>
  );
}