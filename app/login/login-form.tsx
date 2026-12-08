"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { sendLoginLink, type LoginState } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(sendLoginLink, {});
  const linkFailed = useSearchParams().get("error") === "link";

  if (state.sentTo) {
    return (
      <p className="rounded border p-4">
        <b>{state.sentTo}</b>로 메일을 보냈어요. 메일의 로그인 링크를 <b>이 브라우저에서</b> 눌러 주세요.
      </p>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="email">운영자 이메일</label>
      <input
        id="email"
        name="email"
        type="text"
        inputMode="email"
        autoComplete="email"
        className="rounded border px-3 py-2"
      />
      <button disabled={pending} className="rounded bg-black px-3 py-2 text-white disabled:opacity-50">
        {pending ? "보내는 중…" : "로그인 링크 받기"}
      </button>
      <p aria-live="polite" className="text-red-600">
        {state.error ?? (linkFailed ? "로그인 링크가 만료됐거나 다른 브라우저에서 열었어요. 다시 받아 주세요." : "")}
      </p>
    </form>
  );
}
