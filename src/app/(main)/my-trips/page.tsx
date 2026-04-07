import type { Metadata } from "next";
import { MyTripsClient } from "@/components/sections/MyTripsClient";
import { trips } from "@/lib/data/trips";

export const metadata: Metadata = {
  title: "My Trips — Nomad Lanes",
  description: "View your saved trips, wishlists, and active bookings with Nomad Lanes.",
};

// Auth-ready placeholder — authentication and real data will be wired here in a future phase
export default function MyTripsPage() {
  return (
    <main className="min-h-screen bg-[#f9f5f0]">
      {/* Page header */}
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

      {/* Tabs + content — client-side, wishlist and bookings loaded from localStorage */}
      <MyTripsClient allTrips={trips} />
    </main>
  );
}
