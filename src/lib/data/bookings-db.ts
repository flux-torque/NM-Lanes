import { createClient } from "@/lib/supabase/server";
import type { Booking, BookingStatus, CreateBookingData } from "@/types/database";

export async function createBooking(
  userId: string,
  data: CreateBookingData
): Promise<Booking | null> {
  const supabase = await createClient();

  const { data: booking, error } = await supabase
    .from("bookings")
    .insert({ user_id: userId, ...data })
    .select()
    .single();

  if (error) { console.error("createBooking error:", error); return null; }
  return booking as Booking;
}

export async function getUserBookings(userId: string): Promise<Booking[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(`*, trips(id, slug, title, cover_image, destination, country, duration, category), trip_dates(*)`)
    .eq("user_id", userId)
    .order("booked_at", { ascending: false });

  if (error) { console.error("getUserBookings error:", error); return []; }
  return (data ?? []) as Booking[];
}

export async function getAllBookings(): Promise<Booking[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(`*, trips(id, slug, title, cover_image), trip_dates(*), profiles(first_name, last_name, avatar_url)`)
    .order("booked_at", { ascending: false });

  if (error) { console.error("getAllBookings error:", error); return []; }
  return (data ?? []) as Booking[];
}

export async function getBookingById(id: string): Promise<Booking | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(`*, trips(*), trip_dates(*), profiles(*)`)
    .eq("id", id)
    .single();

  if (error) { console.error("getBookingById error:", error); return null; }
  return data as Booking;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
  adminNotes?: string
): Promise<boolean> {
  const supabase = await createClient();

  const update: Record<string, string> = { status };
  if (adminNotes !== undefined) update.admin_notes = adminNotes;

  const { error } = await supabase
    .from("bookings")
    .update(update)
    .eq("id", id);

  if (error) { console.error("updateBookingStatus error:", error); return false; }
  return true;
}
