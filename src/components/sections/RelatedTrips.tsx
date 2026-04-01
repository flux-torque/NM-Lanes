import { getAllTrips } from "@/lib/data/trips";
import { TripCard } from "@/components/common/TripCard";
import { Trip } from "@/types/trip";

interface RelatedTripsProps {
  trip: Trip;
}

export function RelatedTrips({ trip }: RelatedTripsProps) {
  const allTrips = getAllTrips();

  // Same category first, exclude current trip, up to 3
  const sameCategory = allTrips.filter(
    (t) => t.slug !== trip.slug && t.category === trip.category
  );
  const others = allTrips.filter(
    (t) => t.slug !== trip.slug && t.category !== trip.category
  );

  const related = [...sameCategory, ...others].slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  return (
    <div>
      <h2
        className="text-2xl font-semibold text-[#1a1a2e] mb-8"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        You Might Also Like
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((relatedTrip) => (
          <TripCard key={relatedTrip.id} trip={relatedTrip} />
        ))}
      </div>
    </div>
  );
}
