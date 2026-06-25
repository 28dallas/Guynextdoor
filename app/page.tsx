import Link from "next/link";
import { ShieldCheck, Sparkles, TimerReset } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { FeatureBand } from "@/components/feature-band";
import { PreviewDeck } from "@/components/preview-deck";

export default function HomePage() {
  return (
    <AppShell>
      <main className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-7xl items-center gap-10 px-5 py-8 lg:grid-cols-[1fr_460px] lg:px-8">
        <section className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 border border-champagne/30 bg-champagne/10 px-3 py-1 text-sm text-champagne">
            <ShieldCheck className="h-4 w-4" />
            Verified access only
          </div>
          <h1 className="text-5xl font-semibold leading-tight text-pearl md:text-7xl">
            GuyNextDoor
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-smoke">
            A private, premium marketplace where Sponsors unlock verified Talent, open discreet
            conversations, and manage location-aware meetup time with confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 bg-champagne px-5 py-3 font-semibold text-ink transition hover:bg-pearl"
            >
              <Sparkles className="h-4 w-4" />
              Begin Verification
            </Link>
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 border border-champagne/40 px-5 py-3 font-semibold text-pearl transition hover:bg-pearl/10"
            >
              <TimerReset className="h-4 w-4" />
              Preview Discovery
            </Link>
          </div>
          <FeatureBand />
        </section>
        <PreviewDeck />
      </main>
    </AppShell>
  );
}
