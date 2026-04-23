"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function useWishlist(initialIds?: string[]) {
  const router = useRouter();
  const pathname = usePathname();
  const [wishlistedIds, setWishlistedIds] = useState<Set<string>>(
    () => new Set(initialIds ?? [])
  );

  useEffect(() => {
    const supabase = createClient();

    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("wishlist")
        .select("trip_id")
        .eq("user_id", user.id);

      setWishlistedIds(new Set((data ?? []).map((w: { trip_id: string }) => w.trip_id)));
    }

    load();
  }, []);

  const toggle = useCallback(
    async (tripId: string) => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push(`/login?next=${encodeURIComponent(pathname ?? "/")}`);
        return;
      }

      // Optimistic update
      setWishlistedIds((prev) => {
        const next = new Set(prev);
        if (next.has(tripId)) next.delete(tripId);
        else next.add(tripId);
        return next;
      });

      // DB sync
      const { data: existing } = await supabase
        .from("wishlist")
        .select("id")
        .eq("user_id", user.id)
        .eq("trip_id", tripId)
        .maybeSingle();

      if (existing) {
        await supabase.from("wishlist").delete().eq("id", existing.id);
      } else {
        await supabase.from("wishlist").insert({ user_id: user.id, trip_id: tripId });
      }
    },
    [router, pathname]
  );

  const isWishlisted = useCallback(
    (tripId: string) => wishlistedIds.has(tripId),
    [wishlistedIds]
  );

  return { wishlistedIds, toggle, isWishlisted };
}
