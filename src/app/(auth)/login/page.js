// src/app/(auth)/login/page.js
import LoginForm from "./LoginForm";

export const metadata = { title: "Login" };

export default async function LoginPage({ searchParams }) {
  const { callbackUrl } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <LoginForm callbackUrl={typeof callbackUrl === "string" ? callbackUrl : ""} />
    </main>
  );
}