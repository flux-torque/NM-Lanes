import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUserWishlist } from "@/lib/data/wishlist-db";
import { getUserBookings } from "@/lib/data/bookings-db";
import { dbTripToTrip } from "@/lib/data/trip-mapper";
import { MyTripsClient } from "@/components/sections/MyTripsClient";

export const metadata: Metadata = {
  title: "My Trips — Nomad Lanes",
  description: "View your saved trips, wishlists, and active bookings with Nomad Lanes.",
};

export default async function MyTripsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/my-trips");
  }

  const [wishlistItems, bookings] = await Promise.all([
    getUserWishlist(user.id),
    getUserBookings(user.id),
  ]);

  const wishlistedTrips = wishlistItems
    .filter((item) => item.trips)
    .map((item) => dbTripToTrip(item.trips!));

  return (
    <main className="min-h-screen bg-[#f9f5f0]">
      <div
        className="bg-[#1a1a2e] pt-32 pb-16"
        style={{ paddingLeft: "13%", paddingRight: "13%" }}
      >
        <h1
          className="text-white text-4xl sm:text-5xl font-semibold leading-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          My Trips
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 max-w-xl">
          Your saved trips, wishlists, and active bookings — all in one place.
        </p>
      </div>

      <MyTripsClient initialWishlistedTrips={wishlistedTrips} initialBookings={bookings} />
    </main>
  );
}
