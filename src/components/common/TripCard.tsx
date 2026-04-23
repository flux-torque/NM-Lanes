"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, ArrowRight, Calendar, Users, Clock } from "lucide-react";
import { Trip } from "@/types/trip";
import { useWishlist } from "@/hooks/useWishlist";

// ── Format next batch date ─────────────────────────────────────────────────
function formatBatchDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

// Fixed departure hub for all directions links
const ORIGIN = "New Delhi, India";

// ── Map button ────────────────────────────────────────────────────────────
function MiniMap({ trip }: { trip: Trip }) {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(ORIGIN)}&destination=${encodeURIComponent(trip.destination + ", " + trip.country)}`;
  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-full h-full"
      title={`Directions: ${ORIGIN} → ${trip.destination}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* White solid: route line + destination pin */}
      <svg viewBox="0 0 44 44" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Route line from bottom-left to pin */}
        <path
          d="M 8 36 C 10 28, 8 22, 14 16 C 18 12, 22 11, 26 8"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        {/* Origin dot */}
        <circle cx="8" cy="36" r="3.5" fill="white" />
        {/* Destination pin — solid filled teardrop */}
        <path
          d="M 26 1 C 21 1, 17 5.2, 17 10.2 C 17 16.5, 26 24, 26 24 C 26 24, 35 16.5, 35 10.2 C 35 5.2, 31 1, 26 1 Z"
          fill="white"
        />
        {/* Cutout dot inside pin */}
        <circle cx="26" cy="10" r="3.2" fill="#0a5562" />
      </svg>
    </a>
  );
}

// ── TripCard ───────────────────────────────────────────────────────────────
interface TripCardProps {
  trip: Trip;
  isWishlisted?: boolean;
  onWishlistToggle?: () => void;
}

export function TripCard({ trip, isWishlisted, onWishlistToggle }: TripCardProps) {
  const { wishlistedIds, toggle: hookToggle } = useWishlist();
  const wishlisted = isWishlisted !== undefined ? isWishlisted : wishlistedIds.has(trip.id);

  const nextSlot = trip.availableDates.find((d) => d.slotsLeft > 0);
  const priceLabel = `₹${trip.priceINR.toLocaleString("en-IN")}`;

  return (
    <div
      className="flex flex-col bg-[#F2F2F2] rounded-[32px] px-5 pt-5 pb-6 gap-5"
      style={{
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.08), -5px -5px 14px rgba(255,255,255,0.78), 5px 5px 14px rgba(0,0,0,0.06)",
      }}
    >

      {/* ════════════════════════════════════
          IMAGE
      ════════════════════════════════════ */}
      <div className="relative w-full rounded-[22px] overflow-hidden" style={{ height: "230px" }}>
        <Image
          src={trip.image}
          alt={trip.title}
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMyZDNhNGEiLz48L3N2Zz4="
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {/* Top-left: Price */}
        <div className="absolute top-3 left-3 z-10">
          <div
            className="rounded-2xl px-3 py-2"
            style={{ background: "rgba(0,0,0,0.32)", backdropFilter: "blur(10px)" }}
          >
            <p className="text-[9px] text-white/55 font-medium leading-none mb-[3px] tracking-wide uppercase">From</p>
            <p className="text-[20px] font-extrabold text-white leading-none tracking-tight">{priceLabel}</p>
          </div>
        </div>

        {/* Top-right: Category pill + Wishlist */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <span
            className="text-gray-600 text-[11px] font-medium px-3 py-[5px] rounded-full"
            style={{ background: "rgba(255,255,255,0.88)", backdropFilter: "blur(8px)", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
          >
            {trip.category}
          </span>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (onWishlistToggle) { onWishlistToggle(); } else { hookToggle(trip.id); } }}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
            style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(8px)", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className="w-3.5 h-3.5 transition-colors duration-200"
              style={{ fill: wishlisted ? "#ef4444" : "none", stroke: wishlisted ? "#ef4444" : "#6b7280", strokeWidth: 1.8 }}
            />
          </button>
        </div>

        {/* Bottom-left: Title + Location */}
        <div className="absolute bottom-3 left-3 z-10 pr-28">
          <h3 className="text-white font-bold leading-snug line-clamp-1 mb-1" style={{ fontSize: "18px" }}>
            {trip.title}
          </h3>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#D1D5DB] shrink-0" />
            <span className="text-[13px] text-[#D1D5DB]">{trip.destination}, {trip.country}</span>
          </div>
        </div>

        {/* Bottom-right: Start Route CTA */}
        <div className="absolute bottom-3 right-3 z-10">
          <Link
            href={`/trips/${trip.slug}`}
            className="inline-flex items-center gap-1.5 text-gray-800 text-[12px] font-semibold px-4 py-2 rounded-full transition-colors hover:bg-white"
            style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", boxShadow: "0 3px 12px rgba(0,0,0,0.15)" }}
          >
            Book Now
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* ════════════════════════════════════
          CONTENT SECTION
      ════════════════════════════════════ */}
      <div className="flex gap-3 items-stretch min-w-0">

        {/* Left: description + stats + rating */}
        <div className="flex-1 flex flex-col gap-3 min-w-0">

          {/* Short description */}
          <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-2">
            {trip.shortDescription}
          </p>

          {/* Stats row */}
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gray-400 mt-[1px] shrink-0" />
              <div>
                <p className="text-[14px] font-bold text-gray-900 leading-none">{trip.duration}D</p>
                <p className="text-[10px] text-gray-400 mt-[3px]">Duration</p>
              </div>
            </div>
            <div className="flex items-start gap-1.5">
              <Users className="w-3.5 h-3.5 text-gray-400 mt-[1px] shrink-0" />
              <div>
                <p className="text-[14px] font-bold text-gray-900 leading-none">{trip.groupSize.max}</p>
                <p className="text-[10px] text-gray-400 mt-[3px]">Max Group</p>
              </div>
            </div>
            <div className="flex items-start gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gray-400 mt-[1px] shrink-0" />
              <div>
                <p className="text-[14px] font-bold text-gray-900 leading-none">
                  {nextSlot ? formatBatchDate(nextSlot.departureDate) : "TBD"}
                </p>
                <p className="text-[10px] text-gray-400 mt-[3px]">Next Batch</p>
              </div>
            </div>
          </div>

          {/* Rating row */}
          <div className="flex items-center gap-1.5">
            <span className="text-[#FBBF24] text-[14px] leading-none">★</span>
            <span className="text-[14px] font-bold text-gray-900 leading-none">{trip.rating.toFixed(1)}</span>
            <span className="text-[11px] text-gray-400">· {trip.reviewCount} reviews</span>
            {nextSlot && nextSlot.slotsLeft <= 4 && (
              <span className="ml-auto text-[10px] font-semibold text-[#f4a261]">
                {nextSlot.slotsLeft} spots left
              </span>
            )}
          </div>
        </div>

        {/* Right: map button */}
        <div
          className="w-[78px] h-[78px] rounded-[18px] shrink-0 flex items-center justify-center self-end"
          style={{ background: "#0a5562" }}
        >
          <MiniMap trip={trip} />
        </div>
      </div>
    </div>
  );
}
