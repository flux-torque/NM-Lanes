"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { User, LogOut, MapPin, Heart } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";

export function NavbarUserButton() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();

    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) { setLoading(false); return; }

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      setProfile(data);
      setLoading(false);
    }

    loadProfile();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      setProfile(null);
      setLoading(true);
      loadProfile();
    });

    return () => subscription.unsubscribe();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setProfile(null);
    setMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return <div className="w-9 h-9 rounded-full bg-gray-200 animate-pulse" />;
  }

  if (!profile) {
    return (
      <Link
        href="/login"
        className="px-5 py-2.5 bg-[#0d7377] hover:bg-[#0a5f62] text-white text-sm font-semibold rounded-full transition-colors"
      >
        Login
      </Link>
    );
  }

  const initials = [profile.first_name, profile.last_name]
    .filter(Boolean)
    .map((n) => n![0].toUpperCase())
    .join("");

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setMenuOpen((o) => !o)}
        className="flex items-center gap-2.5 rounded-full hover:bg-black/5 pl-1 pr-3 py-1 transition-colors"
      >
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full overflow-hidden bg-[#0d7377] flex items-center justify-center shrink-0">
          {profile.avatar_url ? (
            <Image
              src={profile.avatar_url}
              alt={profile.first_name ?? "User"}
              width={32}
              height={32}
              className="w-full h-full object-cover"
              unoptimized={profile.avatar_url.includes("dicebear")}
            />
          ) : (
            <span className="text-white text-xs font-bold">
              {initials || <User className="w-4 h-4" />}
            </span>
          )}
        </div>
        <span className="text-sm font-medium text-[#1a1a2e] hidden sm:block">
          {profile.first_name}
        </span>
      </button>

      {/* Dropdown */}
      {menuOpen && (
        <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 py-1.5 z-50">
          <div className="px-4 py-2.5 border-b border-gray-100 mb-1">
            <p className="text-sm font-semibold text-[#1a1a2e]">
              {profile.first_name} {profile.last_name}
            </p>
            {profile.city && (
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3" />
                {profile.city}
              </p>
            )}
          </div>

          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#374151] hover:bg-[#f9f5f0] transition-colors"
          >
            <User className="w-4 h-4 text-gray-400" />
            My Profile
          </Link>

          <Link
            href="/my-trips"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#374151] hover:bg-[#f9f5f0] transition-colors"
          >
            <Heart className="w-4 h-4 text-gray-400" />
            My Trips
          </Link>

          <div className="border-t border-gray-100 mt-1 pt-1">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
