"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { ShieldCheck, Sparkles, Headphones, Users } from "lucide-react";

const FEATURES = [
  {
    Icon: Sparkles,
    title: "Curated Experiences",
    description:
      "Every itinerary is handcrafted by destination experts — no cookie-cutter tours, no filler days. Just the best each place has to offer.",
  },
  {
    Icon: ShieldCheck,
    title: "Expert Local Guides",
    description:
      "Our guides are storytellers, insiders, and passionate locals who transform sightseeing into genuine connection.",
  },
  {
    Icon: Headphones,
    title: "24/7 Support",
    description:
      "From the moment you book to the moment you land home, our team is always reachable — day or night, wherever you are.",
  },
  {
    Icon: Users,
    title: "Small Groups Only",
    description:
      "We cap every trip so you get the guide's attention, flexible pacing, and a close-knit group that becomes part of the memory.",
  },
];

export function WhyUsSection() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="bg-[#f9f5f0] py-20 lg:py-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#0d7377] text-sm font-semibold tracking-[0.15em] uppercase mb-3 block">
            Why Nomad Lanes
          </span>
          <h2
            className="text-[#1a1a2e] text-4xl sm:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Travel smarter,
            <br />
            <span className="text-[#0d7377]">explore deeper</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto">
            We believe the best travel experiences come from knowing exactly where to look — and who to ask.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
              className="bg-white rounded-3xl p-7 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl bg-[#0d7377]/10 flex items-center justify-center mb-5 group-hover:bg-[#0d7377] transition-colors">
                <Icon className="w-5 h-5 text-[#0d7377] group-hover:text-white transition-colors" strokeWidth={1.8} />
              </div>

              {/* Content */}
              <h3
                className="text-[#1a1a2e] text-xl font-bold mb-3"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stat strip */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-16 bg-[#1a1a2e] rounded-3xl px-4 sm:px-8 py-8 sm:py-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center"
        >
          {[
            { value: "98%", label: "Would Book Again" },
            { value: "50+", label: "Countries Covered" },
            { value: "6K+", label: "Happy Travelers" },
            { value: "9+", label: "Years of Expertise" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span
                className="text-white text-3xl sm:text-4xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {stat.value}
              </span>
              <span className="text-white/40 text-sm font-medium">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
