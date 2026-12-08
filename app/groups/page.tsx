import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { signOut } from "./actions";

export default function GroupsPage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 p-6">
      <h1 className="text-xl font-bold">내 모임 그룹</h1>
      <Suspense fallback={<p>불러오는 중…</p>}>
        <Me />
      </Suspense>
    </main>
  );
}

async function Me() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  return (
    <div className="flex items-center justify-between rounded border p-3">
      <span>{data.user.email}</span>
      <form action={signOut}>
        <button className="rounded border px-3 py-1">로그아웃</button>
      </form>
    </div>
  );
}
