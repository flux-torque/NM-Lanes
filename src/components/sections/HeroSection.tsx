"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Calendar, DollarSign, Users, ChevronDown } from "lucide-react";

const STATS = [
  { value: "10M+", label: "Total Customers" },
  { value: "09+", label: "Years of Experience" },
  { value: "12K", label: "Total Destinations" },
  { value: "5.0", label: "Average Rating" },
];

const BUDGET_OPTIONS = ["Any Budget", "Under $1,000", "$1,000–$3,000", "$3,000–$5,000", "$5,000+"];
const DURATION_OPTIONS = ["Any Duration", "1–7 Days", "7–14 Days", "14+ Days"];
const GROUP_OPTIONS = ["Any Group", "Solo", "Couple", "Small Group (3–8)", "Large Group (9+)"];

interface SearchState {
  date: string;
  budget: string;
  group: string;
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState<SearchState>({ date: "", budget: "", group: "" });
  const [dateOpen, setDateOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);

  function closeAll() {
    setDateOpen(false);
    setBudgetOpen(false);
    setGroupOpen(false);
  }

  const fadeUp = (delay = 0) => ({
    initial: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.6,
      delay: shouldReduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    // Extra bottom padding so the stat cards (which translate-y-1/2 out) are half-visible
    <section className="relative w-full min-h-screen flex flex-col pb-12">
      {/* Background — overflow-hidden here, NOT on the section, so stat card shadows aren't clipped */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-bg.jpg"
          alt="Mountain landscape at dusk"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient: dark at top for navbar legibility, fades out in middle, returns dark at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/65" />
      </div>

      {/* Main content — centered in the section */}
      <div
        className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16"
        onClick={closeAll}
      >
        {/* Headline */}
        <motion.h1
          {...fadeUp(0.1)}
          className="text-white leading-[1.1] tracking-tight mb-4"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(2.4rem, 5.5vw, 4.8rem)",
            fontWeight: 600,
          }}
        >
          Extraordinary natural
          <br />
          and cultural charm
        </motion.h1>

        {/* Subheadline — one clean line */}
        <motion.p
          {...fadeUp(0.25)}
          className="text-white/60 text-base sm:text-lg mb-10 max-w-sm"
        >
          Exploring the world is an unforgettable adventure.
        </motion.p>

        {/* Search bar */}
        <motion.div {...fadeUp(0.4)} className="w-full max-w-2xl">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1">

              {/* Date */}
              <div className="relative flex-1">
                <button
                  onClick={(e) => { e.stopPropagation(); closeAll(); setDateOpen((o) => !o); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-left"
                >
                  <Calendar className="w-4 h-4 text-white/50 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-white/40 text-[10px] font-medium uppercase tracking-wider block">Date</span>
                    <span className="text-white text-sm truncate block">{search.date || "When?"}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-white/30 transition-transform ${dateOpen ? "rotate-180" : ""}`} />
                </button>
                {dateOpen && (
                  <div
                    className="absolute top-full mt-2 left-0 w-full bg-white rounded-xl shadow-xl z-50 p-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {DURATION_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-[#0d7377]/8 hover:text-[#0d7377] rounded-lg transition-colors"
                        onClick={() => { setSearch((s) => ({ ...s, date: opt === "Any Duration" ? "" : opt })); setDateOpen(false); }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="hidden sm:block w-px h-7 bg-white/15 self-center" />

              {/* Budget */}
              <div className="relative flex-1">
                <button
                  onClick={(e) => { e.stopPropagation(); closeAll(); setBudgetOpen((o) => !o); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-left"
                >
                  <DollarSign className="w-4 h-4 text-white/50 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-white/40 text-[10px] font-medium uppercase tracking-wider block">Budget</span>
                    <span className="text-white text-sm truncate block">{search.budget || "How much?"}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-white/30 transition-transform ${budgetOpen ? "rotate-180" : ""}`} />
                </button>
                {budgetOpen && (
                  <div
                    className="absolute top-full mt-2 left-0 w-full bg-white rounded-xl shadow-xl z-50 p-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-[#0d7377]/8 hover:text-[#0d7377] rounded-lg transition-colors"
                        onClick={() => { setSearch((s) => ({ ...s, budget: opt === "Any Budget" ? "" : opt })); setBudgetOpen(false); }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="hidden sm:block w-px h-7 bg-white/15 self-center" />

              {/* Guest */}
              <div className="relative flex-1">
                <button
                  onClick={(e) => { e.stopPropagation(); closeAll(); setGroupOpen((o) => !o); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-left"
                >
                  <Users className="w-4 h-4 text-white/50 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-white/40 text-[10px] font-medium uppercase tracking-wider block">Guest</span>
                    <span className="text-white text-sm truncate block">{search.group || "Who's coming?"}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-white/30 transition-transform ${groupOpen ? "rotate-180" : ""}`} />
                </button>
                {groupOpen && (
                  <div
                    className="absolute top-full mt-2 left-0 w-full bg-white rounded-xl shadow-xl z-50 p-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {GROUP_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-[#0d7377]/8 hover:text-[#0d7377] rounded-lg transition-colors"
                        onClick={() => { setSearch((s) => ({ ...s, group: opt === "Any Group" ? "" : opt })); setGroupOpen(false); }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search button */}
              <div className="p-1">
                <button className="flex items-center gap-2 bg-white hover:bg-[#f9f5f0] text-[#0d7377] font-medium text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap w-full sm:w-auto justify-center">
                  <Search className="w-4 h-4" />
                  Search
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats cards — sit at bottom edge, translate-y-1/2 to overlap into next section */}
      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
        className="absolute bottom-0 left-0 right-0 translate-y-1/2 z-20"
      >
        {/* 70% width centered — leaves ~15% breathing room on each side */}
        <div className="w-[65%] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.6 + i * 0.08, ease: "easeOut" },
              }}
              whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.02, transition: { duration: 0.22, ease: "easeOut" } }}
              className="bg-white rounded-2xl px-4 py-8 text-center cursor-default"
              style={{
                boxShadow: "0 16px 48px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.10)",
              }}
            >
              <div
                className="text-[#1a1a2e] text-3xl font-semibold leading-none mb-2"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {stat.value}
              </div>
              <div className="text-gray-400 text-xs tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
