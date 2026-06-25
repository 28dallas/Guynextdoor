"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type TrackingState = "idle" | "tracking" | "blocked" | "unsupported" | "error";

export function useGeolocationTracker(profileId?: string) {
  const [state, setState] = useState<TrackingState>("idle");

  useEffect(() => {
    if (!profileId) {
      return;
    }

    if (!("geolocation" in navigator)) {
      setState("unsupported");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        setState("tracking");
        await supabase.from("location_pings").insert({
          profile_id: profileId,
          location: `POINT(${position.coords.longitude} ${position.coords.latitude})`,
          accuracy_meters: position.coords.accuracy
        });
      },
      () => setState("blocked"),
      {
        enableHighAccuracy: true,
        maximumAge: 30_000,
        timeout: 15_000
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [profileId]);

  return state;
}
