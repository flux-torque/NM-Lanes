"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Tag, Plus, Trash2, ToggleLeft, ToggleRight, Loader2 } from "lucide-react";
import type { CouponCode } from "@/types/database";

interface Props {
  tripId: string;
}

interface AddForm {
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: string;
  max_uses: string;
  expires_at: string;
}

const EMPTY_FORM: AddForm = {
  code: "",
  discount_type: "percentage",
  discount_value: "",
  max_uses: "",
  expires_at: "",
};

function formatValue(coupon: CouponCode) {
  return coupon.discount_type === "percentage"
    ? `${coupon.discount_value}% off`
    : `₹${coupon.discount_value.toLocaleString("en-IN")} off`;
}

export function CouponCodeManager({ tripId }: Props) {
  const supabase = createClient();
  const [coupons, setCoupons] = useState<CouponCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<AddForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  function refresh() { setRefreshKey((k) => k + 1); }

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const { data } = await supabase
        .from("coupon_codes")
        .select("*")
        .eq("trip_id", tripId)
        .order("created_at", { ascending: false });
      if (!cancelled) {
        setCoupons((data as CouponCode[]) ?? []);
        setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tripId, refreshKey]);

  async function handleAdd() {
    setFormError(null);
    const code = form.code.trim().toUpperCase();
    if (!code) { setFormError("Coupon code is required."); return; }
    const value = parseFloat(form.discount_value);
    if (isNaN(value) || value <= 0) { setFormError("Enter a valid discount value."); return; }
    if (form.discount_type === "percentage" && value > 100) { setFormError("Percentage cannot exceed 100."); return; }

    setSaving(true);
    const { error } = await supabase.from("coupon_codes").insert({
      trip_id: tripId,
      code,
      discount_type: form.discount_type,
      discount_value: value,
      max_uses: form.max_uses ? parseInt(form.max_uses, 10) : null,
      expires_at: form.expires_at || null,
    });
    setSaving(false);

    if (error) {
      if (error.code === "23505") setFormError("That code already exists for this trip.");
      else setFormError("Failed to add coupon. Try again.");
      return;
    }
    setForm(EMPTY_FORM);
    setShowForm(false);
    refresh();
  }

  async function handleToggle(coupon: CouponCode) {
    setTogglingId(coupon.id);
    await supabase.from("coupon_codes").update({ is_active: !coupon.is_active }).eq("id", coupon.id);
    setTogglingId(null);
    refresh();
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    await supabase.from("coupon_codes").delete().eq("id", id);
    setDeletingId(null);
    refresh();
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-[#0d7377]" />
          <h2 className="text-base font-semibold text-[#1a1a2e]">Coupon Codes</h2>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{coupons.length}</span>
        </div>
        <button
          type="button"
          onClick={() => { setShowForm((v) => !v); setFormError(null); }}
          className="flex items-center gap-1.5 text-sm font-semibold text-[#0d7377] hover:bg-[#0d7377]/8 px-3 py-1.5 rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Coupon
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="bg-[#f4f5f7] rounded-xl p-4 mb-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Code</label>
              <input
                type="text"
                placeholder="e.g. EARLYBIRD20"
                value={form.code}
                onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] bg-white font-mono tracking-widest"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Type</label>
              <select
                value={form.discount_type}
                onChange={(e) => setForm((f) => ({ ...f, discount_type: e.target.value as "percentage" | "fixed" }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] bg-white"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (₹)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                {form.discount_type === "percentage" ? "Discount %" : "Amount (₹)"}
              </label>
              <input
                type="number"
                placeholder={form.discount_type === "percentage" ? "e.g. 20" : "e.g. 2000"}
                value={form.discount_value}
                min={0}
                max={form.discount_type === "percentage" ? 100 : undefined}
                onChange={(e) => setForm((f) => ({ ...f, discount_value: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Max Uses <span className="text-gray-400">(optional)</span></label>
              <input
                type="number"
                placeholder="Unlimited"
                value={form.max_uses}
                min={1}
                onChange={(e) => setForm((f) => ({ ...f, max_uses: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Expires <span className="text-gray-400">(optional)</span></label>
              <input
                type="date"
                value={form.expires_at}
                onChange={(e) => setForm((f) => ({ ...f, expires_at: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#1a1a2e] outline-none focus:border-[#0d7377] bg-white"
              />
            </div>
          </div>

          {formError && <p className="text-xs text-red-500">{formError}</p>}

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={handleAdd}
              disabled={saving}
              className="flex items-center gap-2 bg-[#0d7377] hover:bg-[#0b6165] disabled:opacity-60 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-colors"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Coupon"}
            </button>
            <button
              type="button"
              onClick={() => { setShowForm(false); setForm(EMPTY_FORM); setFormError(null); }}
              className="text-sm font-semibold text-gray-500 hover:text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Coupon list */}
      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="w-5 h-5 animate-spin text-gray-300" />
        </div>
      ) : coupons.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-6">No coupon codes yet.</p>
      ) : (
        <div className="divide-y divide-gray-50">
          {coupons.map((coupon) => {
            const expired = coupon.expires_at ? new Date(coupon.expires_at) < new Date() : false;
            const exhausted = coupon.max_uses !== null && coupon.uses_count >= coupon.max_uses;

            return (
              <div key={coupon.id} className="flex items-center gap-4 py-3">
                {/* Code */}
                <span className="font-mono font-bold text-sm text-[#1a1a2e] tracking-widest bg-gray-100 px-2.5 py-1 rounded-lg min-w-0 shrink-0">
                  {coupon.code}
                </span>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#0d7377]">{formatValue(coupon)}</p>
                  <p className="text-xs text-gray-400">
                    {coupon.uses_count} use{coupon.uses_count !== 1 ? "s" : ""}
                    {coupon.max_uses !== null && ` / ${coupon.max_uses}`}
                    {coupon.expires_at && ` · expires ${new Date(coupon.expires_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" })}`}
                  </p>
                </div>

                {/* Status pills */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {expired && <span className="text-[10px] font-semibold bg-red-100 text-red-500 px-2 py-0.5 rounded-full">Expired</span>}
                  {exhausted && !expired && <span className="text-[10px] font-semibold bg-orange-100 text-orange-500 px-2 py-0.5 rounded-full">Exhausted</span>}
                  {!expired && !exhausted && (
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${coupon.is_active ? "bg-emerald-100 text-emerald-600" : "bg-gray-100 text-gray-400"}`}>
                      {coupon.is_active ? "Active" : "Inactive"}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <button
                  type="button"
                  onClick={() => handleToggle(coupon)}
                  disabled={togglingId === coupon.id}
                  aria-label={coupon.is_active ? "Deactivate" : "Activate"}
                  className="text-gray-400 hover:text-[#0d7377] transition-colors disabled:opacity-40"
                >
                  {togglingId === coupon.id
                    ? <Loader2 className="w-5 h-5 animate-spin" />
                    : coupon.is_active
                      ? <ToggleRight className="w-5 h-5 text-[#0d7377]" />
                      : <ToggleLeft className="w-5 h-5" />
                  }
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(coupon.id)}
                  disabled={deletingId === coupon.id}
                  aria-label="Delete coupon"
                  className="text-gray-300 hover:text-red-400 transition-colors disabled:opacity-40"
                >
                  {deletingId === coupon.id
                    ? <Loader2 className="w-4 h-4 animate-spin" />
                    : <Trash2 className="w-4 h-4" />
                  }
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
