import { createClient } from "@/lib/supabase/server";
import { createClient as createBrowserClient } from "@/lib/supabase/client";
import type { DbTrip } from "@/types/database";

export async function getAllTrips(type?: "trip" | "trek"): Promise<DbTrip[]> {
  const supabase = await createClient();

  let query = supabase
    .from("trips")
    .select(`*, trip_dates(*), trip_itinerary(*)`)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (type) {
    query = query.eq("trip_type", type);
  }

  const { data, error } = await query;
  if (error) { console.error("getAllTrips error:", error); return []; }
  return (data ?? []) as DbTrip[];
}

export async function getFeaturedTrips(): Promise<DbTrip[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("trips")
    .select(`*, trip_dates(*), trip_itinerary(*)`)
    .eq("is_active", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(6);

  if (error) { console.error("getFeaturedTrips error:", error); return []; }
  return (data ?? []) as DbTrip[];
}

export async function getTripBySlug(slug: string): Promise<DbTrip | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("trips")
    .select(`*, trip_dates(*), trip_itinerary(*)`)
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) { console.error("getTripBySlug error:", error); return null; }
  return data as DbTrip;
}

export async function getAllTripSlugs(): Promise<string[]> {
  // Uses browser client (no cookies) — safe to call from generateStaticParams at build time
  const supabase = createBrowserClient();

  const { data, error } = await supabase
    .from("trips")
    .select("slug")
    .eq("is_active", true);

  if (error) { console.error("getAllTripSlugs error:", error); return []; }
  return (data ?? []).map((t) => t.slug);
}
