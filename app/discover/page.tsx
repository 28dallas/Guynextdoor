import { AppShell } from "@/components/app-shell";
import { TalentCard } from "@/components/talent-card";
import { sampleTalent } from "@/lib/sample-data";

export default function DiscoverPage() {
  return (
    <AppShell>
      <main className="mx-auto w-full max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase text-champagne">Sponsor discovery</p>
            <h1 className="mt-2 text-4xl font-semibold text-pearl">Curated verified Talent</h1>
          </div>
          <p className="max-w-xl text-sm leading-6 text-smoke">
            Locked cards expose only three public previews. Full media, personal details, and chat
            activate after the Sponsor purchases the profile unlock.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {sampleTalent.map((talent, index) => (
            <TalentCard key={talent.id} talent={talent} unlocked={index === 0} />
          ))}
        </div>
      </main>
    </AppShell>
  );
}
