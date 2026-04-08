"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Compass } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navItems } from "@/lib/data/navigation";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const scrollY = useScrollPosition();

  const isScrolled = scrollY > 10;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 bg-white/95 backdrop-blur-md ${
          isScrolled ? "shadow-sm" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-[#0d7377] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                <Compass className="w-5 h-5 text-white" strokeWidth={1.8} />
              </div>
              <span
                className="text-xl font-bold tracking-tight text-[#1a1a2e]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Nomad Lanes
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item) =>
                item.disabled ? (
                  <span
                    key={item.href}
                    className="px-5 py-2.5 text-[15px] font-medium rounded-full cursor-not-allowed text-gray-300"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-5 py-2.5 text-[15px] font-medium rounded-full transition-colors ${
                      pathname === item.href
                        ? "text-[#0d7377] bg-[#0d7377]/8"
                        : "text-[#1a1a2e]/70 hover:text-[#1a1a2e] hover:bg-black/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/trips"
                className="px-5 py-2.5 bg-[#0d7377] hover:bg-[#0a5f62] text-white text-sm font-semibold rounded-full transition-colors"
              >
                Book a Trip
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:bg-black/5 text-[#1a1a2e]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
      />
    </>
  );
}
