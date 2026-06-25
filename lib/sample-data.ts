import type { TalentCard } from "@/lib/types";

export const sampleTalent: TalentCard[] = [
  {
    id: "talent-1",
    displayName: "Adrian Vale",
    age: 31,
    city: "Nairobi",
    hourlyRate: 450,
    unlockPrice: 75,
    verified: true,
    boostedTier: "premium",
    previewBio:
      "Polished dinner companion, private events, and travel-friendly availability with a calm, attentive style.",
    fullBio:
      "Adrian is a verified premium companion with experience in private dining, gallery openings, and extended travel bookings. He values clear expectations, punctuality, and absolute discretion.",
    photos: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "talent-2",
    displayName: "Marcus Ren",
    age: 28,
    city: "Mombasa",
    hourlyRate: 390,
    unlockPrice: 60,
    verified: true,
    boostedTier: "standard",
    previewBio:
      "Warm, athletic, and discreet. Best suited for low-key evenings, resort bookings, and cultural outings.",
    fullBio:
      "Marcus brings a relaxed presence to premium social settings and prefers bookings with clear timing, venue expectations, and privacy boundaries.",
    photos: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=900&q=80"
    ]
  }
];
