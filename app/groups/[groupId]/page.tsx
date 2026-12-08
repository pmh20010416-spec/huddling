import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase";
import { CopyButton } from "./copy-button";

export default function GroupPage({ params }: PageProps<"/groups/[groupId]">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 p-6">
      <Link href="/groups" className="text-sm text-gray-500">← 내 모임 그룹</Link>
      <Suspense fallback={<p>불러오는 중…</p>}>
        <Group params={params} />
      </Suspense>
    </main>
  );
}

async function Group({ params }: Pick<PageProps<"/groups/[groupId]">, "params">) {
  const { groupId } = await params;
  const supabase = await createClient();
  // 내 그룹이 아니면 권한 규칙(RLS) 때문에 아무것도 돌아오지 않는다. 주소가 이상해도(error) 같은 안내를 보여 준다.
  const { data: group } = await supabase.from("groups").select("name, link_code").eq("id", groupId).maybeSingle();

  if (!group) return <p>모임 그룹을 찾을 수 없어요.</p>;

  const h = await headers();
  const link = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}/a/${group.link_code}`;

  return (
    <>
      <h1 className="text-xl font-bold">{group.name}</h1>
      <section className="flex flex-col gap-2 rounded border p-3">
        <h2 className="font-semibold">출석 링크</h2>
        <p className="text-sm text-gray-500">단톡방 공지에 고정해 두고 매주 같은 링크를 쓰세요.</p>
        <div className="flex items-center gap-2">
          <code className="flex-1 break-all rounded bg-gray-100 px-2 py-1 text-sm">{link}</code>
          <CopyButton text={link} />
        </div>
      </section>
    </>
  );
}
