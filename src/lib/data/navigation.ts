import { NavItem } from "@/types/navigation";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Trips", href: "/trips" },
  { label: "About", href: "/about", disabled: true },
  { label: "Contact", href: "/contact", disabled: true },
];
