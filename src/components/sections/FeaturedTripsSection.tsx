"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { TripCard } from "@/components/common/TripCard";
import { featuredTrips } from "@/lib/data/trips";

export function FeaturedTripsSection() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative z-0 bg-white pt-28 pb-20 lg:pt-36 lg:pb-28" ref={ref}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Tagline — sits in the white space just below the hero stat cards */}
        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-center text-sm font-medium tracking-[0.18em] uppercase text-gray-400 mb-16"
        >
          Your Journey, Your Story
        </motion.p>

        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#0d7377] text-sm font-semibold tracking-[0.15em] uppercase mb-3 block">
            Hand-Picked For You
          </span>
          <h2
            className="text-[#1a1a2e] text-4xl sm:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Featured Expeditions
          </h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Each journey is curated by our travel experts — designed to go deeper, not just further.
          </p>
        </motion.div>

        {/* Trip cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredTrips.map((trip, i) => (
            <motion.div
              key={trip.id}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
            >
              <TripCard trip={trip} />
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/trips"
            className="inline-flex items-center gap-2.5 bg-[#0d7377] hover:bg-[#0a5f62] text-white font-semibold px-7 py-3.5 rounded-full transition-colors group"
          >
            View All Trips
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
