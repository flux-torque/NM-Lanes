"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Map, CalendarCheck } from "lucide-react";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/trips",     label: "Trips",     icon: Map },
  { href: "/admin/bookings",  label: "Bookings",  icon: CalendarCheck },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 px-3 py-4 space-y-0.5">
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
              active
                ? "bg-white/12 text-white"
                : "text-white/55 hover:text-white hover:bg-white/8"
            }`}
          >
            <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#0d7377]" : ""}`} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
