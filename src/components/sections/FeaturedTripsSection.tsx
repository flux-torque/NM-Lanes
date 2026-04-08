"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TripCard } from "@/components/common/TripCard";
import { trips } from "@/lib/data/trips";

type Tab = "trips" | "treks";

const nonTrekTrips = trips.filter((t) => t.category !== "Trek").slice(0, 3);
const trekTrips = trips.filter((t) => t.category === "Trek").slice(0, 3);

// ── Typewriter cycling between "For Nomad" and "By Nomad" ──────────────────
function AnimatedTagline() {
  const [text, setText] = useState("For Nomad");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const phrases = ["For Nomad", "By Nomad"];
    const target = phrases[phraseIdx];
    let timer: ReturnType<typeof setTimeout>;

    if (isTyping) {
      if (text.length < target.length) {
        timer = setTimeout(() => setText(target.slice(0, text.length + 1)), 85);
      } else {
        timer = setTimeout(() => setIsTyping(false), 1800);
      }
    } else {
      if (text.length > 0) {
        timer = setTimeout(() => setText((t) => t.slice(0, -1)), 50);
      } else {
        timer = setTimeout(() => {
          setPhraseIdx((i) => (i + 1) % phrases.length);
          setIsTyping(true);
        }, 0);
      }
    }
    return () => clearTimeout(timer);
  }, [text, isTyping, phraseIdx, shouldReduceMotion]);

  return (
    <span className="inline-flex items-center gap-0.5 text-[#0d7377]">
      {text}
      <span className="inline-block w-[2px] h-[0.9em] bg-[#0d7377] ml-0.5 align-middle animate-pulse rounded-full" />
    </span>
  );
}

// ── Section ────────────────────────────────────────────────────────────────
export function FeaturedTripsSection() {
  const [activeTab, setActiveTab] = useState<Tab>("trips");
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const displayed = activeTab === "trips" ? nonTrekTrips : trekTrips;

  return (
    <section className="relative z-0 bg-white pt-16 pb-20 lg:pt-20 lg:pb-24" ref={ref}>
      <div className="mx-auto px-4 sm:px-8 lg:px-[10%]">

        {/* Animated tagline */}
        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-sm font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4"
        >
          Hand Picked &nbsp;·&nbsp; <AnimatedTagline />
        </motion.p>

        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-center mb-3"
        >
          <h2
            className="text-[#1a1a2e] leading-tight mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", fontWeight: 800 }}
          >
            Featured{" "}
            <span className="italic text-[#0d7377]">Expeditions</span>
          </h2>
          <p className="text-gray-400 text-base max-w-md mx-auto">
            Each journey is curated by our travel experts — designed to go deeper, not just further.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex bg-gray-100 rounded-full p-1 gap-1">
            {(["trips", "treks"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-7 py-2 rounded-full text-sm font-semibold transition-all duration-300 capitalize ${
                  activeTab === tab ? "bg-[#0d7377] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {displayed.map((trip, i) => (
              <motion.div
                key={trip.id}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <TripCard trip={trip} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex justify-center mt-10"
        >
          <Link
            href={activeTab === "trips" ? "/trips" : "/treks"}
            className="inline-flex items-center gap-2 bg-[#0d7377] hover:bg-[#0a5f62] text-white font-semibold px-7 py-3 rounded-full transition-colors group text-sm"
          >
            {activeTab === "trips" ? "View All Trips" : "View All Treks"}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
