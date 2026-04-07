"use client";

import { CalendarDays, X } from "lucide-react";

interface DateRangePickerProps {
  fromDate: string;
  toDate: string;
  onFromChange: (val: string) => void;
  onToChange: (val: string) => void;
  onClear: () => void;
  minDays: number;
  hasError: boolean;
}

export function DateRangePicker({
  fromDate,
  toDate,
  onFromChange,
  onToChange,
  onClear,
  minDays,
  hasError,
}: DateRangePickerProps) {
  const hasSelection = fromDate || toDate;
  const today = new Date().toISOString().split("T")[0];

  return (
    <div>
      {/* Header row */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <CalendarDays className="w-3.5 h-3.5 text-[#0d7377]" />
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Pick your dates</p>
        </div>
        {hasSelection && (
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#0d7377] transition-colors"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {/* Date inputs — stacked on mobile, side-by-side on sm+ */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <div className="flex-1 flex items-center gap-2 border rounded-xl px-3 py-2 transition-colors
          bg-white
          hover:border-[#0d7377]/50
          focus-within:border-[#0d7377]
          border-gray-200
        ">
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">From</span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => onFromChange(e.target.value)}
            min={today}
            className="flex-1 min-w-0 text-sm text-[#1a1a2e] outline-none bg-transparent"
          />
        </div>

        <div className="flex-1 flex items-center gap-2 border rounded-xl px-3 py-2 transition-colors
          bg-white
          hover:border-[#0d7377]/50
          focus-within:border-[#0d7377]
          border-gray-200
        ">
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">To</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => onToChange(e.target.value)}
            min={fromDate || today}
            className="flex-1 min-w-0 text-sm text-[#1a1a2e] outline-none bg-transparent"
          />
        </div>
      </div>

      {/* Selected range display */}
      {fromDate && toDate && !hasError && (
        <p className="text-xs text-[#0d7377] font-medium mt-1.5">
          {new Date(fromDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
          {" — "}
          {new Date(toDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </p>
      )}

      {hasError && (
        <p className="text-xs text-amber-600 font-medium mt-1.5">
          Minimum {minDays} days required for this trip
        </p>
      )}
    </div>
  );
}
