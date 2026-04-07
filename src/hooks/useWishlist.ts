"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "nomad_lanes_wishlist";

function readFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function writeToStorage(slugs: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  } catch {
    // localStorage may be unavailable in private browsing
  }
}

export function useWishlist() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  // Hydrate from localStorage after mount (avoids SSR mismatch — two-phase init is intentional)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSavedSlugs(readFromStorage());
  }, []);

  const toggle = useCallback((slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      writeToStorage(next);
      return next;
    });
  }, []);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  return { savedSlugs, toggle, isSaved };
}
