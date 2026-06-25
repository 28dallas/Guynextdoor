import { Gem, TrendingUp, Zap } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { formatMoney } from "@/lib/utils";

const packages = [
  { name: "Basic", price: 49, icon: Gem, detail: "Standard visibility multiplier." },
  { name: "Standard", price: 129, icon: TrendingUp, detail: "Highlighted feed placement." },
  { name: "Premium", price: 299, icon: Zap, detail: "Top homepage ranking and aggressive boost weight." }
];

export default function TalentPage() {
  return (
    <AppShell>
      <main className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <p className="text-sm font-semibold uppercase text-champagne">Talent dashboard</p>
        <h1 className="mt-2 text-4xl font-semibold text-pearl">Boost visibility packages</h1>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {packages.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.name} className="glass-panel p-6">
                <Icon className="h-7 w-7 text-champagne" />
                <h2 className="mt-5 text-2xl font-semibold text-pearl">{item.name}</h2>
                <p className="mt-3 text-sm leading-6 text-smoke">{item.detail}</p>
                <p className="mt-6 text-3xl font-semibold text-champagne">{formatMoney(item.price)}</p>
                <button className="mt-6 w-full border border-champagne/35 px-4 py-3 font-semibold text-champagne transition hover:bg-champagne hover:text-ink">
                  Purchase Boost
                </button>
              </article>
            );
          })}
        </div>
      </main>
    </AppShell>
  );
}
