"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Compass, ArrowRight } from "lucide-react";

export default function ComingSoonPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#1a1a2e]">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#0d7377]/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#f4a261]/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#0d7377]/5 blur-3xl" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl mx-auto">
        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-xl bg-[#0d7377] flex items-center justify-center">
            <Compass className="w-6 h-6 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-white text-2xl font-semibold tracking-wide">Nomad Lanes</span>
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-center gap-2 mb-6"
        >
          <MapPin className="w-4 h-4 text-[#f4a261]" strokeWidth={2} />
          <span className="text-[#f4a261] text-sm font-medium tracking-[0.15em] uppercase">
            Something exciting is coming
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-white text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6"
        >
          Your Journey,
          <br />
          <span className="text-[#0d7377]">Your Story.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/60 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
        >
          We&apos;re crafting a world-class travel experience for you. Curated destinations,
          bespoke itineraries, and memories that last a lifetime — all in one place.
        </motion.p>

        {/* Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-1 pl-4 py-1 gap-3 backdrop-blur-sm">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-white placeholder:text-white/40 text-sm outline-none w-56"
            />
            <button className="bg-[#0d7377] hover:bg-[#0a5f62] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer">
              Notify Me <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-16 flex items-center gap-8 sm:gap-14"
        >
          {[
            { value: "50+", label: "Destinations" },
            { value: "1K+", label: "Happy Travelers" },
            { value: "100%", label: "Curated" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-white text-2xl sm:text-3xl font-bold">{stat.value}</span>
              <span className="text-white/40 text-xs sm:text-sm mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 text-white/20 text-xs tracking-widest uppercase"
      >
        © 2025 Nomad Lanes — All rights reserved
      </motion.div>
    </main>
  );
}
