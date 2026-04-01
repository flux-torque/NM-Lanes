"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TripCard } from "@/components/common/TripCard";
import { Trip } from "@/types/trip";
import { MapPin } from "lucide-react";

interface TripsGridProps {
  trips: Trip[];
}

export function TripsGrid({ trips }: TripsGridProps) {
  if (trips.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#0d7377]/8 flex items-center justify-center mb-4">
          <MapPin className="w-6 h-6 text-[#0d7377]/60" />
        </div>
        <p className="text-[#1a1a2e] font-semibold text-lg mb-1">No trips found</p>
        <p className="text-gray-400 text-sm">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {trips.map((trip, i) => (
          <motion.div
            key={trip.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
          >
            <TripCard trip={trip} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
