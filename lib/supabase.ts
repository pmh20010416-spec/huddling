import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";

// 서버에서만 쓴다. 로그인 상태는 쿠키에 있다. 공개 키만 쓰고, 비밀 키는 여기서 쓰지 않는다.
export async function createClient() {
  // Supabase는 로그인 만료 확인에 현재 시각을 쓴다. 미리 그려 두는 단계(prerender)에서 돌지 않게 요청 때까지 기다린다.
  await connection();
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll(list) {
          try {
            list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // 화면을 그리는 중에는 쿠키를 쓸 수 없다. 로그인 연장은 proxy.ts가 맡는다.
          }
        },
      },
    },
  );
}
