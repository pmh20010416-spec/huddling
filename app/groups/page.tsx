import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { signOut } from "./actions";
import { CreateGroupForm } from "./create-group-form";

export default function GroupsPage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 p-6">
      <h1 className="text-xl font-bold">내 모임 그룹</h1>
      <Suspense fallback={<p>불러오는 중…</p>}>
        <Me />
        <MyGroups />
      </Suspense>
      <CreateGroupForm />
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

async function MyGroups() {
  const supabase = await createClient();
  // 권한 규칙(RLS) 덕분에 내가 운영자인 그룹만 돌아온다.
  const { data: groups } = await supabase.from("groups").select("id, name").order("created_at");

  if (!groups?.length) return <p className="text-gray-500">아직 모임 그룹이 없어요.</p>;
  return (
    <ul className="flex flex-col gap-2">
      {groups.map((g) => (
        <li key={g.id}>
          <Link href={`/groups/${g.id}`} className="block rounded border p-3 hover:bg-gray-50">
            {g.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
