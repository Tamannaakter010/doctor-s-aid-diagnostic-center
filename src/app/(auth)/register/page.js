// src/app/(auth)/register/page.js
import RegisterForm from "./RegisterForm";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <RegisterForm />
    </main>
  );
}