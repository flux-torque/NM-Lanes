"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { BookingStatus } from "@/types/database";

const NEXT_STATUSES: Record<BookingStatus, BookingStatus[]> = {
  pending:           ["payment_confirmed", "rejected", "cancelled"],
  payment_confirmed: ["confirmed", "cancelled"],
  confirmed:         ["completed", "cancelled"],
  completed:         [],
  cancelled:         [],
  rejected:          [],
};

const STATUS_LABELS: Record<BookingStatus, string> = {
  pending:           "Pending Confirmation",
  payment_confirmed: "Payment Confirmed",
  confirmed:         "Confirmed",
  completed:         "Completed",
  cancelled:         "Cancelled",
  rejected:          "Rejected",
};

const STATUS_COLORS: Record<BookingStatus, string> = {
  pending:           "bg-amber-100 text-amber-700",
  payment_confirmed: "bg-blue-100 text-blue-700",
  confirmed:         "bg-emerald-100 text-emerald-700",
  completed:         "bg-gray-100 text-gray-600",
  cancelled:         "bg-red-100 text-red-500",
  rejected:          "bg-red-200 text-red-700",
};

const ACTION_LABELS: Record<BookingStatus, string> = {
  payment_confirmed: "Mark Payment Confirmed",
  confirmed:         "Confirm Booking",
  completed:         "Mark Completed",
  cancelled:         "Cancel Booking",
  rejected:          "Reject",
  pending:           "Revert to Pending",
};

const ACTION_COLORS: Record<BookingStatus, string> = {
  payment_confirmed: "bg-blue-600 hover:bg-blue-700 text-white",
  confirmed:         "bg-emerald-600 hover:bg-emerald-700 text-white",
  completed:         "bg-gray-600 hover:bg-gray-700 text-white",
  cancelled:         "bg-red-500 hover:bg-red-600 text-white",
  rejected:          "bg-red-700 hover:bg-red-800 text-white",
  pending:           "bg-gray-600 hover:bg-gray-700 text-white",
};

interface BookingStatusChangerProps {
  bookingId: string;
  currentStatus: BookingStatus;
  currentAdminNotes: string | null;
}

export function BookingStatusChanger({
  bookingId,
  currentStatus,
  currentAdminNotes,
}: BookingStatusChangerProps) {
  const router = useRouter();
  const [adminNotes, setAdminNotes] = useState(currentAdminNotes ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const nextStatuses = NEXT_STATUSES[currentStatus];

  async function changeStatus(newStatus: BookingStatus) {
    setSaving(true);
    setError(null);
    setSuccess(null);

    const supabase = createClient();
    const update: Record<string, string> = { status: newStatus };
    if (adminNotes) update.admin_notes = adminNotes;

    const { error: updateError } = await supabase
      .from("bookings")
      .update(update)
      .eq("id", bookingId);

    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSuccess(`Status updated to "${STATUS_LABELS[newStatus]}"`);
    setTimeout(() => {
      router.refresh();
    }, 800);
  }

  return (
    <div className="space-y-4">
      {/* Current status */}
      <div className="flex items-center gap-3">
        <p className="text-sm text-gray-500">Current Status:</p>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_COLORS[currentStatus]}`}>
          {STATUS_LABELS[currentStatus]}
        </span>
      </div>

      {/* Admin notes */}
      <div>
        <label className="block text-sm font-medium text-[#374151] mb-1.5">
          Admin Notes (optional)
        </label>
        <textarea
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          rows={3}
          placeholder="Internal notes about this status change…"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0d7377] transition-colors resize-none"
        />
      </div>

      {/* Action buttons */}
      {nextStatuses.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {nextStatuses.map((status) => (
            <button
              key={status}
              type="button"
              disabled={saving}
              onClick={() => changeStatus(status)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60 ${ACTION_COLORS[status]}`}
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {ACTION_LABELS[status]}
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-400 italic">This booking is in a terminal state — no further actions available.</p>
      )}

      {error && <p className="text-red-500 text-sm">{error}</p>}
      {success && <p className="text-emerald-600 text-sm font-medium">{success}</p>}
    </div>
  );
}
