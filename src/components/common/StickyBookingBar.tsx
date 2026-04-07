"use client";

import { useEffect, useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Trip } from "@/types/trip";

interface StickyBookingBarProps {
  trip: Trip;
}

export function StickyBookingBar({ trip }: StickyBookingBarProps) {
  const [visible, setVisible] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Show bar once user scrolls past the hero area
    function handleScroll() {
      setVisible(window.scrollY > 300);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Hide bar when sidebar is visible OR when user has scrolled past it (toward related trips)
    const target = document.getElementById("booking-sidebar");
    if (target) {
      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            // Sidebar is on screen — no need for the bar
            setVisible(false);
          } else if (entry.boundingClientRect.top < 0) {
            // Sidebar is above viewport — user scrolled past it
            setVisible(false);
          } else {
            // Sidebar is below viewport — show bar if past hero
            setVisible(window.scrollY > 300);
          }
        },
        { threshold: 0 }
      );
      observerRef.current.observe(target);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  function handleClick() {
    const target = document.getElementById("booking-sidebar");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Only shown when sidebar is off-screen (mobile/tablet — lg:hidden)
  // Not needed on desktop since sidebar is always visible in the layout
  if (!trip) return null;

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white border-t border-gray-100 shadow-lg px-4 py-3 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <button
        type="button"
        onClick={handleClick}
        className="w-full flex items-center justify-center gap-2 bg-[#0d7377] hover:bg-[#0b6165] active:bg-[#095356] text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors duration-200"
      >
        View Pricing
        <ChevronDown className="w-4 h-4" />
      </button>
    </div>
  );
}
