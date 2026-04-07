"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronDown } from "lucide-react";
import { PICKUP_LOCATIONS, PickupLocation } from "@/lib/data/locations";

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

interface LocationDropdownProps {
  label: string;
  selected: PickupLocation;
  onChange: (loc: PickupLocation) => void;
  iconColor?: string;
}

export function LocationDropdown({ label, selected, onChange, iconColor = "text-[#0d7377]" }: LocationDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex-1">
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-[#1a1a2e] hover:border-[#0d7377] transition-colors bg-white"
      >
        <span className="flex items-center gap-1.5 min-w-0">
          <MapPin className={`w-3.5 h-3.5 flex-shrink-0 ${iconColor}`} />
          <span className="font-medium truncate">{selected.label}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-1 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg z-30 overflow-hidden max-h-48 overflow-y-auto"
          >
            {PICKUP_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => { onChange(loc); setOpen(false); }}
                className={[
                  "w-full px-3 py-2.5 text-sm transition-colors text-left flex items-center justify-between",
                  loc.id === selected.id
                    ? "bg-[#0d7377]/8 text-[#0d7377] font-semibold"
                    : "text-gray-600 hover:bg-gray-50",
                ].join(" ")}
              >
                <span>{loc.label}</span>
                {loc.surcharge > 0 && (
                  <span className="text-xs text-gray-400">+{formatINR(loc.surcharge)}</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
