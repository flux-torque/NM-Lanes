"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { NavItem } from "@/types/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            key="menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed right-0 top-0 h-full w-[280px] bg-[#1a1a2e] z-50 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <span className="text-white font-semibold text-lg">Menu</span>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-8">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.3 }}
                  >
                    {item.disabled ? (
                      <span className="block py-3 px-4 text-white/30 text-lg font-medium cursor-not-allowed">
                        {item.label}
                        <span className="ml-2 text-xs text-white/20 font-normal">Soon</span>
                      </span>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block py-3 px-4 text-white/80 hover:text-white text-lg font-medium transition-colors rounded-xl hover:bg-white/5"
                      >
                        {item.label}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="px-6 pb-8">
              <Link
                href="/trips"
                onClick={onClose}
                className="block w-full text-center bg-[#0d7377] hover:bg-[#0a5f62] text-white font-semibold py-3.5 rounded-full transition-colors"
              >
                Book a Trip
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
