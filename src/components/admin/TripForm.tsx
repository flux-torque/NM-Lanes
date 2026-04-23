"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { ImageUpload } from "./ImageUpload";
import { createClient } from "@/lib/supabase/client";
import type { DbTrip, TripDate, TripItineraryItem } from "@/types/database";

/* ── Types ── */
interface DateSlot {
  id?: string;
  departure_date: string;
  return_date: string;
  label: string;
  slots_total: number;
  slots_left: number;
}

interface ItineraryDay {
  id?: string;
  day: number;
  title: string;
  description: string;
  highlights: string[];
}

interface TripFormData {
  title: string;
  slug: string;
  destination: string;
  country: string;
  continent: string;
  trip_type: "trip" | "trek";
  category: string;
  difficulty: string;
  status: string;
  featured: boolean;
  is_active: boolean;
  price_inr: string;
  price_usd: string;
  group_size_min: string;
  group_size_max: string;
  departure_location: string;
  arrival_location: string;
  map_lat: string;
  map_lng: string;
  cover_image: string;
  hero_image: string;
  short_description: string;
  description: string;
  highlights: string[];
  included: string[];
  excluded: string[];
}

interface TripFormProps {
  trip?: DbTrip;
  tripDates?: TripDate[];
  itinerary?: TripItineraryItem[];
}

const CATEGORIES = ["Adventure", "Cultural", "Beach", "Mountain", "City", "Wildlife", "Trek"];
const DIFFICULTIES = ["Easy", "Moderate", "Challenging"];
const STATUSES = ["Available", "Almost Full", "Sold Out"];
const CONTINENTS = ["Asia", "Europe", "Africa", "Americas", "Oceania", "Antarctica"];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function emptyDay(dayNum: number): ItineraryDay {
  return { day: dayNum, title: "", description: "", highlights: [] };
}

export function TripForm({ trip, tripDates = [], itinerary = [] }: TripFormProps) {
  const router = useRouter();
  const isEdit = !!trip;

  const [form, setForm] = useState<TripFormData>({
    title: trip?.title ?? "",
    slug: trip?.slug ?? "",
    destination: trip?.destination ?? "",
    country: trip?.country ?? "",
    continent: trip?.continent ?? "",
    trip_type: (trip?.trip_type as "trip" | "trek") ?? "trip",
    category: trip?.category ?? "Adventure",
    difficulty: trip?.difficulty ?? "Moderate",
    status: trip?.status ?? "Available",
    featured: trip?.featured ?? false,
    is_active: trip?.is_active ?? true,
    price_inr: trip?.price_inr?.toString() ?? "",
    price_usd: trip?.price_usd?.toString() ?? "",
    group_size_min: trip?.group_size_min?.toString() ?? "1",
    group_size_max: trip?.group_size_max?.toString() ?? "12",
    departure_location: trip?.departure_location ?? "",
    arrival_location: trip?.arrival_location ?? "",
    map_lat: trip?.map_lat?.toString() ?? "",
    map_lng: trip?.map_lng?.toString() ?? "",
    cover_image: trip?.cover_image ?? "",
    hero_image: trip?.hero_image ?? "",
    short_description: trip?.short_description ?? "",
    description: trip?.description ?? "",
    highlights: trip?.highlights ?? [],
    included: trip?.included ?? [],
    excluded: trip?.excluded ?? [],
  });

  const [dates, setDates] = useState<DateSlot[]>(
    tripDates.map((d) => ({
      id: d.id,
      departure_date: d.departure_date ?? "",
      return_date: d.return_date ?? "",
      label: d.label ?? "",
      slots_total: d.slots_total ?? 0,
      slots_left: d.slots_left ?? 0,
    }))
  );

  const [days, setDays] = useState<ItineraryDay[]>(
    itinerary.length > 0
      ? itinerary
          .sort((a, b) => (a.day ?? 0) - (b.day ?? 0))
          .map((item) => ({
            id: item.id,
            day: item.day ?? 0,
            title: item.title ?? "",
            description: item.description ?? "",
            highlights: item.highlights ?? [],
          }))
      : []
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ── Chip list helpers ── */
  function addChip(field: "highlights" | "included" | "excluded", value: string) {
    if (!value.trim()) return;
    setForm((f) => ({ ...f, [field]: [...f[field], value.trim()] }));
  }

  function removeChip(field: "highlights" | "included" | "excluded", idx: number) {
    setForm((f) => ({ ...f, [field]: f[field].filter((_, i) => i !== idx) }));
  }

  /* ── Date slot helpers ── */
  function addDate() {
    setDates((d) => [
      ...d,
      { departure_date: "", return_date: "", label: "", slots_total: 12, slots_left: 12 },
    ]);
  }
  function removeDate(idx: number) {
    setDates((d) => d.filter((_, i) => i !== idx));
  }
  function updateDate(idx: number, key: keyof DateSlot, value: string | number) {
    setDates((d) => d.map((slot, i) => (i === idx ? { ...slot, [key]: value } : slot)));
  }

  /* ── Itinerary helpers ── */
  function addDay() {
    const nextDay = days.length > 0 ? Math.max(...days.map((d) => d.day)) + 1 : 1;
    setDays((d) => [...d, emptyDay(nextDay)]);
  }
  function removeDay(idx: number) {
    setDays((d) => d.filter((_, i) => i !== idx));
  }
  function updateDay(idx: number, key: keyof ItineraryDay, value: string | number | string[]) {
    setDays((d) => d.map((day, i) => (i === idx ? { ...day, [key]: value } : day)));
  }

  /* ── Save ── */
  async function handleSave() {
    if (!form.title.trim() || !form.slug.trim()) {
      setError("Title and slug are required.");
      return;
    }
    setError(null);
    setSaving(true);
    const supabase = createClient();

    const tripPayload = {
      slug: form.slug,
      title: form.title,
      destination: form.destination || null,
      country: form.country || null,
      continent: form.continent || null,
      trip_type: form.trip_type,
      category: form.category,
      difficulty: form.difficulty,
      status: form.status,
      featured: form.featured,
      is_active: form.is_active,
      price_inr: form.price_inr ? parseFloat(form.price_inr) : null,
      price_usd: form.price_usd ? parseFloat(form.price_usd) : null,
      group_size_min: form.group_size_min ? parseInt(form.group_size_min) : null,
      group_size_max: form.group_size_max ? parseInt(form.group_size_max) : null,
      departure_location: form.departure_location || null,
      arrival_location: form.arrival_location || null,
      map_lat: form.map_lat ? parseFloat(form.map_lat) : null,
      map_lng: form.map_lng ? parseFloat(form.map_lng) : null,
      cover_image: form.cover_image || null,
      hero_image: form.hero_image || null,
      short_description: form.short_description || null,
      description: form.description || null,
      highlights: form.highlights,
      included: form.included,
      excluded: form.excluded,
    };

    let tripId = trip?.id;

    if (isEdit && tripId) {
      const { error: updateError } = await supabase
        .from("trips")
        .update(tripPayload)
        .eq("id", tripId);
      if (updateError) { setError(updateError.message); setSaving(false); return; }
    } else {
      const { data: newTrip, error: insertError } = await supabase
        .from("trips")
        .insert(tripPayload)
        .select("id")
        .single();
      if (insertError || !newTrip) { setError(insertError?.message ?? "Failed to create trip"); setSaving(false); return; }
      tripId = newTrip.id;
    }

    // Upsert date slots
    if (dates.length > 0) {
      const dateRows = dates
        .filter((d) => d.departure_date)
        .map((d) => ({
          ...(d.id ? { id: d.id } : {}),
          trip_id: tripId!,
          departure_date: d.departure_date || null,
          return_date: d.return_date || null,
          label: d.label || null,
          slots_total: d.slots_total,
          slots_left: d.slots_left,
        }));
      if (dateRows.length > 0) {
        await supabase.from("trip_dates").upsert(dateRows);
      }
    }

    // Upsert itinerary
    if (days.length > 0) {
      const dayRows = days
        .filter((d) => d.title)
        .map((d) => ({
          ...(d.id ? { id: d.id } : {}),
          trip_id: tripId!,
          day: d.day,
          title: d.title,
          description: d.description || null,
          highlights: d.highlights.length > 0 ? d.highlights : null,
        }));
      if (dayRows.length > 0) {
        await supabase.from("trip_itinerary").upsert(dayRows);
      }
    }

    setSaving(false);
    router.push("/admin/trips");
    router.refresh();
  }

  /* ── ChipInput helper component ── */
  function ChipInput({ field, placeholder }: { field: "highlights" | "included" | "excluded"; placeholder: string }) {
    const [val, setVal] = useState("");
    return (
      <div>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addChip(field, val); setVal(""); } }}
            placeholder={placeholder}
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#0d7377] transition-colors"
          />
          <button type="button" onClick={() => { addChip(field, val); setVal(""); }}
            className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium transition-colors">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {form[field].map((item, idx) => (
            <span key={idx} className="flex items-center gap-1 bg-[#0d7377]/10 text-[#0d7377] text-xs font-medium px-2.5 py-1 rounded-full">
              {item}
              <button type="button" onClick={() => removeChip(field, idx)} className="text-[#0d7377]/60 hover:text-[#0d7377]">×</button>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* ── Basic Info ── */}
      <Section title="Basic Info">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Label>Title *</Label>
            <Input value={form.title} onChange={(v) => {
              setForm((f) => ({ ...f, title: v, slug: isEdit ? f.slug : slugify(v) }));
            }} placeholder="e.g. Sacred Valley of Peru" />
          </div>
          <div className="col-span-2">
            <Label>Slug (URL) *</Label>
            <Input value={form.slug} onChange={(v) => setForm((f) => ({ ...f, slug: slugify(v) }))} placeholder="sacred-valley-peru" />
          </div>
          <div>
            <Label>Destination</Label>
            <Input value={form.destination} onChange={(v) => setForm((f) => ({ ...f, destination: v }))} placeholder="Cusco" />
          </div>
          <div>
            <Label>Country</Label>
            <Input value={form.country} onChange={(v) => setForm((f) => ({ ...f, country: v }))} placeholder="Peru" />
          </div>
          <div>
            <Label>Continent</Label>
            <Select value={form.continent} onChange={(v) => setForm((f) => ({ ...f, continent: v }))} options={["", ...CONTINENTS]} />
          </div>
          <div>
            <Label>Category</Label>
            <Select value={form.category} onChange={(v) => setForm((f) => ({ ...f, category: v }))} options={CATEGORIES} />
          </div>
          <div>
            <Label>Trip Type</Label>
            <div className="flex gap-2">
              {(["trip", "trek"] as const).map((t) => (
                <button key={t} type="button" onClick={() => setForm((f) => ({ ...f, trip_type: t }))}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors capitalize ${form.trip_type === t ? "border-[#0d7377] bg-[#0d7377] text-white" : "border-gray-200 text-gray-600 hover:border-[#0d7377]"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label>Difficulty</Label>
            <Select value={form.difficulty} onChange={(v) => setForm((f) => ({ ...f, difficulty: v }))} options={DIFFICULTIES} />
          </div>
          <div>
            <Label>Status</Label>
            <Select value={form.status} onChange={(v) => setForm((f) => ({ ...f, status: v }))} options={STATUSES} />
          </div>
          <div className="flex items-center gap-6">
            <Toggle label="Featured" value={form.featured} onChange={(v) => setForm((f) => ({ ...f, featured: v }))} />
            <Toggle label="Active (visible)" value={form.is_active} onChange={(v) => setForm((f) => ({ ...f, is_active: v }))} />
          </div>
        </div>
      </Section>

      {/* ── Pricing & Group ── */}
      <Section title="Pricing & Group Size">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Price (INR)</Label>
            <Input type="number" value={form.price_inr} onChange={(v) => setForm((f) => ({ ...f, price_inr: v }))} placeholder="45000" />
          </div>
          <div>
            <Label>Price (USD)</Label>
            <Input type="number" value={form.price_usd} onChange={(v) => setForm((f) => ({ ...f, price_usd: v }))} placeholder="550" />
          </div>
          <div>
            <Label>Min Group Size</Label>
            <Input type="number" value={form.group_size_min} onChange={(v) => setForm((f) => ({ ...f, group_size_min: v }))} placeholder="1" />
          </div>
          <div>
            <Label>Max Group Size</Label>
            <Input type="number" value={form.group_size_max} onChange={(v) => setForm((f) => ({ ...f, group_size_max: v }))} placeholder="12" />
          </div>
        </div>
      </Section>

      {/* ── Location & Map ── */}
      <Section title="Location & Map">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Departure Location</Label>
            <Input value={form.departure_location} onChange={(v) => setForm((f) => ({ ...f, departure_location: v }))} placeholder="New Delhi, India" />
          </div>
          <div>
            <Label>Arrival Location</Label>
            <Input value={form.arrival_location} onChange={(v) => setForm((f) => ({ ...f, arrival_location: v }))} placeholder="Cusco, Peru" />
          </div>
          <div>
            <Label>Latitude</Label>
            <Input type="number" value={form.map_lat} onChange={(v) => setForm((f) => ({ ...f, map_lat: v }))} placeholder="-13.5320" />
          </div>
          <div>
            <Label>Longitude</Label>
            <Input type="number" value={form.map_lng} onChange={(v) => setForm((f) => ({ ...f, map_lng: v }))} placeholder="-71.9675" />
          </div>
        </div>
        {form.map_lat && form.map_lng && (
          <div className="mt-4 rounded-xl overflow-hidden border border-gray-200" style={{ height: "200px" }}>
            <iframe
              src={`https://maps.google.com/maps?q=${form.map_lat},${form.map_lng}&output=embed`}
              width="100%" height="100%" style={{ border: 0 }}
              loading="lazy" title="Map preview"
            />
          </div>
        )}
      </Section>

      {/* ── Media ── */}
      <Section title="Media">
        <div className="grid grid-cols-2 gap-4">
          <ImageUpload
            label="Card Cover Image"
            currentUrl={form.cover_image}
            onUpload={(url) => setForm((f) => ({ ...f, cover_image: url }))}
          />
          <ImageUpload
            label="Hero / Booking Page Image"
            currentUrl={form.hero_image}
            onUpload={(url) => setForm((f) => ({ ...f, hero_image: url }))}
          />
        </div>
      </Section>

      {/* ── Content ── */}
      <Section title="Content">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1">
              <Label>Short Description</Label>
              <span className={`text-xs ${form.short_description.length > 160 ? "text-red-500" : "text-gray-400"}`}>
                {form.short_description.length}/160
              </span>
            </div>
            <Input value={form.short_description} onChange={(v) => setForm((f) => ({ ...f, short_description: v }))} placeholder="One-line teaser for trip cards" maxLength={160} />
          </div>
          <div>
            <Label>Full Description</Label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={5}
              placeholder="Detailed trip description…"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0d7377] transition-colors resize-none"
            />
          </div>
          <div>
            <Label>Highlights</Label>
            <ChipInput field="highlights" placeholder="Add a highlight and press Enter" />
          </div>
          <div>
            <Label>What&apos;s Included</Label>
            <ChipInput field="included" placeholder="Add item and press Enter" />
          </div>
          <div>
            <Label>What&apos;s Excluded</Label>
            <ChipInput field="excluded" placeholder="Add item and press Enter" />
          </div>
        </div>
      </Section>

      {/* ── Date Slots ── */}
      <Section title="Available Dates">
        <div className="space-y-3">
          {dates.map((slot, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Date Slot {idx + 1}</p>
                <button type="button" onClick={() => removeDate(idx)} className="text-red-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Label</Label>
                  <Input value={slot.label} onChange={(v) => updateDate(idx, "label", v)} placeholder="e.g. June Departure" />
                </div>
                <div>
                  <Label>Departure Date</Label>
                  <Input type="date" value={slot.departure_date} onChange={(v) => updateDate(idx, "departure_date", v)} />
                </div>
                <div>
                  <Label>Return Date</Label>
                  <Input type="date" value={slot.return_date} onChange={(v) => updateDate(idx, "return_date", v)} />
                </div>
                <div>
                  <Label>Total Slots</Label>
                  <Input type="number" value={slot.slots_total.toString()} onChange={(v) => updateDate(idx, "slots_total", parseInt(v) || 0)} />
                </div>
                <div>
                  <Label>Slots Left</Label>
                  <Input type="number" value={slot.slots_left.toString()} onChange={(v) => updateDate(idx, "slots_left", parseInt(v) || 0)} />
                </div>
              </div>
            </div>
          ))}
          <button type="button" onClick={addDate}
            className="flex items-center gap-2 text-sm font-medium text-[#0d7377] hover:text-[#0a5f62] transition-colors">
            <Plus className="w-4 h-4" />
            Add Date Slot
          </button>
        </div>
      </Section>

      {/* ── Itinerary ── */}
      <Section title="Itinerary">
        <div className="space-y-3">
          {days.map((day, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Day {day.day}</p>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={day.day.toString()}
                    onChange={(v) => updateDay(idx, "day", parseInt(v) || 1)}
                    className="w-16 text-center"
                  />
                  <button type="button" onClick={() => removeDay(idx)} className="text-red-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div>
                <Label>Title</Label>
                <Input value={day.title} onChange={(v) => updateDay(idx, "title", v)} placeholder="Day title" />
              </div>
              <div>
                <Label>Description</Label>
                <textarea
                  value={day.description}
                  onChange={(e) => updateDay(idx, "description", e.target.value)}
                  rows={2}
                  placeholder="What happens this day…"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#0d7377] transition-colors resize-none"
                />
              </div>
            </div>
          ))}
          <button type="button" onClick={addDay}
            className="flex items-center gap-2 text-sm font-medium text-[#0d7377] hover:text-[#0a5f62] transition-colors">
            <Plus className="w-4 h-4" />
            Add Day
          </button>
        </div>
      </Section>

      {/* ── Save ── */}
      <div className="flex items-center gap-3 pb-12">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-3 bg-[#0d7377] hover:bg-[#0a5f62] disabled:opacity-70 text-white font-semibold rounded-xl transition-colors"
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          {isEdit ? "Save Changes" : "Create Trip"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/trips")}
          className="px-6 py-3 border border-gray-200 text-gray-600 hover:text-gray-800 hover:border-gray-300 font-semibold rounded-xl transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ── Shared primitives ── */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="text-sm font-semibold text-[#1a1a2e]">{title}</h2>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-medium text-[#374151] mb-1.5">{children}</p>;
}

function Input({
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
  className?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={maxLength}
      className={`w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#0d7377] transition-colors ${className}`}
    />
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#0d7377] transition-colors bg-white"
    >
      {options.map((o) => (
        <option key={o} value={o}>{o || "— Select —"}</option>
      ))}
    </select>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${value ? "bg-[#0d7377]" : "bg-gray-200"}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${value ? "translate-x-5" : "translate-x-0"}`} />
      </button>
      <span className="text-sm text-gray-600">{label}</span>
    </div>
  );
}
