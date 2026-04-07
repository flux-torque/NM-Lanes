"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { trips } from "@/lib/data/trips";
import { TripCategory } from "@/types/trip";
import { TripFilterBar } from "@/components/sections/TripFilterBar";
import { TripsGrid } from "@/components/sections/TripsGrid";

type DurationFilter = "all" | "short" | "medium" | "long";

const TRIP_CATEGORIES: Array<TripCategory | "All"> = [
  "All",
  "Adventure",
  "Cultural",
  "Beach",
  "Mountain",
  "City",
  "Wildlife",
];

function matchesDuration(days: number, filter: DurationFilter): boolean {
  if (filter === "all") return true;
  if (filter === "short") return days <= 7;
  if (filter === "medium") return days > 7 && days <= 14;
  return days > 14;
}

function DateFilterBadge() {
  const searchParams = useSearchParams();
  const fromParam = searchParams.get("from") ?? "";
  const toParam = searchParams.get("to") ?? "";
  if (!fromParam || !toParam) return null;
  return (
    <span className="text-xs font-medium text-[#0d7377] bg-[#0d7377]/8 px-3 py-1 rounded-full">
      {new Date(fromParam).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
      {" — "}
      {new Date(toParam).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
    </span>
  );
}

export default function TripsPage() {
  const [activeCategory, setActiveCategory] = useState<TripCategory | "All">("All");
  const [activeDuration, setActiveDuration] = useState<DurationFilter>("all");

  // Exclude trek-category trips — those live on /treks
  const nonTrekTrips = useMemo(() => trips.filter((t) => t.category !== "Trek"), []);

  const filtered = useMemo(
    () =>
      nonTrekTrips.filter((t) => {
        const catOk = activeCategory === "All" || t.category === activeCategory;
        const durOk = matchesDuration(t.duration, activeDuration);
        return catOk && durOk;
      }),
    [nonTrekTrips, activeCategory, activeDuration]
  );

  return (
    <main className="min-h-screen bg-[#f9f5f0]">
      {/* Page header */}
      <div className="bg-[#1a1a2e]">
        <div className="px-4 sm:px-8 lg:px-[13%] pt-32 pb-10">
          <p className="text-white/60 text-sm font-semibold tracking-widest uppercase mb-2">
            Explore the world
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Upcoming Trips
          </h1>
          <p className="text-white/60 text-base">
            {nonTrekTrips.length} curated journeys — handpicked destinations, expert guides, small groups.
          </p>
        </div>
      </div>

      {/* Filters + Grid */}
      <div className="px-4 sm:px-8 lg:px-[13%] py-8">
        {/* Filter bar */}
        <div className="mb-7">
          <TripFilterBar
            activeCategory={activeCategory}
            activeDuration={activeDuration}
            onCategoryChange={setActiveCategory}
            onDurationChange={setActiveDuration}
            categories={TRIP_CATEGORIES}
          />
        </div>

        {/* Results count + active date filter */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
          <p className="text-sm text-gray-400">
            {filtered.length === nonTrekTrips.length
              ? `All ${filtered.length} trips`
              : `${filtered.length} of ${nonTrekTrips.length} trips`}
          </p>
          <Suspense fallback={null}>
            <DateFilterBadge />
          </Suspense>
        </div>

        {/* Grid */}
        <TripsGrid trips={filtered} />
      </div>
    </main>
  );
}
