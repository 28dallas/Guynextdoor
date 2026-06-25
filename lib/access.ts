import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function hasUnlockedProfile(clientId: string, talentId: string) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("profile_unlocks")
    .select("id")
    .eq("client_id", clientId)
    .eq("talent_id", talentId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return Boolean(data);
}
