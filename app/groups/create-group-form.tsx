"use client";

import { useActionState } from "react";
import { createGroup, type CreateGroupState } from "./actions";

export function CreateGroupForm() {
  const [state, formAction, pending] = useActionState<CreateGroupState, FormData>(createGroup, {});
  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="name">새 모임 그룹 이름</label>
      <div className="flex gap-2">
        <input id="name" name="name" placeholder="예: 화요 독서모임" className="flex-1 rounded border px-3 py-2" />
        <button disabled={pending} className="rounded bg-black px-3 py-2 text-white disabled:opacity-50">
          {pending ? "만드는 중…" : "만들기"}
        </button>
      </div>
      <p aria-live="polite" className="text-red-600">{state.error}</p>
    </form>
  );
}
