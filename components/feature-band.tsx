import { BadgeCheck, MapPinned, MessageCircle } from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "KYC gated",
    body: "Role-bound accounts stay restricted until identity and face verification are approved."
  },
  {
    icon: MessageCircle,
    title: "Paid unlocks",
    body: "Sponsors see three previews first. Full galleries and chat require an unlock record."
  },
  {
    icon: MapPinned,
    title: "Hourly proximity",
    body: "Meetups reconcile location pings with billing cycles before crediting Talent balances."
  }
];

export function FeatureBand() {
  return (
    <div className="mt-12 grid gap-3 md:grid-cols-3">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <article key={feature.title} className="border border-pearl/10 bg-pearl/[0.04] p-4">
            <Icon className="mb-4 h-5 w-5 text-champagne" />
            <h2 className="text-sm font-semibold text-pearl">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-smoke">{feature.body}</p>
          </article>
        );
      })}
    </div>
  );
}
