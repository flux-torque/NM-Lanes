"use client";

import { useState } from "react";
import { Check, Download, ChevronDown } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Trip } from "@/types/trip";

interface TripItineraryProps {
  trip: Trip;
}

function DayAccordion({ day, index }: { day: Trip["itinerary"][number]; index: number }) {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut", delay: Math.min(index * 0.06, 0.3) }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
    >
      {/* Header row — always visible */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left hover:bg-gray-50/60 transition-colors duration-200"
        aria-expanded={open}
      >
        {/* Day number — large, prominent */}
        <div className="shrink-0 text-center w-14 sm:w-16">
          <span
            className="block text-2xl sm:text-3xl font-bold text-[#0d7377] leading-none"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Day
          </span>
          <span
            className="block text-3xl sm:text-4xl font-bold text-[#1a1a2e] leading-none mt-0.5"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {day.day}
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-10 bg-gray-200 shrink-0" />

        {/* Title */}
        <div className="flex-1 min-w-0">
          <p className="text-[#1a1a2e] text-base sm:text-lg font-semibold leading-snug">
            {day.title}
          </p>
          {!open && day.highlights && day.highlights.length > 0 && (
            <p className="text-gray-400 text-xs mt-0.5 truncate hidden sm:block">
              {day.highlights.slice(0, 2).join(" · ")}
              {day.highlights.length > 2 ? ` · +${day.highlights.length - 2} more` : ""}
            </p>
          )}
        </div>

        {/* Chevron */}
        <ChevronDown
          className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Expandable content */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-gray-100">
              {/* Teal accent bar */}
              <div className="w-8 h-0.5 bg-[#0d7377] rounded-full mb-3" />

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                {day.description}
              </p>

              {day.highlights && day.highlights.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-[#1a1a2e] mb-2.5">Activities</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {day.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#0d7377] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function TripItinerary({ trip }: TripItineraryProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-2xl font-semibold text-[#1a1a2e]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Day-by-Day Itinerary
        </h2>
        {/* TODO: replace with trip-specific PDF once generation is implemented */}
        <a
          href="/documents/itinerary-sample.pdf"
          download
          className="flex items-center gap-1.5 border border-[#0d7377] text-[#0d7377] hover:bg-[#0d7377] hover:text-white rounded-full px-4 py-2 text-sm font-medium transition-colors"
        >
          <Download className="w-4 h-4 flex-shrink-0" />
          <span className="hidden sm:inline">Download PDF</span>
        </a>
      </div>

      <div className="space-y-3">
        {trip.itinerary.map((day, index) => (
          <DayAccordion key={day.day} day={day} index={index} />
        ))}
      </div>
    </div>
  );
}
