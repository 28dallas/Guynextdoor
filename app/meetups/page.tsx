"use client";

import { Activity, MapPinned, WalletCards } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useGeolocationTracker } from "@/hooks/use-geolocation-tracker";

export default function MeetupsPage() {
  const trackingState = useGeolocationTracker(undefined);

  return (
    <AppShell>
      <main className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
        <p className="text-sm font-semibold uppercase text-champagne">Active meetups</p>
        <h1 className="mt-2 text-4xl font-semibold text-pearl">Hourly proximity engine</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="border border-pearl/10 bg-pearl/[0.04] p-5">
            <MapPinned className="h-6 w-6 text-champagne" />
            <p className="mt-4 text-sm text-smoke">Radius</p>
            <p className="mt-1 text-2xl font-semibold text-pearl">50m</p>
          </div>
          <div className="border border-pearl/10 bg-pearl/[0.04] p-5">
            <Activity className="h-6 w-6 text-champagne" />
            <p className="mt-4 text-sm text-smoke">Tracker</p>
            <p className="mt-1 text-2xl font-semibold text-pearl">{trackingState}</p>
          </div>
          <div className="border border-pearl/10 bg-pearl/[0.04] p-5">
            <WalletCards className="h-6 w-6 text-champagne" />
            <p className="mt-4 text-sm text-smoke">Billing</p>
            <p className="mt-1 text-2xl font-semibold text-pearl">15 min checks</p>
          </div>
        </div>
        <section className="mt-8 border border-champagne/20 bg-ink/70 p-6">
          <h2 className="text-xl font-semibold text-pearl">Tracking contract</h2>
          <p className="mt-3 text-sm leading-6 text-smoke">
            In production, pass the authenticated profile id into the geolocation hook only after a
            paid meetup starts. Each ping writes to `location_pings`; the Edge Function bills full
            additional hours only when both latest coordinates remain within the configured radius.
          </p>
        </section>
      </main>
    </AppShell>
  );
}
