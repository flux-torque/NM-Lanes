"use client";

import { useEffect, useState } from "react";
import { Trip } from "@/types/trip";

interface StickyBookingBarProps {
  trip: Trip;
  priceINR?: number;
  roomMultiplier?: number;
}

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function StickyBookingBar({
  trip,
  priceINR,
  roomMultiplier = 1,
}: StickyBookingBarProps) {
  const [visible, setVisible] = useState(false);

  const displayPrice = priceINR
    ? Math.round(priceINR * roomMultiplier)
    : trip.priceINR;

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 300);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white border-t border-gray-100 shadow-lg px-4 py-3 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="flex items-center justify-between gap-4 max-w-sm mx-auto">
        {/* Price */}
        <div>
          <p className="text-xs text-gray-400 leading-none mb-0.5">per person</p>
          <p className="text-xl font-bold text-[#1a1a2e]">{formatINR(displayPrice)}</p>
        </div>

        {/* Book Now */}
        <button
          type="button"
          className="bg-[#0d7377] hover:bg-[#0b6165] active:bg-[#095356] text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors duration-200 whitespace-nowrap"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
