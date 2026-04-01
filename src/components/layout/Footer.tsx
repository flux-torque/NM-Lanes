import Link from "next/link";
import { Compass, Instagram, Facebook, Twitter, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-xl bg-[#0d7377] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5 text-white" strokeWidth={1.8} />
              </div>
              <span
                className="text-xl font-bold tracking-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Nomad Lanes
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-[220px]">
              Curated travel experiences to the world&apos;s most remarkable destinations.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Facebook, href: "#", label: "Facebook" },
                { Icon: Twitter, href: "#", label: "Twitter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="text-white/90 font-semibold text-sm tracking-wider uppercase mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Upcoming Trips", href: "/trips" },
                { label: "Destinations", href: "#", disabled: true },
                { label: "Travel Guides", href: "#", disabled: true },
              ].map((item) => (
                <li key={item.label}>
                  {item.disabled ? (
                    <span className="text-white/25 text-sm cursor-not-allowed">{item.label}</span>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-white/50 hover:text-white text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-white/90 font-semibold text-sm tracking-wider uppercase mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {[
                { label: "About Us", disabled: true },
                { label: "How It Works", disabled: true },
                { label: "Testimonials", disabled: true },
                { label: "Careers", disabled: true },
              ].map((item) => (
                <li key={item.label}>
                  <span className="text-white/25 text-sm cursor-not-allowed">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white/90 font-semibold text-sm tracking-wider uppercase mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0d7377] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm leading-relaxed">
                  123 Wanderer&apos;s Way<br />Mumbai, India 400001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0d7377] shrink-0" />
                <a href="mailto:hello@nomadlanes.com" className="text-white/50 hover:text-white text-sm transition-colors">
                  hello@nomadlanes.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0d7377] shrink-0" />
                <a href="tel:+91-99999-00000" className="text-white/50 hover:text-white text-sm transition-colors">
                  +91 99999 00000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            © 2026 Nomad Lanes. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <span key={item} className="text-white/25 text-xs cursor-not-allowed">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
