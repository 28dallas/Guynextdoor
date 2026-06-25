export type UserRole = "client" | "talent";
export type TierPackage = "basic" | "standard" | "premium";

export type Profile = {
  id: string;
  role: UserRole;
  full_name: string | null;
  age: number;
  is_verified: boolean;
  created_at: string;
};

export type TalentCard = {
  id: string;
  displayName: string;
  age: number;
  city: string;
  hourlyRate: number;
  unlockPrice: number;
  verified: boolean;
  boostedTier: TierPackage;
  previewBio: string;
  fullBio: string;
  photos: string[];
};

export type Wallet = {
  profile_id: string;
  balance_cents: number;
  currency: string;
};
