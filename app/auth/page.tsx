import { LockKeyhole, UserRoundPlus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { signIn, signUp } from "./actions";

export default async function AuthPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <AppShell>
      <main className="mx-auto grid max-w-6xl gap-6 px-5 py-10 lg:grid-cols-2 lg:px-8">
        <section className="glass-panel p-6">
          <UserRoundPlus className="h-7 w-7 text-champagne" />
          <h1 className="mt-5 text-3xl font-semibold text-pearl">Create verified account</h1>
          <p className="mt-3 text-sm leading-6 text-smoke">
            Signup stores the selected role in auth metadata. The database trigger creates a matching
            profile and wallet.
          </p>
          <form action={signUp} className="mt-6 grid gap-4">
            <input name="full_name" className="border border-pearl/10 bg-navy px-4 py-3 text-pearl" placeholder="Legal name" required />
            <input name="age" type="number" min={18} className="border border-pearl/10 bg-navy px-4 py-3 text-pearl" placeholder="Age" required />
            <select name="role" className="border border-pearl/10 bg-navy px-4 py-3 text-pearl">
              <option value="client">Sponsor</option>
              <option value="talent">Talent</option>
            </select>
            <input name="email" type="email" className="border border-pearl/10 bg-navy px-4 py-3 text-pearl" placeholder="Email" required />
            <input name="password" type="password" minLength={8} className="border border-pearl/10 bg-navy px-4 py-3 text-pearl" placeholder="Password" required />
            <button className="bg-champagne px-5 py-3 font-semibold text-ink transition hover:bg-pearl">
              Start KYC
            </button>
          </form>
        </section>
        <section className="glass-panel p-6">
          <LockKeyhole className="h-7 w-7 text-champagne" />
          <h2 className="mt-5 text-3xl font-semibold text-pearl">Sign in</h2>
          <p className="mt-3 text-sm leading-6 text-smoke">
            Existing users return to discovery, dashboards, chats, and active meetup tracking.
          </p>
          {params.error ? (
            <p className="mt-5 border border-crimson/50 bg-crimson/20 p-3 text-sm text-pearl">
              {params.error}
            </p>
          ) : null}
          <form action={signIn} className="mt-6 grid gap-4">
            <input name="email" type="email" className="border border-pearl/10 bg-navy px-4 py-3 text-pearl" placeholder="Email" required />
            <input name="password" type="password" className="border border-pearl/10 bg-navy px-4 py-3 text-pearl" placeholder="Password" required />
            <button className="border border-champagne/35 px-5 py-3 font-semibold text-champagne transition hover:bg-champagne hover:text-ink">
              Enter
            </button>
          </form>
        </section>
      </main>
    </AppShell>
  );
}
