"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { DbTrip } from "@/types/database";

const STATUS_COLORS: Record<string, string> = {
  Available:    "bg-emerald-100 text-emerald-700",
  "Almost Full": "bg-amber-100 text-amber-700",
  "Sold Out":   "bg-red-100 text-red-600",
};

interface AdminTripRowProps {
  trip: DbTrip;
}

export function AdminTripRow({ trip }: AdminTripRowProps) {
  const [isActive, setIsActive] = useState(trip.is_active ?? false);
  const [loading, setLoading] = useState(false);

  async function handleToggleActive() {
    setLoading(true);
    const supabase = createClient();
    const newVal = !isActive;
    const { error } = await supabase
      .from("trips")
      .update({ is_active: newVal })
      .eq("id", trip.id);
    if (!error) setIsActive(newVal);
    setLoading(false);
  }

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      {/* Trip info */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
            {trip.cover_image ? (
              <Image
                src={trip.cover_image}
                alt={trip.title}
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-200" />
            )}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[#1a1a2e] truncate max-w-[180px]">{trip.title}</p>
            <p className="text-xs text-gray-400 truncate">{trip.destination}, {trip.country}</p>
          </div>
        </div>
      </td>

      {/* Type */}
      <td className="px-4 py-3 hidden md:table-cell">
        <span className="text-xs font-medium text-gray-600 capitalize">
          {trip.trip_type}
        </span>
        {trip.featured && (
          <span className="ml-1.5 text-[10px] font-semibold bg-[#0d7377]/10 text-[#0d7377] px-1.5 py-0.5 rounded-full">
            Featured
          </span>
        )}
      </td>

      {/* Status */}
      <td className="px-4 py-3 hidden lg:table-cell">
        <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${STATUS_COLORS[trip.status ?? ""] ?? "bg-gray-100 text-gray-500"}`}>
          {trip.status ?? "—"}
        </span>
      </td>

      {/* Active toggle */}
      <td className="px-4 py-3">
        <button
          type="button"
          onClick={handleToggleActive}
          disabled={loading}
          aria-label={isActive ? "Deactivate trip" : "Activate trip"}
          className={`relative w-10 h-5 rounded-full transition-colors duration-200 disabled:opacity-60 ${
            isActive ? "bg-[#0d7377]" : "bg-gray-200"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${
              isActive ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/trips/${trip.id}/edit`}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#0d7377] border border-[#0d7377]/30 hover:bg-[#0d7377] hover:text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            <Pencil className="w-3 h-3" />
            Edit
          </Link>
          <Link
            href={`/trips/${trip.slug}`}
            target="_blank"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 px-2 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
          >
            View
          </Link>
        </div>
      </td>
    </tr>
  );
}
