import { BadgeCheck, LockKeyhole, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { formatMoney } from "@/lib/utils";
import type { TalentCard as TalentCardType } from "@/lib/types";

export function TalentCard({ talent, unlocked = false }: { talent: TalentCardType; unlocked?: boolean }) {
  const visiblePhotos = unlocked ? talent.photos : talent.photos.slice(0, 3);

  return (
    <article className="glass-panel overflow-hidden">
      <div className="grid grid-cols-3 gap-1.5 p-1.5">
        {visiblePhotos.map((photo) => (
          <div key={photo} className="aspect-[3/4] overflow-hidden bg-ink">
            <img src={photo} alt="" className="h-full w-full object-cover" draggable={false} />
          </div>
        ))}
        {!unlocked && talent.photos.slice(3).map((photo) => (
          <div key={photo} className="grid aspect-[3/4] place-items-center bg-ink/90 text-champagne">
            <LockKeyhole className="h-5 w-5" />
          </div>
        ))}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-pearl">
              {talent.displayName}
              {talent.verified ? <BadgeCheck className="h-5 w-5 text-champagne" /> : null}
            </h2>
            <p className="mt-1 flex items-center gap-2 text-sm text-smoke">
              <MapPin className="h-4 w-4 text-champagne" />
              {talent.city} · {talent.age}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 bg-crimson px-2.5 py-1 text-xs font-semibold uppercase text-pearl">
            <Sparkles className="h-3.5 w-3.5" />
            {talent.boostedTier}
          </span>
        </div>
        <p className="mt-4 text-sm leading-6 text-smoke">
          {unlocked ? talent.fullBio : talent.previewBio}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div className="border border-pearl/10 bg-pearl/[0.04] p-3">
            <p className="text-smoke">Unlock</p>
            <p className="mt-1 font-semibold text-pearl">{formatMoney(talent.unlockPrice)}</p>
          </div>
          <div className="border border-pearl/10 bg-pearl/[0.04] p-3">
            <p className="text-smoke">Hourly</p>
            <p className="mt-1 font-semibold text-pearl">{formatMoney(talent.hourlyRate)}</p>
          </div>
        </div>
        <div className="mt-5 flex gap-3">
          <button className="inline-flex flex-1 items-center justify-center gap-2 bg-champagne px-4 py-3 font-semibold text-ink transition hover:bg-pearl">
            {unlocked ? <MessageCircle className="h-4 w-4" /> : <LockKeyhole className="h-4 w-4" />}
            {unlocked ? "Open Chat" : "Unlock"}
          </button>
          <button className="border border-champagne/35 px-4 py-3 font-semibold text-champagne transition hover:bg-champagne hover:text-ink">
            Meet
          </button>
        </div>
      </div>
    </article>
  );
}
