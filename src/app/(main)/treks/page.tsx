"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { trips } from "@/lib/data/trips";
import { TripsGrid } from "@/components/sections/TripsGrid";

type DurationFilter = "all" | "short" | "medium" | "long";

const DIFFICULTY_OPTIONS = ["All", "Easy", "Moderate", "Challenging"] as const;
type DifficultyFilter = (typeof DIFFICULTY_OPTIONS)[number];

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

export default function TreksPage() {
  const [activeDifficulty, setActiveDifficulty] = useState<DifficultyFilter>("All");
  const [activeDuration, setActiveDuration] = useState<DurationFilter>("all");

  const trekTrips = useMemo(() => trips.filter((t) => t.category === "Trek"), []);

  const filtered = useMemo(
    () =>
      trekTrips.filter((t) => {
        const diffOk = activeDifficulty === "All" || t.difficulty === activeDifficulty;
        const durOk = matchesDuration(t.duration, activeDuration);
        return diffOk && durOk;
      }),
    [trekTrips, activeDifficulty, activeDuration]
  );

  const DURATION_OPTIONS: { label: string; value: DurationFilter }[] = [
    { label: "Any length", value: "all" },
    { label: "1–7 days", value: "short" },
    { label: "7–14 days", value: "medium" },
    { label: "14+ days", value: "long" },
  ];

  return (
    <main className="min-h-screen bg-[#f9f5f0]">
      {/* Page header */}
      <div className="bg-[#1a1a2e]">
        <div className="px-4 sm:px-8 lg:px-[13%] pt-32 pb-10">
          <p className="text-white/60 text-sm font-semibold tracking-widest uppercase mb-2">
            Mountain expeditions
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Treks
          </h1>
          <p className="text-white/60 text-base">
            {trekTrips.length} high-altitude expeditions — certified guides, teahouse stays, unforgettable summits.
          </p>
        </div>
      </div>

      {/* Filters + Grid */}
      <div className="px-4 sm:px-8 lg:px-[13%] py-8">
        {/* Filter row */}
        <div className="flex flex-wrap gap-4 mb-7">
          {/* Difficulty pills */}
          <div className="flex flex-wrap gap-2">
            {DIFFICULTY_OPTIONS.map((d) => (
              <button
                key={d}
                onClick={() => setActiveDifficulty(d)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeDifficulty === d
                    ? "bg-[#1a1a2e] text-white shadow-sm"
                    : "bg-white text-[#1a1a2e]/60 border border-gray-200 hover:border-[#0d7377]/40 hover:text-[#0d7377]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="w-px bg-gray-200 hidden sm:block self-stretch" />

          {/* Duration pills */}
          <div className="flex flex-wrap gap-2">
            {DURATION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setActiveDuration(opt.value)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeDuration === opt.value
                    ? "bg-[#1a1a2e] text-white"
                    : "bg-white text-[#1a1a2e]/50 border border-gray-200 hover:border-[#1a1a2e]/30 hover:text-[#1a1a2e]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count + active date filter */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
          <p className="text-sm text-gray-400">
            {filtered.length === trekTrips.length
              ? `All ${filtered.length} treks`
              : `${filtered.length} of ${trekTrips.length} treks`}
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
