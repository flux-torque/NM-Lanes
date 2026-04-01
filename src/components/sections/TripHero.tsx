"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Trip } from "@/types/trip";

interface TripHeroProps {
  trip: Trip;
}

export function TripHero({ trip }: TripHeroProps) {
  return (
    <div className="relative w-full h-[340px] md:h-[420px] overflow-hidden">
      {/* Background image */}
      <Image
        src={trip.image}
        alt={trip.title}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />

      {/* Breadcrumb — top left */}
      <div className="absolute top-5 left-5 md:left-8 z-10">
        <nav className="flex items-center gap-1.5 text-xs text-white/60">
          <Link href="/" className="hover:text-white/90 transition-colors">
            Home
          </Link>
          <span className="text-white/40">/</span>
          <Link href="/trips" className="hover:text-white/90 transition-colors">
            Trips
          </Link>
          <span className="text-white/40">/</span>
          <span className="text-white/80 line-clamp-1 max-w-[160px] md:max-w-none">
            {trip.title}
          </span>
        </nav>
      </div>

      {/* Bottom-left content */}
      <motion.div
        className="absolute bottom-6 left-5 md:left-8 right-5 md:right-8 z-10"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Star rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <Star className="w-4 h-4 fill-[#f4a261] text-[#f4a261]" />
          <span className="text-white font-semibold text-sm">{trip.rating}</span>
          <span className="text-white/60 text-sm">({trip.reviewCount} reviews)</span>
        </div>

        {/* Title */}
        <h1
          className="text-3xl md:text-5xl font-semibold text-white leading-tight mb-3"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {trip.title}
        </h1>

        {/* Destination + duration row */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 text-white/85 text-sm">
            <MapPin className="w-4 h-4 text-[#f4a261]" />
            <span>
              {trip.destination}, {trip.country}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-white/85 text-sm">
            <Clock className="w-4 h-4 text-[#f4a261]" />
            <span>
              {trip.duration} Days / {trip.duration - 1} Nights
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
