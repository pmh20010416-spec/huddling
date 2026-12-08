import { Suspense } from "react";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-col gap-4 p-6">
      <h1 className="text-xl font-bold">운영자 로그인</h1>
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
