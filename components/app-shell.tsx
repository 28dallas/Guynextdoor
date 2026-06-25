import Link from "next/link";
import Image from "next/image";
import { LockKeyhole, UserRoundCheck } from "lucide-react";

const logoSrc = "/logo/WhatsApp_Image_2026-06-23_at_2.10.25_PM-removebg-preview.png";

const nav = [
  { href: "/discover", label: "Discover" },
  { href: "/talent", label: "Talent" },
  { href: "/meetups", label: "Meetups" },
  { href: "/auth", label: "Auth" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-pearl">
      <header className="sticky top-0 z-40 border-b border-champagne/15 bg-navy/85 backdrop-blur">
        <div className="mx-auto flex h-[88px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center overflow-hidden">
              <Image
                src={logoSrc}
                alt="GuyNextDoor logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
                priority
              />
            </span>
            <span className="text-lg font-semibold tracking-normal">GuyNextDoor</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-smoke md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-champagne">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 border border-champagne/30 px-4 py-2 text-sm font-semibold text-champagne transition hover:bg-champagne hover:text-ink"
          >
            <UserRoundCheck className="h-4 w-4" />
            Verify
          </Link>
        </div>
      </header>
      <div className="privacy-surface">{children}</div>
      <div className="fixed bottom-4 right-4 hidden items-center gap-2 border border-crimson/40 bg-ink/90 px-3 py-2 text-xs text-smoke shadow-luxe md:flex">
        <LockKeyhole className="h-3.5 w-3.5 text-champagne" />
        Protected media surfaces active
      </div>
    </div>
  );
}
