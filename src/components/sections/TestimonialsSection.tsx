"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  occupation: string;
  trip: string;
  rating: number;
  review: string;
  initials: string;
  avatarColor: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    occupation: "Marketing Director",
    trip: "Sacred Valley & Machu Picchu",
    rating: 5,
    review:
      "An experience that genuinely changed how I see the world. The guide knew every hidden corner of Cusco — no tourist traps, just pure authenticity. The sunrise at Machu Picchu alone was worth the entire journey.",
    initials: "SM",
    avatarColor: "bg-[#0d7377]",
  },
  {
    id: "2",
    name: "James Thornton",
    occupation: "Software Engineer",
    trip: "Everest Base Camp Trek",
    rating: 5,
    review:
      "I've done a few treks before, but nothing compares to this. The Sherpa team was exceptional and the logistics were flawless — I just focused on putting one foot in front of the other and soaking it all in.",
    initials: "JT",
    avatarColor: "bg-[#1a1a2e]",
  },
  {
    id: "3",
    name: "Priya Kapoor",
    occupation: "Architect",
    trip: "Hidden Kyoto & Nara",
    rating: 5,
    review:
      "Nomad Lanes crafted an itinerary I could never have pieced together myself. The ryokan they chose was extraordinary, and the tea ceremony experience felt completely genuine — not at all staged for tourists.",
    initials: "PK",
    avatarColor: "bg-[#f4a261]",
  },
  {
    id: "4",
    name: "Tom & Rachel Davies",
    occupation: "Entrepreneurs",
    trip: "Amalfi Coast, Italy",
    rating: 5,
    review:
      "We've traveled extensively as a couple and this was our favourite trip without question. Small group size made all the difference — intimate, flexible, and we made genuine friends along the way.",
    initials: "TD",
    avatarColor: "bg-[#0a5f62]",
  },
  {
    id: "5",
    name: "David Lemaire",
    occupation: "Travel Photographer",
    trip: "Tour du Mont Blanc",
    rating: 5,
    review:
      "As a photographer, I've been to beautiful places. But the TMB route managed to surprise me at every turn. The refuge selections were outstanding and the guide's knowledge of golden hour spots was a real bonus.",
    initials: "DL",
    avatarColor: "bg-[#1a1a2e]",
  },
  {
    id: "6",
    name: "Ananya Sharma",
    occupation: "Secondary School Teacher",
    trip: "Royal Rajasthan",
    rating: 5,
    review:
      "I was nervous to travel solo but the team made me feel completely looked after. The desert camp night was pure magic — folk music under a sky full of stars. I've already recommended Nomad Lanes to everyone I know.",
    initials: "AS",
    avatarColor: "bg-[#0d7377]",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "fill-[#f4a261] text-[#f4a261]" : "fill-gray-100 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(dir: "left" | "right") {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "right" ? 400 : -400, behavior: "smooth" });
  }

  return (
    <section className="bg-white py-20 lg:py-28" ref={sectionRef}>
      <div className="px-4 sm:px-8 lg:px-[13%]">

        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#0d7377] text-sm font-semibold tracking-[0.15em] uppercase mb-3 block">
            Traveler Stories
          </span>
          <h2
            className="text-[#1a1a2e] text-4xl sm:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Told in their own words
          </h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto">
            Real experiences from real travelers. No scripts, no filters — just honest reflections from the road.
          </p>
        </motion.div>

        {/* Scroll track + arrows */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {/* Arrow controls */}
          <div className="flex justify-end gap-2 mb-5">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#1a1a2e]/50 hover:border-[#0d7377] hover:text-[#0d7377] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#1a1a2e]/50 hover:border-[#0d7377] hover:text-[#0d7377] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable row */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-6
                       [scrollbar-width:thin]
                       [scrollbar-color:#0d7377_#f0ece7]
                       [&::-webkit-scrollbar]:h-1.5
                       [&::-webkit-scrollbar-track]:rounded-full
                       [&::-webkit-scrollbar-track]:bg-[#f0ece7]
                       [&::-webkit-scrollbar-thumb]:rounded-full
                       [&::-webkit-scrollbar-thumb]:bg-[#0d7377]/50
                       [&::-webkit-scrollbar-thumb:hover]:bg-[#0d7377]"
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="
                  bg-white border border-gray-100 rounded-2xl p-8
                  shadow-[0_4px_24px_rgba(0,0,0,0.08)]
                  hover:shadow-[0_8px_36px_rgba(0,0,0,0.13)]
                  transition-shadow duration-300
                  flex flex-col gap-6
                  min-w-[300px] sm:min-w-[340px] max-w-[340px]
                  shrink-0
                "
              >
                <StarRating rating={t.rating} />

                <p className="text-gray-600 text-sm leading-relaxed flex-1">
                  &ldquo;{t.review}&rdquo;
                </p>

                <span className="self-start text-[10px] font-semibold text-[#0d7377] bg-[#0d7377]/8 px-3 py-1 rounded-full">
                  {t.trip}
                </span>

                <div className="border-t border-gray-100" />

                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center shrink-0`}>
                    <span className="text-white text-xs font-bold tracking-wide">{t.initials}</span>
                  </div>
                  <div>
                    <p
                      className="text-[#1a1a2e] text-sm font-semibold leading-tight"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {t.name}
                    </p>
                    <p className="text-[#0d7377] text-xs font-medium mt-0.5">{t.occupation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
