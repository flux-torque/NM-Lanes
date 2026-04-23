import type { Trip, TripCategory, TripStatus, TripDifficulty } from "@/types/trip";
import type { DbTrip } from "@/types/database";

export function dbTripToTrip(db: DbTrip): Trip {
  return {
    id: db.id,
    slug: db.slug,
    title: db.title,
    destination: db.destination ?? "",
    country: db.country ?? "",
    continent: db.continent ?? "",
    duration: db.duration ?? 0,
    groupSize: { min: db.group_size_min ?? 1, max: db.group_size_max ?? 12 },
    price: db.price_usd ?? 0,
    currency: "USD",
    priceINR: db.price_inr ?? 0,
    availableDates: (db.trip_dates ?? [])
      .sort((a, b) => {
        const da = a.departure_date ?? "";
        const db_ = b.departure_date ?? "";
        return da < db_ ? -1 : da > db_ ? 1 : 0;
      })
      .map((d) => ({
        id: d.id,
        departureDate: d.departure_date ?? "",
        returnDate: d.return_date ?? "",
        label: d.label ?? "",
        slotsTotal: d.slots_total ?? 0,
        slotsLeft: d.slots_left ?? 0,
      })),
    category: (db.category as TripCategory) ?? "Adventure",
    status: (db.status as TripStatus) ?? "Available",
    difficulty: (db.difficulty as TripDifficulty) ?? "Moderate",
    featured: db.featured ?? false,
    description: db.description ?? "",
    shortDescription: db.short_description ?? "",
    highlights: db.highlights ?? [],
    included: db.included ?? [],
    excluded: db.excluded ?? [],
    itinerary: (db.trip_itinerary ?? [])
      .sort((a, b) => (a.day ?? 0) - (b.day ?? 0))
      .map((item) => ({
        day: item.day ?? 0,
        title: item.title ?? "",
        description: item.description ?? "",
        highlights: item.highlights ?? [],
      })),
    image: db.hero_image ?? db.cover_image ?? "",
    gallery: [],
    departureDate: db.trip_dates?.[0]?.departure_date ?? "",
    returnDate: db.trip_dates?.[0]?.return_date ?? "",
    rating: db.rating ?? 0,
    reviewCount: db.review_count ?? 0,
  };
}
