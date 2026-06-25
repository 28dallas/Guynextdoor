import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(_request: Request, context: { params: Promise<{ talentId: string }> }) {
  const { talentId } = await context.params;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: unlock, error: unlockError } = await supabase
    .from("profile_unlocks")
    .select("id")
    .eq("client_id", user.id)
    .eq("talent_id", talentId)
    .maybeSingle();

  if (unlockError) {
    return NextResponse.json({ error: unlockError.message }, { status: 500 });
  }

  if (!unlock) {
    return NextResponse.json({ error: "Profile must be unlocked before chat." }, { status: 403 });
  }

  const { data, error } = await supabase
    .from("messages")
    .select("id, sender_id, recipient_id, body, created_at")
    .or(`and(sender_id.eq.${user.id},recipient_id.eq.${talentId}),and(sender_id.eq.${talentId},recipient_id.eq.${user.id})`)
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ messages: data });
}

export async function POST(request: Request, context: { params: Promise<{ talentId: string }> }) {
  const { talentId } = await context.params;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { body } = (await request.json()) as { body?: string };
  if (!body?.trim()) {
    return NextResponse.json({ error: "Message body is required." }, { status: 400 });
  }

  const { data: unlock } = await supabase
    .from("profile_unlocks")
    .select("id")
    .eq("client_id", user.id)
    .eq("talent_id", talentId)
    .maybeSingle();

  if (!unlock) {
    return NextResponse.json({ error: "Profile must be unlocked before chat." }, { status: 403 });
  }

  const { data, error } = await supabase
    .from("messages")
    .insert({ sender_id: user.id, recipient_id: talentId, body: body.trim() })
    .select("id, sender_id, recipient_id, body, created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: data }, { status: 201 });
}
