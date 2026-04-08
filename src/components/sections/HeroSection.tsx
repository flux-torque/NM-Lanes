"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HeroSearchBar } from "@/components/common/HeroSearchBar";

const DESTINATIONS = [
  {
    id: 0,
    name: "SPITI",
    subtitle: "Explore Beautiful",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1920&q=80",
    alt: "Spiti Valley dramatic mountain landscape with Key Monastery",
  },
  {
    id: 1,
    name: "MANALI",
    subtitle: "Discover Majestic",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80",
    alt: "Manali snow-capped Himalayan peaks and lush valley",
  },
  {
    id: 2,
    name: "LEH",
    subtitle: "Journey Through",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    alt: "Leh Ladakh panoramic mountain vista with crystal lake",
  },
  {
    id: 3,
    name: "DEHRADUN",
    subtitle: "Escape To",
    image: "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=1920&q=80",
    alt: "Dehradun lush green valley and Himalayan foothills at golden hour",
  },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoKey, setAutoKey] = useState(0);

  const total = DESTINATIONS.length;

  const goTo = useCallback((index: number, dir: number, manual = false) => {
    setDirection(dir);
    setCurrent(index);
    if (manual) setAutoKey((k) => k + 1);
  }, []);

  const prev = useCallback(() => goTo((current - 1 + total) % total, -1, true), [current, total, goTo]);
  const next = useCallback(() => goTo((current + 1) % total, 1, true), [current, total, goTo]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const t = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % total);
    }, 5000);
    return () => clearInterval(t);
  }, [shouldReduceMotion, total, autoKey]);

  const prevIdx = (current - 1 + total) % total;
  const nextIdx = (current + 1) % total;

  const imageVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? "3%" : "-3%", opacity: 0, scale: 1.04 }),
    center: { x: "0%", opacity: 1, scale: 1, transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] as const } },
    exit: (dir: number) => ({ x: dir > 0 ? "-3%" : "3%", opacity: 0, scale: 1.04, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const } }),
  };

  const textVariants = {
    enter: (dir: number) => ({ y: dir > 0 ? 28 : -28, opacity: 0 }),
    center: { y: 0, opacity: 1, transition: { duration: 0.55, delay: 0.18, ease: "easeOut" as const } },
    exit: (dir: number) => ({ y: dir > 0 ? -18 : 18, opacity: 0, transition: { duration: 0.35, ease: "easeIn" as const } }),
  };

  return (
    <section
      className="w-full px-4 sm:px-[6%] pt-16 pb-4 sm:pt-20 sm:pb-6 lg:pt-24 lg:pb-8"
    >
      {/* ── Hero card — no overflow-hidden so search bar dropdowns can escape ── */}
      <div className="relative w-full rounded-2xl min-h-[580px] md:min-h-0 md:aspect-auto md:h-[48vw] md:max-h-[820px]">

        {/* Image layer — own overflow-hidden to clip slide animations inside rounded corners */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div key={current} custom={direction} variants={imageVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
              <Image
                src={DESTINATIONS[current].image}
                alt={DESTINATIONS[current].alt}
                fill
                priority={current === 0}
                className="object-cover object-center"
                sizes="88vw"
              />
            </motion.div>
          </AnimatePresence>
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/75" />
        </div>

        {/* ── Content: title + search bar grouped, sitting at 55% from top ── */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none select-none">
          <div className="flex flex-col items-center w-full px-4 sm:px-8 md:px-[14%]" style={{ gap: "clamp(2rem, 8vw, 8rem)" }}>

            {/* Title */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center w-full"
              >
                <p
                  className="text-white/85 mb-1 leading-none"
                  style={{ fontFamily: "'Dancing Script', cursive", fontSize: "clamp(0.9rem, 3.2vw, 2.2rem)", fontWeight: 600 }}
                >
                  {DESTINATIONS[current].subtitle}
                </p>
                <h1
                  className="text-white leading-none"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(1.8rem, 10vw, 9rem)", fontWeight: 900, letterSpacing: "-0.02em" }}
                >
                  {DESTINATIONS[current].name}
                </h1>
              </motion.div>
            </AnimatePresence>

            {/* Search bar */}
            <div className="pointer-events-auto w-full flex justify-center">
              <HeroSearchBar />
            </div>

          </div>
        </div>

        {/* ── Left nav hover area ── */}
        <button
          className="absolute left-0 top-0 h-full w-[12%] sm:w-[13%] z-20 flex items-center justify-center group"
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous destination"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-2xl" />
          <div className="relative z-10 flex flex-col items-center gap-1.5">
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white/35 group-hover:text-white/95 transition-colors duration-300" />
            <span className="text-[10px] sm:text-xs tracking-widest text-white/0 group-hover:text-white/60 transition-colors duration-300 hidden sm:block"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              {DESTINATIONS[prevIdx].name}
            </span>
          </div>
        </button>

        {/* ── Right nav hover area ── */}
        <button
          className="absolute right-0 top-0 h-full w-[12%] sm:w-[13%] z-20 flex items-center justify-center group"
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next destination"
        >
          <div className="absolute inset-0 bg-gradient-to-l from-black/55 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-r-2xl" />
          <div className="relative z-10 flex flex-col items-center gap-1.5">
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white/35 group-hover:text-white/95 transition-colors duration-300" />
            <span className="text-[10px] sm:text-xs tracking-widest text-white/0 group-hover:text-white/60 transition-colors duration-300 hidden sm:block"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              {DESTINATIONS[nextIdx].name}
            </span>
          </div>
        </button>

      </div>
    </section>
  );
}
