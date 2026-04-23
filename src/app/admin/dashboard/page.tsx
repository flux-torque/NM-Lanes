import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Map, CalendarCheck, Users, Clock } from "lucide-react";

async function getDashboardStats() {
  const supabase = await createClient();

  const [
    { count: totalTrips },
    { count: activeTrips },
    { count: totalBookings },
    { count: pendingBookings },
    { data: recentBookings },
  ] = await Promise.all([
    supabase.from("trips").select("*", { count: "exact", head: true }),
    supabase.from("trips").select("*", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("bookings").select("*", { count: "exact", head: true }),
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase
      .from("bookings")
      .select("id, status, member_count, total_price, booked_at, trips(title), profiles(first_name, last_name)")
      .order("booked_at", { ascending: false })
      .limit(8),
  ]);

  return {
    totalTrips: totalTrips ?? 0,
    activeTrips: activeTrips ?? 0,
    totalBookings: totalBookings ?? 0,
    pendingBookings: pendingBookings ?? 0,
    recentBookings: recentBookings ?? [],
  };
}

const STATUS_COLORS: Record<string, string> = {
  pending:           "bg-amber-100 text-amber-700",
  payment_confirmed: "bg-blue-100 text-blue-700",
  confirmed:         "bg-emerald-100 text-emerald-700",
  completed:         "bg-gray-100 text-gray-600",
  cancelled:         "bg-red-100 text-red-600",
  rejected:          "bg-red-200 text-red-700",
};

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const statCards = [
    { label: "Total Trips",     value: stats.totalTrips,     icon: Map,          color: "bg-[#0d7377]/10 text-[#0d7377]" },
    { label: "Active Trips",    value: stats.activeTrips,    icon: Map,          color: "bg-emerald-100 text-emerald-600" },
    { label: "Total Bookings",  value: stats.totalBookings,  icon: CalendarCheck, color: "bg-blue-100 text-blue-600" },
    { label: "Pending Bookings", value: stats.pendingBookings, icon: Clock,      color: "bg-amber-100 text-amber-600" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a1a2e]">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of your Nomad Lanes operations</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-3xl font-bold text-[#1a1a2e]">{value}</p>
            <p className="text-xs text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="flex gap-3 mb-8">
        <Link
          href="/admin/trips/new"
          className="px-4 py-2 bg-[#0d7377] hover:bg-[#0a5f62] text-white text-sm font-semibold rounded-xl transition-colors"
        >
          + Add New Trip
        </Link>
        <Link
          href="/admin/bookings"
          className="px-4 py-2 bg-white hover:bg-gray-50 text-[#1a1a2e] text-sm font-semibold rounded-xl border border-gray-200 transition-colors"
        >
          View All Bookings
        </Link>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1a1a2e]">Recent Bookings</h2>
          <Link href="/admin/bookings" className="text-xs text-[#0d7377] hover:underline font-medium">
            View all →
          </Link>
        </div>

        {stats.recentBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Users className="w-8 h-8 text-gray-300 mb-3" />
            <p className="text-gray-400 text-sm">No bookings yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {stats.recentBookings.map((b: Record<string, unknown>) => {
              const trip = b.trips as { title: string } | null;
              const profile = b.profiles as { first_name: string | null; last_name: string | null } | null;
              const userName = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || "—";
              const status = b.status as string;
              return (
                <Link
                  key={b.id as string}
                  href={`/admin/bookings/${b.id}`}
                  className="flex items-center gap-4 px-6 py-3.5 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1a1a2e] truncate">
                      {trip?.title ?? "Unknown Trip"}
                    </p>
                    <p className="text-xs text-gray-400 truncate">{userName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-[#1a1a2e]">
                      {b.total_price ? formatINR(b.total_price as number) : "—"}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {(b.member_count as number)} {(b.member_count as number) === 1 ? "person" : "people"}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-semibold px-2 py-1 rounded-full ${STATUS_COLORS[status] ?? "bg-gray-100 text-gray-500"}`}
                  >
                    {status.replace("_", " ")}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
