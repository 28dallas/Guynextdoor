import { Camera, FileBadge, ShieldCheck, UserRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";

const steps = [
  {
    icon: UserRound,
    title: "Role selection",
    body: "Sponsors and Talent receive separate policies, dashboards, and marketplace permissions."
  },
  {
    icon: FileBadge,
    title: "Government ID",
    body: "Production builds should connect Persona, Stripe Identity, or AWS Rekognition review."
  },
  {
    icon: Camera,
    title: "Live selfie match",
    body: "Account access remains limited until the verification webhook marks the profile approved."
  },
  {
    icon: ShieldCheck,
    title: "Private access",
    body: "Verified users can browse, unlock, chat, boost, and start tracked meetups."
  }
];

export default function OnboardingPage() {
  return (
    <AppShell>
      <main className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
        <p className="text-sm font-semibold uppercase text-champagne">KYC onboarding</p>
        <h1 className="mt-2 text-4xl font-semibold text-pearl">Verification before access</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="border border-pearl/10 bg-pearl/[0.04] p-6">
                <Icon className="h-7 w-7 text-champagne" />
                <h2 className="mt-5 text-xl font-semibold text-pearl">{step.title}</h2>
                <p className="mt-3 text-sm leading-6 text-smoke">{step.body}</p>
              </article>
            );
          })}
        </div>
        <form className="mt-8 grid gap-4 border border-champagne/20 bg-ink/70 p-6">
          <label className="grid gap-2 text-sm text-smoke">
            Account role
            <select className="border border-pearl/10 bg-navy px-4 py-3 text-pearl">
              <option>Sponsor</option>
              <option>Talent</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm text-smoke">
            Legal name
            <input className="border border-pearl/10 bg-navy px-4 py-3 text-pearl" placeholder="Name on ID" />
          </label>
          <button className="w-fit bg-champagne px-5 py-3 font-semibold text-ink transition hover:bg-pearl">
            Save verification draft
          </button>
        </form>
      </main>
    </AppShell>
  );
}
