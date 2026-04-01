"use client";

import { TripCategory } from "@/types/trip";

type DurationFilter = "all" | "short" | "medium" | "long";

interface TripFilterBarProps {
  activeCategory: TripCategory | "All";
  activeDuration: DurationFilter;
  onCategoryChange: (cat: TripCategory | "All") => void;
  onDurationChange: (dur: DurationFilter) => void;
  categories: Array<TripCategory | "All">;
}

const DURATION_OPTIONS: { label: string; value: DurationFilter }[] = [
  { label: "Any length", value: "all" },
  { label: "1–7 days", value: "short" },
  { label: "7–14 days", value: "medium" },
  { label: "14+ days", value: "long" },
];

export function TripFilterBar({
  activeCategory,
  activeDuration,
  onCategoryChange,
  onDurationChange,
  categories,
}: TripFilterBarProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? "bg-[#0d7377] text-white shadow-sm"
                : "bg-white text-[#1a1a2e]/60 border border-gray-200 hover:border-[#0d7377]/40 hover:text-[#0d7377]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Duration pills */}
      <div className="flex flex-wrap gap-2">
        {DURATION_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onDurationChange(opt.value)}
            className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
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
  );
}
