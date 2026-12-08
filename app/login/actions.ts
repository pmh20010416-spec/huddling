"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase";

export type LoginState = { sentTo?: string; error?: string };

export async function sendLoginLink(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "이메일 형식이 맞지 않아요. 다시 확인해 주세요." };
  }

  const origin = (await headers()).get("origin");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${origin}/auth/callback` },
  });
  if (error) {
    return { error: "메일을 보내지 못했어요. 잠시 뒤 다시 해 주세요." };
  }
  return { sentTo: email };
}
