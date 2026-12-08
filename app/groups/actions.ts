"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase";

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export type CreateGroupState = { error?: string };

export async function createGroup(_prev: CreateGroupState, formData: FormData): Promise<CreateGroupState> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "모임 그룹 이름을 넣어 주세요." };

  const supabase = await createClient();
  const { error } = await supabase.rpc("create_group", { group_name: name });
  if (error) return { error: "모임 그룹을 만들지 못했어요. 잠시 뒤 다시 해 주세요." };

  revalidatePath("/groups");
  return {};
}
