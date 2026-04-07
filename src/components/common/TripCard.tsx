"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Users, Star, ArrowRight, MapPin, Heart } from "lucide-react";
import { Trip } from "@/types/trip";
import { useWishlist } from "@/hooks/useWishlist";

interface TripCardProps {
  trip: Trip;
}

const STATUS_STYLES: Record<Trip["status"], string> = {
  Available: "bg-emerald-100 text-emerald-700",
  "Almost Full": "bg-[#f4a261]/15 text-[#e8883a]",
  "Sold Out": "bg-gray-100 text-gray-400",
};

export function TripCard({ trip }: TripCardProps) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(trip.slug);

  return (
    <Link
      href={`/trips/${trip.slug}`}
      className="group block bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={trip.image}
          alt={trip.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-[#f4a261] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {trip.category}
          </span>
        </div>

        {/* Wishlist + Status row */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            type="button"
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            onClick={(e) => { e.preventDefault(); toggle(trip.slug); }}
            className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-200 ${
              saved
                ? "bg-[#0d7377] text-white"
                : "bg-white/80 backdrop-blur-sm text-gray-500 hover:bg-white hover:text-[#0d7377]"
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? "fill-white" : ""}`} />
          </button>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[trip.status]}`}>
            {trip.status}
          </span>
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-white/95 backdrop-blur-sm text-[#0d7377] text-sm font-bold px-3 py-1 rounded-full">
            From {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(trip.priceINR)}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        {/* Destination */}
        <div className="flex items-center gap-1.5 mb-2">
          <MapPin className="w-3.5 h-3.5 text-[#0d7377]" />
          <span className="text-[#0d7377] text-xs font-medium tracking-wide">
            {trip.destination}, {trip.country}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-[#1a1a2e] text-lg font-bold leading-snug mb-3 group-hover:text-[#0d7377] transition-colors line-clamp-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {trip.title}
        </h3>

        {/* Short description */}
        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {trip.shortDescription}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <Clock className="w-3.5 h-3.5" />
            {trip.duration} days
          </div>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <Users className="w-3.5 h-3.5" />
            Max {trip.groupSize.max}
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-xs ml-auto">
            <Star className="w-3.5 h-3.5 fill-[#f4a261] text-[#f4a261]" />
            <span className="font-medium text-gray-700">{trip.rating}</span>
            <span className="text-gray-400">({trip.reviewCount})</span>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-4 flex items-center text-[#0d7377] text-sm font-semibold gap-1 group-hover:gap-2 transition-all">
          View Details
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
