"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TripCard } from "@/components/common/TripCard";
import { trips } from "@/lib/data/trips";

type Tab = "trips" | "treks";

const nonTrekTrips = trips.filter((t) => t.category !== "Trek").slice(0, 3);
const trekTrips = trips.filter((t) => t.category === "Trek").slice(0, 3);

export function FeaturedTripsSection() {
  const [activeTab, setActiveTab] = useState<Tab>("trips");
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const displayed = activeTab === "trips" ? nonTrekTrips : trekTrips;

  return (
    <section className="relative z-0 bg-white pt-10 pb-20 sm:pt-28 lg:pt-36 lg:pb-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Tagline */}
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
          className="text-center mb-10"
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

        {/* Toggle switch */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-[#f9f5f0] rounded-full p-1 gap-1">
            <button
              onClick={() => setActiveTab("trips")}
              className={`relative px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "trips"
                  ? "bg-[#0d7377] text-white shadow-sm"
                  : "text-[#1a1a2e]/50 hover:text-[#1a1a2e]"
              }`}
            >
              Trips
            </button>
            <button
              onClick={() => setActiveTab("treks")}
              className={`relative px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "treks"
                  ? "bg-[#0d7377] text-white shadow-sm"
                  : "text-[#1a1a2e]/50 hover:text-[#1a1a2e]"
              }`}
            >
              Treks
            </button>
          </div>
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {displayed.map((trip, i) => (
              <motion.div
                key={trip.id}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <TripCard trip={trip} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View all CTA */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <Link
            href={activeTab === "trips" ? "/trips" : "/treks"}
            className="inline-flex items-center gap-2.5 bg-[#0d7377] hover:bg-[#0a5f62] text-white font-semibold px-7 py-3.5 rounded-full transition-colors group"
          >
            {activeTab === "trips" ? "View All Trips" : "View All Treks"}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
