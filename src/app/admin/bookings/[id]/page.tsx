import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { BookingStatusChanger } from "@/components/admin/BookingStatusChanger";
import type { Booking, BookingStatus, Profile } from "@/types/database";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function InfoRow({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="flex items-start gap-4 py-3 border-b border-gray-50 last:border-0">
      <p className="w-36 shrink-0 text-xs font-medium text-gray-400 uppercase tracking-wider pt-0.5">{label}</p>
      <p className="text-sm text-[#1a1a2e] font-medium">{value ?? "—"}</p>
    </div>
  );
}

export default async function AdminBookingDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: booking } = await supabase
    .from("bookings")
    .select(`*, trips(id, slug, title, destination, country, duration, category), trip_dates(*)`)
    .eq("id", id)
    .single<Booking>();

  if (!booking) notFound();

  // Fetch profile separately — no direct FK from bookings.user_id → profiles.id
  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name, last_name, avatar_url")
    .eq("id", booking.user_id)
    .maybeSingle<Pick<Profile, "first_name" | "last_name" | "avatar_url">>();

  const trip = booking.trips;
  const date = booking.trip_dates;

  const guestName = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || "—";
  const bookedAt = new Date(booking.booked_at).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const deptDate = date?.departure_date
    ? new Date(date.departure_date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : date?.label ?? "—";

  const retDate = date?.return_date
    ? new Date(date.return_date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "—";

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-6">
        <Link href="/admin/bookings" className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#0d7377] transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Bookings
        </Link>
        <h1 className="text-2xl font-bold text-[#1a1a2e]">Booking Detail</h1>
        <p className="text-gray-500 text-sm mt-1 font-mono">NL-{id.slice(-6).toUpperCase()}</p>
      </div>

      <div className="space-y-5">
        {/* Status Changer */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-[#1a1a2e] mb-4">Manage Status</h2>
          <BookingStatusChanger
            bookingId={booking.id}
            currentStatus={booking.status as BookingStatus}
            currentAdminNotes={booking.admin_notes}
          />
        </div>

        {/* Guest Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5">
          <h2 className="text-sm font-semibold text-[#1a1a2e] mb-2">Guest</h2>
          <InfoRow label="Name" value={guestName} />
          <InfoRow label="Booked At" value={bookedAt} />
        </div>

        {/* Trip Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-[#1a1a2e]">Trip</h2>
            {trip?.slug && (
              <Link href={`/trips/${trip.slug}`} target="_blank" className="text-xs text-[#0d7377] hover:underline">
                View live →
              </Link>
            )}
          </div>
          <InfoRow label="Title" value={trip?.title} />
          <InfoRow label="Destination" value={trip ? `${trip.destination ?? ""}, ${trip.country ?? ""}` : undefined} />
          <InfoRow label="Departure" value={deptDate} />
          <InfoRow label="Return" value={retDate} />
          <InfoRow label="Date Label" value={date?.label} />
        </div>

        {/* Booking Details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5">
          <h2 className="text-sm font-semibold text-[#1a1a2e] mb-2">Booking Details</h2>
          <InfoRow label="Members" value={`${booking.member_count}`} />
          <InfoRow label="Room Type" value={booking.room_type} />
          <InfoRow label="Pickup" value={booking.pickup_label} />
          <InfoRow label="Drop" value={booking.drop_label} />
          <InfoRow label="Coupon" value={booking.coupon_code} />
          <InfoRow label="Discount" value={booking.discount_amount ? formatINR(booking.discount_amount) : null} />
          <InfoRow label="Per Person" value={booking.price_per_person ? formatINR(booking.price_per_person) : null} />
          <InfoRow label="Total" value={booking.total_price ? formatINR(booking.total_price) : null} />
          {booking.notes && <InfoRow label="Guest Notes" value={booking.notes} />}
          {booking.admin_notes && <InfoRow label="Admin Notes" value={booking.admin_notes} />}
        </div>
      </div>
    </div>
  );
}
