import { getAllTrips } from "@/lib/data/trips-db";
import { dbTripToTrip } from "@/lib/data/trip-mapper";
import { TripsPageClient } from "./TripsPageClient";

export const dynamic = "force-dynamic";

export default async function TripsPage() {
  const dbTrips = await getAllTrips("trip");
  const trips = dbTrips.map(dbTripToTrip);
  return <TripsPageClient initialTrips={trips} />;
}
