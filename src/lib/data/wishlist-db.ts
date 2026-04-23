import { createClient } from "@/lib/supabase/server";
import type { WishlistItem } from "@/types/database";

export async function getUserWishlist(userId: string): Promise<WishlistItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("wishlist")
    .select(`*, trips(id, slug, title, cover_image, destination, country, price_inr, rating, review_count, status, trip_type, duration, group_size_min, group_size_max, short_description, trip_dates(*))`)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) { console.error("getUserWishlist error:", error); return []; }
  return (data ?? []) as WishlistItem[];
}

export async function toggleWishlist(
  userId: string,
  tripId: string
): Promise<{ wishlisted: boolean }> {
  const supabase = await createClient();

  // Check if already wishlisted
  const { data: existing } = await supabase
    .from("wishlist")
    .select("id")
    .eq("user_id", userId)
    .eq("trip_id", tripId)
    .single();

  if (existing) {
    await supabase.from("wishlist").delete().eq("id", existing.id);
    return { wishlisted: false };
  } else {
    await supabase.from("wishlist").insert({ user_id: userId, trip_id: tripId });
    return { wishlisted: true };
  }
}

export async function isWishlisted(
  userId: string,
  tripId: string
): Promise<boolean> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("wishlist")
    .select("id")
    .eq("user_id", userId)
    .eq("trip_id", tripId)
    .single();

  return !!data;
}

export async function getWishlistedTripIds(userId: string): Promise<string[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("wishlist")
    .select("trip_id")
    .eq("user_id", userId);

  return (data ?? []).map((w) => w.trip_id);
}
