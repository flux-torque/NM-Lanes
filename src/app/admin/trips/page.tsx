import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminTripRow } from "@/components/admin/AdminTripRow";
import type { DbTrip } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminTripsPage() {
  const supabase = await createClient();
  const { data: trips } = await supabase
    .from("trips")
    .select("id, slug, title, destination, country, trip_type, category, status, is_active, cover_image, featured, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a2e]">Trips</h1>
          <p className="text-gray-500 text-sm mt-1">{trips?.length ?? 0} total trips</p>
        </div>
        <Link
          href="/admin/trips/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#0d7377] hover:bg-[#0a5f62] text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New Trip
        </Link>
      </div>

      {!trips || trips.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-20">
          <p className="text-gray-400 text-sm mb-4">No trips yet</p>
          <Link
            href="/admin/trips/new"
            className="px-4 py-2 bg-[#0d7377] text-white text-sm font-semibold rounded-xl hover:bg-[#0a5f62] transition-colors"
          >
            Create Your First Trip
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Trip</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Status</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Active</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(trips as DbTrip[]).map((trip) => (
                <AdminTripRow key={trip.id} trip={trip} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
