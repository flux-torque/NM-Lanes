import { getAllTrips } from "@/lib/data/trips-db";
import { dbTripToTrip } from "@/lib/data/trip-mapper";
import { TreksPageClient } from "./TreksPageClient";

export const dynamic = "force-dynamic";

export default async function TreksPage() {
  const dbTrips = await getAllTrips("trek");
  const treks = dbTrips.map(dbTripToTrip);
  return <TreksPageClient initialTreks={treks} />;
}
