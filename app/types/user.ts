export type DistanceUnit = "km" | "mi";

export type User = {
  id: string;
  // Empty until onboarding is done.
  first_name: string | null;
  last_name: string | null;
  email: string;
  avatar: string | null;
  onboarding_done: boolean;
  distance_unit: DistanceUnit;
  // ISO code, for local repair prices. null means US prices.
  country?: string | null;
  subscribed: boolean;
  // Diagnostics left this month on the free plan; null for Pro.
  free_chats_remaining: number | null;
  // Messages left this month on Pro; null on the free plan.
  pro_messages_remaining?: number | null;
  // Questions answered before signing up are waiting; see /claim.
  guest_chat_waiting?: boolean;
};
