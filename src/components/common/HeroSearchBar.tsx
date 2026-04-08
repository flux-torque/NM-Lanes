"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronLeft, ChevronRight, Plus, Minus, Calendar, Users, Compass, Banknote, SlidersHorizontal, X } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────
type TripType = "Trips" | "Treks";
type DateMode = "dates" | "flexible";
type FlexDuration = "Weekend" | "Week" | "Month";
type OpenPanel = "type" | "dates" | "guests" | "budget" | null;
interface Guests { adults: number; children: number; infants: number; pets: number }

// ── Constants ──────────────────────────────────────────────────────────────
const MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAY_HEADERS = ["Su","Mo","Tu","We","Th","Fr","Sa"];
const BUDGET_OPTIONS = ["Under ₹15,000","₹15,000–₹30,000","₹30,000–₹60,000","₹60,000+"];
const FLEX_DURATIONS: FlexDuration[] = ["Weekend","Week","Month"];

// ── Helpers ────────────────────────────────────────────────────────────────
function toStr(d: Date) { return d.toISOString().split("T")[0]; }
function fromStr(s: string) { return s ? new Date(s + "T00:00:00") : null; }
function fmtShort(s: string) {
  const d = fromStr(s);
  return d ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "";
}
function daysInMonth(y: number, m: number) { return new Date(y, m + 1, 0).getDate(); }
function firstWeekday(y: number, m: number) { return new Date(y, m, 1).getDay(); }

// ── Calendar Month Grid ────────────────────────────────────────────────────
function MonthGrid({ year, month, from, to, hover, onDayClick, onHover }: {
  year: number; month: number; from: string; to: string; hover: string;
  onDayClick: (d: Date) => void; onHover: (s: string) => void;
}) {
  const todayStr = toStr(new Date());
  const days = daysInMonth(year, month);
  const lead = firstWeekday(year, month);
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const effectiveTo = to || hover;

  return (
    <div className="w-full">
      <p className="text-center text-sm font-semibold text-gray-800 mb-3">{MONTHS_FULL[month]} {year}</p>
      <div className="grid grid-cols-7 mb-1">
        {DAY_HEADERS.map(d => <div key={d} className="text-center text-[10px] text-gray-400 font-medium py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((day, i) => {
          if (!day) return <div key={`e${i}`} />;
          const date = new Date(year, month, day);
          const s = toStr(date);
          const past = s < todayStr;
          const isFrom = s === from;
          const isTo = s === to;
          const isHover = !to && !!from && s === hover && s > from;
          const inRange = !!from && !!effectiveTo && s > from && s < effectiveTo;
          const startCap = isFrom && !!effectiveTo && effectiveTo > from;
          const endCap = isTo || isHover;

          return (
            <div key={`d${day}`} className="relative h-8 flex items-center justify-center">
              {(inRange || startCap || endCap) && (
                <div className={`absolute inset-y-0.5 bg-teal-50 ${startCap ? "left-1/2 right-0" : endCap && !inRange ? "left-0 right-1/2" : "left-0 right-0"}`} />
              )}
              <button
                type="button"
                disabled={past}
                onClick={() => !past && onDayClick(date)}
                onMouseEnter={() => !past && onHover(s)}
                className={`relative z-10 w-8 h-8 rounded-full text-xs transition-colors flex items-center justify-center select-none ${
                  past ? "text-gray-300 cursor-default" :
                  (isFrom || isTo) ? "bg-[#0d7377] text-white font-semibold" :
                  isHover ? "bg-[#0d7377]/15 text-gray-700" :
                  "text-gray-700 hover:bg-gray-100 font-medium"
                }`}
              >
                {day}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Date Panel ─────────────────────────────────────────────────────────────
function DatePanel({ from, to, mode, onFrom, onTo, onMode, onConfirm, compact = false }: {
  from: string; to: string; mode: DateMode;
  onFrom: (s: string) => void; onTo: (s: string) => void; onMode: (m: DateMode) => void;
  onConfirm: () => void;
  compact?: boolean;
}) {
  const now = new Date();
  const [lYear, setLYear] = useState(now.getFullYear());
  const [lMonth, setLMonth] = useState(now.getMonth());
  const [hover, setHover] = useState("");
  const [flexDur, setFlexDur] = useState<FlexDuration>("Week");
  const [flexMonths, setFlexMonths] = useState<string[]>([]);

  const rMonth = (lMonth + 1) % 12;
  const rYear = lMonth === 11 ? lYear + 1 : lYear;

  function handleDay(date: Date) {
    const s = toStr(date);
    if (!from || (from && to)) { onFrom(s); onTo(""); }
    else if (s > from) { onTo(s); }
    else if (s === from) { onFrom(""); }
    else { onFrom(s); onTo(""); }
  }

  function prevM() { if (lMonth === 0) { setLMonth(11); setLYear(y => y - 1); } else { setLMonth(m => m - 1); } }
  function nextM() { if (lMonth === 11) { setLMonth(0); setLYear(y => y + 1); } else { setLMonth(m => m + 1); } }

  const futureMonths = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    return { label: `${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`, value: toStr(d) };
  });

  return (
    <div className={`bg-white rounded-2xl ${compact ? "p-4" : "shadow-2xl border border-gray-100 p-5"}`}
      style={compact ? {} : { minWidth: 520 }}>
      {/* Tabs */}
      <div className="flex justify-center mb-4">
        <div className="inline-flex bg-gray-100 rounded-full p-0.5">
          {(["dates", "flexible"] as DateMode[]).map(m => (
            <button key={m} onClick={() => onMode(m)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${mode === m ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              {m === "dates" ? "Dates" : "Flexible"}
            </button>
          ))}
        </div>
      </div>

      {mode === "dates" ? (
        <div className="relative">
          <button onClick={prevM} className="absolute -left-1 top-0 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10">
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <button onClick={nextM} className="absolute -right-1 top-0 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10">
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>

          {/* Single month on compact/mobile, dual on desktop */}
          {compact ? (
            <div className="px-5" onMouseLeave={() => setHover("")}>
              <MonthGrid year={lYear} month={lMonth} from={from} to={to} hover={hover} onDayClick={handleDay} onHover={setHover} />
            </div>
          ) : (
            <div className="flex gap-6 px-5" onMouseLeave={() => setHover("")}>
              <div className="w-[220px] shrink-0">
                <MonthGrid year={lYear} month={lMonth} from={from} to={to} hover={hover} onDayClick={handleDay} onHover={setHover} />
              </div>
              <div className="w-[220px] shrink-0">
                <MonthGrid year={rYear} month={rMonth} from={from} to={to} hover={hover} onDayClick={handleDay} onHover={setHover} />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
            <button
              onClick={() => { onFrom(""); onTo(""); }}
              className={`text-xs underline transition-colors ${(from || to) ? "text-gray-400 hover:text-red-400" : "text-gray-200 pointer-events-none"}`}
            >
              Clear dates
            </button>
            <button
              onClick={onConfirm}
              disabled={!from || !to}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-[#0d7377] hover:bg-[#0a5f62] text-white"
            >
              {from && to ? `${fmtShort(from)} – ${fmtShort(to)}` : "Select dates"}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p className="text-sm font-semibold text-gray-700 text-center mb-3">How long would you like to stay?</p>
          <div className="flex justify-center gap-2 mb-4">
            {FLEX_DURATIONS.map(d => (
              <button key={d} onClick={() => setFlexDur(d)}
                className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-all ${flexDur === d ? "border-[#0d7377] text-[#0d7377] bg-[#0d7377]/5" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}>
                {d}
              </button>
            ))}
          </div>
          <p className="text-sm font-semibold text-gray-700 text-center mb-3">When do you want to go?</p>
          <div className="flex flex-wrap justify-center gap-2">
            {futureMonths.map(({ label, value }) => (
              <button key={value} onClick={() => setFlexMonths(p => p.includes(value) ? p.filter(v => v !== value) : [...p, value])}
                className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all ${flexMonths.includes(value) ? "border-[#0d7377] text-[#0d7377] bg-[#0d7377]/5" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="flex justify-end mt-4 pt-3 border-t border-gray-100">
            <button
              onClick={onConfirm}
              disabled={flexMonths.length === 0}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-[#0d7377] hover:bg-[#0a5f62] text-white"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Guest Panel ────────────────────────────────────────────────────────────
function GuestPanel({ guests, onChange, compact = false, onConfirm }: {
  guests: Guests; onChange: (g: Guests) => void; compact?: boolean; onConfirm?: () => void;
}) {
  function adj(key: keyof Guests, delta: number) {
    onChange({ ...guests, [key]: Math.max(key === "adults" ? 1 : 0, guests[key] + delta) });
  }
  const rows: { key: keyof Guests; label: string; sub: string }[] = [
    { key: "adults",   label: "Adults",   sub: "Ages 13 or above" },
    { key: "children", label: "Children", sub: "Ages 2–12" },
    { key: "infants",  label: "Infants",  sub: "Under 2" },
    { key: "pets",     label: "Pets",     sub: "Bringing a service animal?" },
  ];
  return (
    <div className={`bg-white rounded-2xl ${compact ? "p-4" : "shadow-2xl border border-gray-100 p-5 w-72"}`}>
      <div className="space-y-4">
        {rows.map(({ key, label, sub }) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-800">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => adj(key, -1)} disabled={guests[key] <= (key === "adults" ? 1 : 0)}
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-500 disabled:opacity-25 disabled:cursor-not-allowed transition-colors">
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-4 text-center text-sm font-semibold text-gray-800">{guests[key]}</span>
              <button onClick={() => adj(key, 1)}
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-500 transition-colors">
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {compact && onConfirm && (
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
          <button onClick={onConfirm}
            className="px-5 py-2 rounded-full text-sm font-semibold bg-[#0d7377] hover:bg-[#0a5f62] text-white transition-colors">
            Done
          </button>
        </div>
      )}
    </div>
  );
}

// ── Mobile row ─────────────────────────────────────────────────────────────
function MobileRow({ icon, label, value, active, onClick }: {
  icon: React.ReactNode; label: string; value: string; active: boolean; onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-4 transition-colors ${active ? "bg-gray-50" : "hover:bg-gray-50/50"}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-gray-400">{icon}</span>
        <span className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">{label}</span>
      </div>
      <span className={`text-sm font-medium truncate max-w-[140px] text-right ${value ? "text-gray-800" : "text-gray-400"}`}>
        {value}
      </span>
    </button>
  );
}

// ── Main Search Bar ────────────────────────────────────────────────────────
export function HeroSearchBar() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<OpenPanel>(null);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [tripType, setTripType] = useState<TripType>("Trips");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [dateMode, setDateMode] = useState<DateMode>("dates");
  const [guests, setGuests] = useState<Guests>({ adults: 1, children: 0, infants: 0, pets: 0 });
  const [budget, setBudget] = useState("");

  const totalVisible = guests.adults + guests.children;
  const hasExtras = guests.infants > 0 || guests.pets > 0;
  const guestLabel = totalVisible === 1 && !hasExtras ? "1 guest" : `${guests.adults + guests.children + guests.infants + guests.pets} guests`;
  const dateLabel = dateFrom && dateTo ? `${fmtShort(dateFrom)} – ${fmtShort(dateTo)}` : dateFrom ? `From ${fmtShort(dateFrom)}` : "";

  // ── Close all panels on outside click ───────────────────────────────────
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(null);
        setMobileExpanded(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function toggle(panel: OpenPanel) { setOpen(p => p === panel ? null : panel); }

  function handleSearch() {
    const params = new URLSearchParams();
    if (dateFrom) params.set("from", dateFrom);
    if (dateTo) params.set("to", dateTo);
    const base = tripType === "Treks" ? "/treks" : "/trips";
    router.push(params.toString() ? `${base}?${params}` : base);
  }

  // Summary text for collapsed mobile pill
  const mobileSummary = [
    tripType,
    dateLabel || null,
    totalVisible > 1 || hasExtras ? guestLabel : null,
    budget || null,
  ].filter(Boolean).join(" · ");

  return (
    // w-full on mobile (pill takes full width), w-auto on desktop (pill sizes to content)
    <div className="relative w-full md:w-auto" ref={containerRef} onClick={e => e.stopPropagation()}>

      {/* ══════════════════════════════════════
          MOBILE layout (< md) — collapsed pill → expanded dropdown
      ══════════════════════════════════════ */}
      <div className="md:hidden w-full">

        {/* ── Collapsed pill trigger ── */}
        <button
          type="button"
          onClick={() => setMobileExpanded(e => !e)}
          className="w-full flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-full px-4 py-3 shadow-xl"
        >
          <div className="w-8 h-8 rounded-full bg-[#0d7377] flex items-center justify-center shrink-0">
            {mobileExpanded
              ? <X className="w-3.5 h-3.5 text-white" />
              : <Search className="w-3.5 h-3.5 text-white" />}
          </div>
          <span className="flex-1 text-left text-sm text-gray-500 truncate">
            {mobileSummary || "Search trips, dates, guests…"}
          </span>
          <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
        </button>

        {/* ── Expanded dropdown ── */}
        {mobileExpanded && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden z-50">

            {/* Trip Type row */}
            <div className="border-b border-gray-100">
              <MobileRow
                icon={<Compass className="w-4 h-4" />}
                label="Trip Type"
                value={tripType}
                active={open === "type"}
                onClick={() => toggle("type")}
              />
              {open === "type" && (
                <div className="px-4 pb-3 flex gap-2">
                  {(["Trips", "Treks"] as TripType[]).map(t => (
                    <button key={t} onClick={() => { setTripType(t); setOpen(null); }}
                      className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all ${tripType === t ? "border-[#0d7377] text-[#0d7377] bg-[#0d7377]/5" : "border-gray-200 text-gray-600"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* When row */}
            <div className="border-b border-gray-100">
              <MobileRow
                icon={<Calendar className="w-4 h-4" />}
                label="When"
                value={dateLabel || "Add dates"}
                active={open === "dates"}
                onClick={() => toggle("dates")}
              />
              {open === "dates" && (
                <div className="px-2 pb-3">
                  <DatePanel
                    from={dateFrom} to={dateTo} mode={dateMode}
                    onFrom={setDateFrom} onTo={setDateTo} onMode={setDateMode}
                    onConfirm={() => setOpen(null)}
                    compact
                  />
                </div>
              )}
            </div>

            {/* Who row */}
            <div className="border-b border-gray-100">
              <MobileRow
                icon={<Users className="w-4 h-4" />}
                label="Who"
                value={totalVisible > 1 || hasExtras ? guestLabel : "Add guests"}
                active={open === "guests"}
                onClick={() => toggle("guests")}
              />
              {open === "guests" && (
                <div className="px-4 pb-3">
                  <GuestPanel guests={guests} onChange={setGuests} compact onConfirm={() => setOpen(null)} />
                </div>
              )}
            </div>

            {/* Budget row */}
            <div className="border-b border-gray-100">
              <MobileRow
                icon={<Banknote className="w-4 h-4" />}
                label="Budget"
                value={budget || "Add budget"}
                active={open === "budget"}
                onClick={() => toggle("budget")}
              />
              {open === "budget" && (
                <div className="px-4 pb-3 flex flex-col gap-1">
                  {BUDGET_OPTIONS.map(opt => (
                    <button key={opt} onClick={() => { setBudget(budget === opt ? "" : opt); setOpen(null); }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${budget === opt ? "text-[#0d7377] bg-[#0d7377]/8" : "text-gray-700 hover:bg-gray-50"}`}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search button */}
            <button
              onClick={() => { handleSearch(); setMobileExpanded(false); }}
              className="w-full flex items-center justify-center gap-2 bg-[#0d7377] hover:bg-[#0a5f62] text-white font-semibold py-4 transition-colors text-sm"
            >
              <Search className="w-4 h-4" />
              Search {tripType}
            </button>
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════
          DESKTOP layout (≥ md)
      ══════════════════════════════════════ */}
      <div className={`hidden md:flex items-stretch bg-white rounded-full shadow-xl divide-x divide-gray-200 transition-shadow p-1 ${open ? "shadow-2xl" : ""}`}>

        {/* Trip Type */}
        <div className="relative">
          <button onClick={() => toggle("type")}
            className={`flex flex-col justify-center px-6 py-4 text-left rounded-l-full transition-colors min-w-[130px] ${open === "type" ? "bg-gray-50" : "hover:bg-gray-50"}`}>
            <span className="text-[11px] font-bold text-gray-800 leading-none">Trip Type</span>
            <span className="text-sm text-gray-600 mt-1 font-medium leading-none">{tripType}</span>
          </button>
          {open === "type" && (
            <div className="absolute bottom-full mb-3 left-0 bg-white rounded-2xl shadow-2xl border border-gray-100 py-1.5 min-w-[150px] z-50">
              {(["Trips", "Treks"] as TripType[]).map(t => (
                <button key={t} onClick={() => { setTripType(t); setOpen(null); }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${tripType === t ? "text-[#0d7377] bg-[#0d7377]/8" : "text-gray-700 hover:bg-gray-50"}`}>
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* When */}
        <div className="relative">
          <button onClick={() => toggle("dates")}
            className={`flex flex-col justify-center px-6 py-4 text-left transition-colors min-w-[160px] ${open === "dates" ? "bg-gray-50" : "hover:bg-gray-50"}`}>
            <span className="text-[11px] font-bold text-gray-800 leading-none">When</span>
            <span className={`text-sm mt-1 leading-none ${dateFrom ? "text-gray-700 font-medium" : "text-gray-400"}`}>
              {dateLabel || "Add dates"}
            </span>
          </button>
          {open === "dates" && (
            <div className="absolute bottom-full mb-3 left-0 z-50">
              <DatePanel from={dateFrom} to={dateTo} mode={dateMode}
                onFrom={setDateFrom} onTo={setDateTo} onMode={setDateMode}
                onConfirm={() => setOpen(null)} />
            </div>
          )}
        </div>

        {/* Who */}
        <div className="relative">
          <button onClick={() => toggle("guests")}
            className={`flex flex-col justify-center px-6 py-4 text-left transition-colors min-w-[140px] ${open === "guests" ? "bg-gray-50" : "hover:bg-gray-50"}`}>
            <span className="text-[11px] font-bold text-gray-800 leading-none">Who</span>
            <span className={`text-sm mt-1 leading-none ${totalVisible > 1 || hasExtras ? "text-gray-700 font-medium" : "text-gray-400"}`}>
              {totalVisible > 1 || hasExtras ? guestLabel : "Add guests"}
            </span>
          </button>
          {open === "guests" && (
            <div className="absolute bottom-full mb-3 left-0 z-50">
              <GuestPanel guests={guests} onChange={setGuests} />
            </div>
          )}
        </div>

        {/* Budget */}
        <div className="relative">
          <button onClick={() => toggle("budget")}
            className={`flex flex-col justify-center px-6 py-4 text-left transition-colors min-w-[140px] ${open === "budget" ? "bg-gray-50" : "hover:bg-gray-50"}`}>
            <span className="text-[11px] font-bold text-gray-800 leading-none">Budget</span>
            <span className={`text-sm mt-1 leading-none ${budget ? "text-gray-700 font-medium" : "text-gray-400"}`}>{budget || "Add budget"}</span>
          </button>
          {open === "budget" && (
            <div className="absolute bottom-full mb-3 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 py-1.5 min-w-[210px] z-50">
              {BUDGET_OPTIONS.map(opt => (
                <button key={opt} onClick={() => { setBudget(budget === opt ? "" : opt); setOpen(null); }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${budget === opt ? "text-[#0d7377] bg-[#0d7377]/8" : "text-gray-700 hover:bg-gray-50"}`}>
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search button */}
        <div className="flex items-center pr-2.5 pl-3">
          <button onClick={handleSearch} aria-label="Search"
            className="w-12 h-12 rounded-full bg-[#0d7377] hover:bg-[#0a5f62] active:scale-95 text-white flex items-center justify-center transition-all shadow-md">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
