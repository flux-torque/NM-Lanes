import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TripForm } from "@/components/admin/TripForm";
import { CouponCodeManager } from "@/components/admin/CouponCodeManager";
import type { DbTrip, TripDate, TripItineraryItem } from "@/types/database";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditTripPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: trip } = await supabase
    .from("trips")
    .select("*")
    .eq("id", id)
    .single<DbTrip>();

  if (!trip) notFound();

  const [{ data: tripDates }, { data: itinerary }] = await Promise.all([
    supabase.from("trip_dates").select("*").eq("trip_id", id).order("departure_date"),
    supabase.from("trip_itinerary").select("*").eq("trip_id", id).order("day"),
  ]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a1a2e]">Edit Trip</h1>
        <p className="text-gray-500 text-sm mt-1 truncate">{trip.title}</p>
      </div>
      <TripForm
        trip={trip}
        tripDates={(tripDates ?? []) as TripDate[]}
        itinerary={(itinerary ?? []) as TripItineraryItem[]}
      />
      <div className="mt-8">
        <CouponCodeManager tripId={id} />
      </div>
    </div>
  );
}
