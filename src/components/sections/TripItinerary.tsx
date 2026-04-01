"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trip } from "@/types/trip";

interface TripItineraryProps {
  trip: Trip;
}

interface DayCardProps {
  day: Trip["itinerary"][number];
  index: number;
  image: string;
}

function DayCard({ day, index, image }: DayCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: Math.min(index * 0.08, 0.32) }}
    >
      {/* Day image with badge */}
      <div className="relative h-52">
        <Image
          src={image}
          alt={day.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 65vw"
        />
        {/* "Day N" badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-[#0d7377] text-white text-xs font-semibold px-3 py-1 rounded-full">
            Day {day.day}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="text-[#1a1a2e] font-semibold text-base leading-snug mb-2">
          {day.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">{day.description}</p>

        {day.highlights && day.highlights.length > 0 && (
          <div className="mt-3">
            <p className="text-sm font-medium text-[#1a1a2e] mb-2">Activities:</p>
            <ul className="space-y-1.5">
              {day.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0d7377] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-600">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function TripItinerary({ trip }: TripItineraryProps) {
  const allImages = [trip.image, ...trip.gallery];

  return (
    <div>
      <h2
        className="text-2xl font-semibold text-[#1a1a2e] mb-6"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        Day-by-Day Itinerary
      </h2>

      <div className="space-y-5">
        {trip.itinerary.map((day, index) => (
          <DayCard
            key={day.day}
            day={day}
            index={index}
            image={allImages[index % allImages.length]}
          />
        ))}
      </div>
    </div>
  );
}
