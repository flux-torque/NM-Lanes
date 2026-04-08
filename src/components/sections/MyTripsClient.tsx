"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Heart, Compass,
  ChevronRight, Pencil, Check, Trash2, Phone, User, Truck,
} from "lucide-react";
import type { Trip } from "@/types/trip";
import { ROOM_OPTIONS, RoomType } from "@/types/trip";
import { useWishlist } from "@/hooks/useWishlist";
import { useBookings, Booking } from "@/hooks/useBookings";
import { TripCard } from "@/components/common/TripCard";

type ActiveTab = "wishlist" | "active";

const BOOKING_STATUS_STYLES: Record<Booking["status"], { label: string; dot: string; badge: string; stubDot: string }> = {
  confirmation_pending: {
    label: "Pending Confirmation",
    dot: "bg-[#f4a261]",
    badge: "bg-[#f4a261]/15 text-[#e8883a]",
    stubDot: "bg-[#f4a261]",
  },
  confirmed: {
    label: "Confirmed",
    dot: "bg-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-400",
    stubDot: "bg-emerald-400",
  },
  completed: {
    label: "Completed",
    dot: "bg-gray-400",
    badge: "bg-gray-400/20 text-gray-400",
    stubDot: "bg-gray-400",
  },
};

const TRIP_LEADER_DATA: Record<string, { name: string; phone: string; vehicleNumber: string }> = {
  "sacred-valley-peru":       { name: "Rajesh Kumar",    phone: "+91 98765 43210", vehicleNumber: "DL 01 AB 1234" },
  "amalfi-coast-italy":       { name: "Priya Nair",      phone: "+91 97654 32109", vehicleNumber: "MH 12 CD 5678" },
  "kyoto-hidden-japan":       { name: "Arjun Mehta",     phone: "+91 96543 21098", vehicleNumber: "KA 05 EF 9012" },
  "serengeti-safari":         { name: "Deepak Verma",    phone: "+91 95432 10987", vehicleNumber: "TN 09 GH 3456" },
  "norwegian-fjords":         { name: "Sunita Rao",      phone: "+91 94321 09876", vehicleNumber: "GJ 18 IJ 7890" },
  "rajasthan-royal-india":    { name: "Vikram Singh",    phone: "+91 93210 98765", vehicleNumber: "RJ 14 KL 2345" },
  "everest-base-camp-trek":   { name: "Neha Kapoor",     phone: "+91 92109 87654", vehicleNumber: "UP 32 MN 6789" },
  "annapurna-circuit-trek":   { name: "Sanjay Patel",    phone: "+91 91098 76543", vehicleNumber: "MP 09 OP 0123" },
  "tour-du-mont-blanc":       { name: "Meera Iyer",      phone: "+91 90987 65432", vehicleNumber: "PB 10 QR 4567" },
};

const DEFAULT_LEADER = { name: "Amit Sharma", phone: "+91 99887 76655", vehicleNumber: "HR 26 EF 9012" };

function getTripLeader(slug: string) {
  return TRIP_LEADER_DATA[slug] ?? DEFAULT_LEADER;
}

function cityCode(label: string): string {
  return label.split(",")[0].trim().slice(0, 3).toUpperCase();
}

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

function tripTypeLabel(category: string): string {
  return category === "Trek" ? "Trek" : "Trip";
}

function bookingRef(id: string): string {
  return `NL-${id.slice(-6).toUpperCase()}`;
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
      bookings
        .map((b) => ({ booking: b, trip: allTrips.find((t) => t.slug === b.tripSlug) }))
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
                  <TripCard
                    key={trip.slug}
                    trip={trip}
                    isWishlisted={true}
                    onWishlistToggle={() => toggle(trip.slug)}
                  />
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
              <div className="flex flex-col gap-6">
                {activeBookings.map(({ booking, trip }) => (
                  <BookingTicket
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


/* ─── Booking Ticket ────────────────────────────────────── */

interface BookingTicketProps {
  booking: Booking;
  trip: Trip;
  onUpdate: (id: string, updates: Parameters<ReturnType<typeof useBookings>["updateBooking"]>[1]) => void;
  onRemove: () => void;
}

function BookingTicket({ booking, trip, onUpdate, onRemove }: BookingTicketProps) {
  const statusStyle = BOOKING_STATUS_STYLES[booking.status];
  const isPending = booking.status === "confirmation_pending";
  const [editing, setEditing] = useState(false);
  const [editMembers, setEditMembers] = useState(booking.memberCount);
  const [editRoom, setEditRoom] = useState<RoomType>(booking.roomType as RoomType);
  const leader = getTripLeader(trip.slug);
  const ref = bookingRef(booking.id);

  const fromCode = cityCode(booking.pickupLabel);
  const toCode = cityCode(trip.destination);

  const deptDate = booking.departureDate
    ? new Date(booking.departureDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : booking.departureDateLabel;

  const retDate = booking.returnDate
    ? new Date(booking.returnDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "—";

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

  return (
    <div className="flex flex-col lg:flex-row gap-5 lg:gap-7 items-start">
      {/* ── Ticket ── */}
      <div className="relative bg-white rounded-2xl shadow-md overflow-hidden w-full lg:flex-1 min-w-0">
        {/* Notch circles — desktop only, positioned at the stub/main boundary */}
        <div
          className="absolute hidden sm:block w-7 h-7 rounded-full bg-[#f9f5f0] z-20 pointer-events-none"
          style={{ left: "116px", top: "-14px" }}
        />
        <div
          className="absolute hidden sm:block w-7 h-7 rounded-full bg-[#f9f5f0] z-20 pointer-events-none"
          style={{ left: "116px", bottom: "-14px" }}
        />

        <div className="flex flex-col sm:flex-row">
          {/* ── Left stub (desktop) / Top strip (mobile) ── */}
          <div className="bg-[#1a1a2e] sm:w-[130px] flex-shrink-0 flex sm:flex-col items-center justify-between sm:justify-center px-4 sm:px-3 py-3 sm:py-5 gap-3 sm:gap-4">
            {/* Brand */}
            <div className="flex sm:flex-col items-center gap-2 sm:gap-1">
              <span
                className="text-white text-sm sm:text-sm font-black tracking-widest"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                NOMAD
              </span>
              <span className="hidden sm:block text-[#0d7377] text-sm font-black tracking-widest">
                LANES
              </span>
            </div>

            {/* Status badge */}
            <div className="flex items-center gap-1.5 sm:flex-col sm:items-center sm:gap-1.5 sm:text-center">
              <span className={`w-2 h-2 rounded-full shrink-0 ${statusStyle.stubDot}`} />
              <span className="text-white/80 text-[10px] sm:text-[11px] font-semibold leading-tight text-center">
                {statusStyle.label}
              </span>
            </div>

            {/* Booking ref */}
            <span className="text-white/40 text-[10px] font-mono tracking-wider hidden sm:block">{ref}</span>
            <span className="text-white/40 text-[9px] font-mono tracking-wider sm:hidden">{ref}</span>
          </div>

          {/* ── Mobile perforated divider ── */}
          <div className="sm:hidden relative mx-0 h-0">
            <div className="absolute -left-3 w-6 h-6 rounded-full bg-[#f9f5f0] z-10 -translate-y-1/2" />
            <div className="absolute -right-3 w-6 h-6 rounded-full bg-[#f9f5f0] z-10 -translate-y-1/2" />
            <div className="border-t-2 border-dashed border-gray-200 mx-3" />
          </div>

          {/* ── Desktop perforated divider ── */}
          <div className="hidden sm:flex flex-col items-center self-stretch py-4">
            <div className="flex-1 w-0 border-r-2 border-dashed border-gray-200" />
          </div>

          {/* ── Main content ── */}
          <div className="flex-1 p-3.5 sm:p-4 min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="min-w-0">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-none mb-0.5">Booking Reference</p>
                <p className="text-xs font-bold text-[#1a1a2e] font-mono">{ref}</p>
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

            {/* Route row */}
            <div className="flex items-center gap-3 mb-3">
              {/* FROM */}
              <div className="shrink-0">
                <p className="text-xl sm:text-2xl font-black text-[#1a1a2e] leading-none tracking-tight">{fromCode}</p>
                <p className="text-[10px] text-gray-400 mt-1 leading-tight max-w-[70px] truncate">{booking.pickupLabel.split(",")[0]}</p>
              </div>

              {/* Route line */}
              <div className="flex-1 flex flex-col items-center gap-1 min-w-0">
                <div className="flex items-center w-full gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0" />
                  <div className="flex-1 border-t border-dashed border-gray-300" />
                  <div className="shrink-0 bg-[#0d7377] text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                    {trip.duration}d
                  </div>
                  <div className="flex-1 border-t border-dashed border-gray-300" />
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0" />
                </div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  {tripTypeLabel(trip.category)}
                </p>
              </div>

              {/* TO */}
              <div className="shrink-0 text-right">
                <p className="text-xl sm:text-2xl font-black text-[#1a1a2e] leading-none tracking-tight">{toCode}</p>
                <p className="text-[10px] text-gray-400 mt-1 leading-tight max-w-[80px] truncate text-right">
                  {trip.destination}
                </p>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-gray-100 mb-2.5" />

            {/* Info grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-2.5 mb-3">
              <TicketInfo label="Departure" value={deptDate} />
              <TicketInfo label="Return" value={retDate} />
              <TicketInfo label="Members" value={`${booking.memberCount} ${booking.memberCount === 1 ? "person" : "people"}`} />
              <TicketInfo label="Room" value={booking.roomLabel} />
              <TicketInfo label="Pickup" value={booking.pickupLabel} />
              <TicketInfo label="Drop" value={booking.dropLabel} />
              <TicketInfo label="Per Person" value={formatINR(booking.pricePerPerson)} />
              <TicketInfo
                label="Total"
                value={formatINR(booking.totalPrice)}
                highlight
              />
            </div>

            {/* Surcharge pill */}
            {booking.locationSurcharge > 0 && (
              <div className="mb-3">
                <span className="bg-[#f4a261]/10 text-[#e8883a] text-[10px] font-semibold px-2.5 py-1 rounded-full">
                  +{formatINR(booking.locationSurcharge)} travel surcharge included
                </span>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-gray-100">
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

            {/* Edit form */}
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
                    <p className="text-[10px] font-bold text-[#1a1a2e] uppercase tracking-widest">Edit Booking</p>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-20 shrink-0">Members</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditMembers((m) => Math.max(1, m - 1))}
                          disabled={editMembers <= 1}
                          className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0d7377] hover:text-[#0d7377] disabled:opacity-30 transition-colors text-sm"
                        >−</button>
                        <span className="text-sm font-semibold text-[#1a1a2e] w-5 text-center">{editMembers}</span>
                        <button
                          type="button"
                          onClick={() => setEditMembers((m) => Math.min(trip.groupSize.max, m + 1))}
                          disabled={editMembers >= trip.groupSize.max}
                          className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0d7377] hover:text-[#0d7377] disabled:opacity-30 transition-colors text-sm"
                        >+</button>
                      </div>
                    </div>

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

      {/* ── Trip Leader Card ── */}
      <div className="w-full lg:w-[252px] lg:shrink-0 bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-6">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Trip Information</p>
        <div className="flex flex-row flex-wrap gap-4 lg:flex-col lg:gap-0 lg:divide-y lg:divide-gray-100">
          <div className="lg:pb-4">
            <LeaderInfoItem icon={<User className="w-3.5 h-3.5" />} label="Trip Leader" value={leader.name} />
          </div>
          <div className="lg:py-4">
            <LeaderInfoItem icon={<Phone className="w-3.5 h-3.5" />} label="Contact" value={leader.phone} />
          </div>
          <div className="lg:pt-4">
            <LeaderInfoItem icon={<Truck className="w-3.5 h-3.5" />} label="Vehicle No." value={leader.vehicleNumber} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Ticket Info Cell ──────────────────────────────────── */

function TicketInfo({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-none mb-1">{label}</p>
      <p className={`text-xs font-semibold truncate ${highlight ? "text-[#0d7377]" : "text-[#1a1a2e]"}`}>{value}</p>
    </div>
  );
}

/* ─── Leader Info Cell ──────────────────────────────────── */

function LeaderInfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <div className="w-7 h-7 rounded-full bg-[#0d7377]/8 flex items-center justify-center shrink-0 text-[#0d7377]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-none mb-0.5">{label}</p>
        <p className="text-xs font-semibold text-[#1a1a2e] truncate">{value}</p>
      </div>
    </div>
  );
}
