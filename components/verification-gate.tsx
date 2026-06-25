import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export function VerificationGate({ verified, children }: { verified: boolean; children: React.ReactNode }) {
  if (verified) {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto max-w-2xl border border-champagne/25 bg-ink/70 p-8 text-center shadow-luxe">
      <ShieldAlert className="mx-auto h-10 w-10 text-champagne" />
      <h1 className="mt-5 text-3xl font-semibold text-pearl">Verification required</h1>
      <p className="mt-3 text-sm leading-6 text-smoke">
        Marketplace access unlocks after identity verification, selfie matching, and role approval.
      </p>
      <Link
        href="/onboarding"
        className="mt-6 inline-flex bg-champagne px-5 py-3 font-semibold text-ink transition hover:bg-pearl"
      >
        Continue Onboarding
      </Link>
    </div>
  );
}
