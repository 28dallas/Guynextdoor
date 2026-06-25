import { LockKeyhole, MapPin } from "lucide-react";
import { sampleTalent } from "@/lib/sample-data";

export function PreviewDeck() {
  const talent = sampleTalent[0];

  return (
    <aside className="glass-panel p-4">
      <div className="grid grid-cols-3 gap-2">
        {talent.photos.slice(0, 3).map((photo) => (
          <div key={photo} className="aspect-[3/4] overflow-hidden bg-ink">
            <img src={photo} alt="" className="h-full w-full object-cover" draggable={false} />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-pearl">{talent.displayName}</h2>
          <p className="mt-1 flex items-center gap-2 text-sm text-smoke">
            <MapPin className="h-4 w-4 text-champagne" />
            {talent.city} · {talent.age}
          </p>
        </div>
        <span className="bg-crimson px-3 py-1 text-xs font-semibold text-pearl">Locked</span>
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-smoke">{talent.previewBio}</p>
      <button className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-champagne px-4 py-3 font-semibold text-ink transition hover:bg-pearl">
        <LockKeyhole className="h-4 w-4" />
        Unlock Full Profile
      </button>
    </aside>
  );
}
