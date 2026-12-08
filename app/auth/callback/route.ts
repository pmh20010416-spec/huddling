import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase";

// 메일의 로그인 링크를 누르면 여기로 돌아온다. 링크의 code를 로그인 쿠키로 바꾼다.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/groups", request.url));
  }
  return NextResponse.redirect(new URL("/login?error=link", request.url));
}
