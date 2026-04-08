"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { ArrowRight, MapPin, Plane } from "lucide-react";

export function CTASection() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <section id="contact" className="relative py-20 lg:py-28 overflow-hidden bg-[#0d7377]" ref={ref}>
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80"
          alt="Traveler overlooking a scenic landscape"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Decorative travel elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />

        {/* Dotted path */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-white/10"
            style={{ top: `${20 + i * 8}%`, left: `${5 + i * 12}%` }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <Plane className="w-4 h-4 text-[#f4a261] -rotate-12" />
          <span className="text-[#f4a261]/90 text-sm font-medium tracking-[0.15em] uppercase">
            Start Your Journey
          </span>
          <MapPin className="w-4 h-4 text-[#f4a261]" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-white font-bold leading-tight mb-5"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
          }}
        >
          Every destination has a story.
          <br />
          <span className="text-white/75 font-normal italic">Let us help you live it.</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl mx-auto"
        >
          Join thousands of travelers who get exclusive itineraries, early access to new trips, and
          travel inspiration delivered to their inbox.
        </motion.p>

        {/* Email form */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          {submitted ? (
            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-8 py-5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <p className="text-white font-semibold text-sm">You&apos;re on the list!</p>
                <p className="text-white/50 text-xs">Watch your inbox for inspiration.</p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/40 rounded-full px-5 py-3.5 text-sm outline-none focus:border-white/50 focus:bg-white/15 transition-all"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-white hover:bg-[#f9f5f0] text-[#0d7377] font-semibold text-sm px-7 py-3.5 rounded-full transition-colors whitespace-nowrap"
              >
                Get Inspired
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-white/30 text-xs mt-4">
            No spam. Unsubscribe at any time. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
