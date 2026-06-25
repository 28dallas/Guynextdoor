import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const radiusMeters = Number(Deno.env.get("PROXIMITY_RADIUS_METERS") ?? "50");

Deno.serve(async () => {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response("Missing Supabase environment", { status: 500 });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false }
  });

  const { data: meetups, error } = await supabase
    .from("active_meetups")
    .select("id, client_id, talent_id, hourly_rate_cents, last_billing_cycle")
    .eq("status", "active");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  const results = [];
  const now = Date.now();

  for (const meetup of meetups ?? []) {
    const elapsedMs = now - new Date(meetup.last_billing_cycle).getTime();
    if (elapsedMs < 60 * 60 * 1000) {
      results.push({ meetup_id: meetup.id, status: "skipped_not_full_hour" });
      continue;
    }

    const { data: proximity, error: proximityError } = await supabase.rpc("meetup_participants_within_radius", {
      meetup_id_input: meetup.id,
      radius_meters_input: radiusMeters
    });

    if (proximityError || proximity !== true) {
      results.push({ meetup_id: meetup.id, status: "skipped_outside_radius" });
      continue;
    }

    const { error: billingError } = await supabase.rpc("bill_meetup_hour", {
      meetup_id_input: meetup.id
    });

    results.push({
      meetup_id: meetup.id,
      status: billingError ? "billing_failed" : "billed",
      error: billingError?.message
    });
  }

  return Response.json({ radius_meters: radiusMeters, results });
});
