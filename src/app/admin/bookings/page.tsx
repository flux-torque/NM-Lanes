import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export const dynamic = "force-dynamic";

const STATUS_COLORS: Record<string, string> = {
  pending:           "bg-amber-100 text-amber-700",
  payment_confirmed: "bg-blue-100 text-blue-700",
  confirmed:         "bg-emerald-100 text-emerald-700",
  completed:         "bg-gray-100 text-gray-600",
  cancelled:         "bg-red-100 text-red-500",
  rejected:          "bg-red-200 text-red-700",
};

const ALL_STATUSES = ["pending", "payment_confirmed", "confirmed", "completed", "cancelled", "rejected"];

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

interface PageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function AdminBookingsPage({ searchParams }: PageProps) {
  const { status: filterStatus } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("bookings")
    .select(`
      id, user_id, status, member_count, room_type, total_price, booked_at,
      trips(title, slug),
      trip_dates(departure_date, label)
    `)
    .order("booked_at", { ascending: false });

  if (filterStatus && ALL_STATUSES.includes(filterStatus)) {
    query = query.eq("status", filterStatus);
  }

  const { data: bookings } = await query;

  // Fetch profiles separately — no direct FK from bookings.user_id → profiles.id
  const userIds = [...new Set((bookings ?? []).map((b) => b.user_id as string))];
  const { data: profiles } = userIds.length
    ? await supabase.from("profiles").select("id, first_name, last_name").in("id", userIds)
    : { data: [] };
  const profileMap = Object.fromEntries((profiles ?? []).map((p) => [p.id, p]));

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a1a2e]">Bookings</h1>
        <p className="text-gray-500 text-sm mt-1">{bookings?.length ?? 0} booking{(bookings?.length ?? 0) !== 1 ? "s" : ""}</p>
      </div>

      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link
          href="/admin/bookings"
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${!filterStatus ? "bg-[#1a1a2e] text-white" : "bg-white text-gray-500 border border-gray-200 hover:border-gray-300"}`}
        >
          All
        </Link>
        {ALL_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/bookings?status=${s}`}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${filterStatus === s ? "bg-[#1a1a2e] text-white" : "bg-white text-gray-500 border border-gray-200 hover:border-gray-300"}`}
          >
            {s.replace("_", " ")}
          </Link>
        ))}
      </div>

      {!bookings || bookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-20">
          <p className="text-gray-400 text-sm">No bookings found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Trip</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Guest</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Date</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(bookings as Record<string, unknown>[]).map((b) => {
                const trip = b.trips as { title: string; slug: string } | null;
                const date = b.trip_dates as { departure_date: string | null; label: string | null } | null;
                const profile = profileMap[b.user_id as string] as { first_name: string | null; last_name: string | null } | undefined;
                const userName = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || "—";
                const status = b.status as string;
                const bookedAt = new Date(b.booked_at as string).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" });

                return (
                  <tr key={b.id as string} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#1a1a2e] truncate max-w-[160px]">
                        {trip?.title ?? "—"}
                      </p>
                      <p className="text-xs text-gray-400">{bookedAt}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <p className="text-[#1a1a2e]">{userName}</p>
                      <p className="text-xs text-gray-400">{(b.member_count as number)} {(b.member_count as number) === 1 ? "person" : "people"}</p>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <p className="text-[#1a1a2e] text-xs">
                        {date?.departure_date
                          ? new Date(date.departure_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" })
                          : date?.label ?? "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#1a1a2e]">
                        {b.total_price ? formatINR(b.total_price as number) : "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-1 rounded-full capitalize ${STATUS_COLORS[status] ?? "bg-gray-100 text-gray-500"}`}>
                        {status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/bookings/${b.id}`}
                        className="text-xs font-semibold text-[#0d7377] hover:underline"
                      >
                        Manage →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
