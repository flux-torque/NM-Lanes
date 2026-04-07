"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Heart, MapPin, Compass, X, Calendar, Users, Clock,
  ChevronRight, MapPinned, Pencil, Check, Trash2,
} from "lucide-react";
import type { Trip } from "@/types/trip";
import { ROOM_OPTIONS, RoomType } from "@/types/trip";
import { useWishlist } from "@/hooks/useWishlist";
import { useBookings, Booking } from "@/hooks/useBookings";

type ActiveTab = "wishlist" | "active";

const BOOKING_STATUS_STYLES: Record<Booking["status"], { label: string; dot: string; badge: string }> = {
  confirmation_pending: { label: "Pending Confirmation", dot: "bg-[#f4a261]", badge: "bg-[#f4a261]/15 text-[#e8883a]" },
  confirmed: { label: "Confirmed", dot: "bg-emerald-500", badge: "bg-emerald-100 text-emerald-700" },
  completed: { label: "Completed", dot: "bg-gray-400", badge: "bg-gray-100 text-gray-500" },
};

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

function tripTypeLabel(category: string): string {
  return category === "Trek" ? "Trek" : "Trip";
}

interface MyTripsClientProps {
  allTrips: Trip[];
}

export function MyTripsClient({ allTrips }: MyTripsClientProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("wishlist");
  const shouldReduceMotion = useReducedMotion();
  const { savedSlugs, toggle } = useWishlist();
  const { bookings, updateBooking, removeBooking } = useBookings();

  const savedTrips = useMemo(
    () => allTrips.filter((t) => savedSlugs.includes(t.slug)),
    [allTrips, savedSlugs]
  );

  const activeBookings = useMemo(
    () =>
      bookings.map((b) => ({ booking: b, trip: allTrips.find((t) => t.slug === b.tripSlug) }))
        .filter((x): x is { booking: Booking; trip: Trip } => !!x.trip),
    [bookings, allTrips]
  );

  const fadeIn = {
    initial: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : -6 },
    transition: { duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" as const },
  };

  return (
    <div className="py-12 lg:py-16 px-4 sm:px-[8%] lg:px-[13%]">
      {/* Tab switcher */}
      <div className="flex items-center gap-2 mb-10">
        <button
          onClick={() => setActiveTab("wishlist")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
            activeTab === "wishlist"
              ? "bg-[#0d7377] text-white"
              : "bg-white text-[#1a1a2e]/60 hover:text-[#1a1a2e] shadow-sm"
          }`}
        >
          <Heart className="w-4 h-4" />
          Wishlist
          {savedTrips.length > 0 && (
            <span className={`ml-1 text-xs font-bold px-1.5 py-0.5 rounded-full ${activeTab === "wishlist" ? "bg-white/20 text-white" : "bg-[#0d7377]/10 text-[#0d7377]"}`}>
              {savedTrips.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("active")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
            activeTab === "active"
              ? "bg-[#0d7377] text-white"
              : "bg-white text-[#1a1a2e]/60 hover:text-[#1a1a2e] shadow-sm"
          }`}
        >
          <Compass className="w-4 h-4" />
          Active Trips
          {activeBookings.length > 0 && (
            <span className={`ml-1 text-xs font-bold px-1.5 py-0.5 rounded-full ${activeTab === "active" ? "bg-white/20 text-white" : "bg-[#0d7377]/10 text-[#0d7377]"}`}>
              {activeBookings.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        {activeTab === "wishlist" && (
          <motion.div key="wishlist" {...fadeIn}>
            {savedTrips.length === 0 ? (
              <WishlistEmptyState />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedTrips.map((trip) => (
                  <WishlistCard key={trip.slug} trip={trip} onRemove={() => toggle(trip.slug)} />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "active" && (
          <motion.div key="active" {...fadeIn}>
            {activeBookings.length === 0 ? (
              <ActiveTripsEmptyState />
            ) : (
              <div className="flex flex-col gap-4">
                {activeBookings.map(({ booking, trip }) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    trip={trip}
                    onUpdate={updateBooking}
                    onRemove={() => removeBooking(booking.id)}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Empty States ──────────────────────────────────────── */

function WishlistEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[#0d7377]/8 flex items-center justify-center mb-5">
        <Heart className="w-7 h-7 text-[#0d7377]" />
      </div>
      <h3 className="text-[#1a1a2e] text-xl font-semibold mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
        No saved trips yet
      </h3>
      <p className="text-gray-500 text-sm max-w-xs mb-6">
        Save trips you love and find them here whenever you&apos;re ready to book.
      </p>
      <Link href="/trips" className="px-6 py-2.5 bg-[#0d7377] hover:bg-[#0a5f62] text-white text-sm font-semibold rounded-full transition-colors">
        Browse Trips
      </Link>
    </div>
  );
}

function ActiveTripsEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[#0d7377]/8 flex items-center justify-center mb-5">
        <Compass className="w-7 h-7 text-[#0d7377]" />
      </div>
      <h3 className="text-[#1a1a2e] text-xl font-semibold mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
        No active trips yet
      </h3>
      <p className="text-gray-500 text-sm max-w-xs mb-6">
        Book a trip to see it here — track status, dates, and details.
      </p>
      <Link href="/trips" className="px-6 py-2.5 bg-[#0d7377] hover:bg-[#0a5f62] text-white text-sm font-semibold rounded-full transition-colors">
        Book a Trip
      </Link>
    </div>
  );
}

/* ─── Wishlist Card ─────────────────────────────────────── */

function WishlistCard({ trip, onRemove }: { trip: Trip; onRemove: () => void }) {
  const typeLabel = tripTypeLabel(trip.category);

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden shrink-0">
        <Image
          src={trip.image}
          alt={trip.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Type tag */}
        <div className="absolute top-3 left-3">
          <span className="bg-[#f4a261] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {typeLabel}
          </span>
        </div>

        {/* Remove button */}
        <button
          type="button"
          aria-label="Remove from wishlist"
          onClick={onRemove}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-gray-500 hover:bg-white hover:text-red-500 transition-colors duration-200"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-white/95 backdrop-blur-sm text-[#0d7377] text-xs font-bold px-3 py-1 rounded-full">
            From {formatINR(trip.priceINR)}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 mb-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#0d7377] shrink-0" />
          <span className="text-[#0d7377] text-xs font-medium">
            {trip.destination}, {trip.country}
          </span>
        </div>
        <h3
          className="text-[#1a1a2e] text-base font-bold leading-snug mb-3 group-hover:text-[#0d7377] transition-colors line-clamp-2 flex-1"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {trip.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 pt-2 border-t border-gray-100">
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {trip.duration} days</span>
          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Max {trip.groupSize.max}</span>
        </div>

        <Link
          href={`/trips/${trip.slug}`}
          className="flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#0d7377] hover:bg-[#0a5f62] py-3 px-6 rounded-xl transition-colors w-full"
        >
          View {typeLabel}
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

/* ─── Booking Card (Horizontal) ─────────────────────────── */

interface BookingCardProps {
  booking: Booking;
  trip: Trip;
  onUpdate: (id: string, updates: Parameters<ReturnType<typeof useBookings>["updateBooking"]>[1]) => void;
  onRemove: () => void;
}

function BookingCard({ booking, trip, onUpdate, onRemove }: BookingCardProps) {
  const statusStyle = BOOKING_STATUS_STYLES[booking.status];
  const isPending = booking.status === "confirmation_pending";
  const [editing, setEditing] = useState(false);
  const [editMembers, setEditMembers] = useState(booking.memberCount);
  const [editRoom, setEditRoom] = useState<RoomType>(booking.roomType as RoomType);

  function handleSaveEdit() {
    const room = ROOM_OPTIONS.find((r) => r.type === editRoom)!;
    const newPricePerPerson = Math.round(trip.priceINR * room.priceMultiplier);
    const newTotal = newPricePerPerson * editMembers + booking.locationSurcharge;
    onUpdate(booking.id, {
      memberCount: editMembers,
      roomType: editRoom,
      roomLabel: room.label,
      pricePerPerson: newPricePerPerson,
      totalPrice: newTotal,
    });
    setEditing(false);
  }

  const deptDate = booking.departureDate
    ? new Date(booking.departureDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : booking.departureDateLabel;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Card layout: side image + details */}
      <div className="flex flex-col sm:flex-row">

        {/* Image — square on mobile top, fixed width column on sm+ */}
        <div className="relative h-44 sm:h-auto sm:w-44 shrink-0">
          <Image
            src={trip.image}
            alt={trip.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 176px"
          />
          <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/30 via-transparent to-transparent" />
          {/* Status dot on image corner */}
          <div className="absolute top-3 left-3 sm:top-auto sm:bottom-3 sm:left-3">
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${statusStyle.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
              {statusStyle.label}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 p-4 sm:p-5 min-w-0">

          {/* Title row */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin className="w-3 h-3 text-[#0d7377] shrink-0" />
                <span className="text-[#0d7377] text-xs font-medium">{trip.destination}, {trip.country}</span>
              </div>
              <h3
                className="text-[#1a1a2e] text-base font-bold leading-snug line-clamp-2"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {trip.title}
              </h3>
            </div>
            <button
              type="button"
              aria-label="Remove booking"
              onClick={onRemove}
              className="w-7 h-7 shrink-0 flex items-center justify-center rounded-full bg-gray-100 hover:bg-red-100 text-gray-400 hover:text-red-500 transition-colors duration-200"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 mb-3">
            <InfoItem icon={<Calendar className="w-3.5 h-3.5" />} label="Departure" value={deptDate} />
            <InfoItem icon={<Clock className="w-3.5 h-3.5" />} label="Duration" value={`${trip.duration} days`} />
            <InfoItem icon={<Users className="w-3.5 h-3.5" />} label="Members" value={`${booking.memberCount} ${booking.memberCount === 1 ? "person" : "people"}`} />
            <InfoItem icon={<MapPinned className="w-3.5 h-3.5" />} label="Pickup" value={booking.pickupLabel} />
            <InfoItem icon={<MapPinned className="w-3.5 h-3.5" />} label="Drop" value={booking.dropLabel} />
            <InfoItem
              icon={<span className="text-[#0d7377] text-[11px] font-bold">₹</span>}
              label="Per person"
              value={formatINR(booking.pricePerPerson)}
            />
          </div>

          {/* Room + surcharge row */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-3">
            <span className="bg-gray-100 px-2.5 py-1 rounded-full">{booking.roomLabel}</span>
            {booking.locationSurcharge > 0 && (
              <span className="bg-[#f4a261]/10 text-[#e8883a] px-2.5 py-1 rounded-full">
                +{formatINR(booking.locationSurcharge)} travel surcharge
              </span>
            )}
          </div>

          {/* Total + actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Total paid</p>
              <p className="text-lg font-bold text-[#1a1a2e]">{formatINR(booking.totalPrice)}</p>
            </div>
            <div className="flex items-center gap-2">
              {isPending && !editing && (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#0d7377] border border-[#0d7377] hover:bg-[#0d7377] hover:text-white px-3 py-2 rounded-xl transition-colors duration-200"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit Booking
                </button>
              )}
              <Link
                href={`/trips/${trip.slug}`}
                className="flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0d7377] hover:bg-[#0a5f62] px-4 py-2 rounded-xl transition-colors"
              >
                View Trip
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Edit form (only for pending) */}
          <AnimatePresence>
            {editing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t border-dashed border-gray-200 space-y-3">
                  <p className="text-xs font-semibold text-[#1a1a2e] uppercase tracking-wider">Edit Booking</p>

                  {/* Members */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 w-20 shrink-0">Members</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditMembers((m) => Math.max(1, m - 1))}
                        disabled={editMembers <= 1}
                        className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0d7377] hover:text-[#0d7377] disabled:opacity-30 transition-colors text-sm"
                      >
                        −
                      </button>
                      <span className="text-sm font-semibold text-[#1a1a2e] w-5 text-center">{editMembers}</span>
                      <button
                        type="button"
                        onClick={() => setEditMembers((m) => Math.min(trip.groupSize.max, m + 1))}
                        disabled={editMembers >= trip.groupSize.max}
                        className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0d7377] hover:text-[#0d7377] disabled:opacity-30 transition-colors text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Room type */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 w-20 shrink-0">Room</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ROOM_OPTIONS.map((opt) => (
                        <button
                          key={opt.type}
                          type="button"
                          onClick={() => setEditRoom(opt.type)}
                          className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                            editRoom === opt.type
                              ? "border-[#0d7377] bg-[#0d7377] text-white"
                              : "border-gray-200 text-gray-600 hover:border-[#0d7377] hover:text-[#0d7377]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Save / Cancel */}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleSaveEdit}
                      className="flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0d7377] hover:bg-[#0a5f62] px-4 py-2 rounded-xl transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => { setEditing(false); setEditMembers(booking.memberCount); setEditRoom(booking.roomType as RoomType); }}
                      className="text-xs font-semibold text-gray-500 hover:text-gray-700 px-4 py-2 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-1.5 min-w-0">
      <span className="text-[#0d7377] mt-0.5 shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-[10px] text-gray-400 uppercase tracking-wider leading-none mb-0.5">{label}</p>
        <p className="text-xs font-medium text-[#1a1a2e] truncate">{value}</p>
      </div>
    </div>
  );
}
