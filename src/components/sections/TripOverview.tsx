import { CheckCircle2, XCircle, CalendarDays } from "lucide-react";
import { Trip, TripDateSlot } from "@/types/trip";
import { DateRangePicker } from "@/components/common/DateRangePicker";
import { LocationDropdown } from "@/components/common/LocationDropdown";
import { PickupLocation } from "@/lib/data/locations";

interface TripOverviewProps {
  trip: Trip;
  selectedDateSlot: TripDateSlot;
  onDateChange: (slot: TripDateSlot) => void;
  fromDate: string;
  toDate: string;
  onFromDateChange: (val: string) => void;
  onToDateChange: (val: string) => void;
  onClearDates: () => void;
  dateRangeError: boolean;
  filteredSlots: TripDateSlot[];
  pickupLocation: PickupLocation;
  dropLocation: PickupLocation;
  onPickupChange: (loc: PickupLocation) => void;
  onDropChange: (loc: PickupLocation) => void;
}

function slotsLeftLabel(left: number, total: number): { text: string; color: string } {
  const pct = left / total;
  if (left === 0) return { text: "Sold Out", color: "text-red-500" };
  if (pct <= 0.25) return { text: `Only ${left} left!`, color: "text-red-500" };
  if (pct <= 0.5) return { text: `${left} slots left`, color: "text-amber-500" };
  return { text: `${left} slots available`, color: "text-emerald-600" };
}

export function TripOverview({
  trip,
  selectedDateSlot,
  onDateChange,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onClearDates,
  dateRangeError,
  filteredSlots,
  pickupLocation,
  dropLocation,
  onPickupChange,
  onDropChange,
}: TripOverviewProps) {
  const hasDateFilter = fromDate || toDate;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
      {/* Date range picker */}
      <div className="mb-5">
        <DateRangePicker
          fromDate={fromDate}
          toDate={toDate}
          onFromChange={onFromDateChange}
          onToChange={onToDateChange}
          onClear={onClearDates}
          minDays={trip.duration}
          hasError={dateRangeError}
        />
      </div>

      <hr className="border-gray-100 mb-5" />

      {/* Date slot selector */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Choose Your Slots
        </p>
        {/* Horizontally scrollable row — accommodates any number of slots */}
        {filteredSlots.length === 0 && hasDateFilter ? (
          <p className="text-sm text-gray-400 py-2">
            No departures available for selected dates — try a wider range
          </p>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
            {filteredSlots.map((slot) => {
              const { text: slotsText, color: slotsColor } = slotsLeftLabel(slot.slotsLeft, slot.slotsTotal);
              const isSelected = slot.id === selectedDateSlot.id;
              const isSoldOut = slot.slotsLeft === 0;
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => onDateChange(slot)}
                  className={[
                    "relative flex flex-col items-start gap-1.5 rounded-xl border px-4 py-3 text-left transition-all duration-150 flex-shrink-0 w-52",
                    isSelected
                      ? "border-[#0d7377] bg-[#0d7377]/5 ring-1 ring-[#0d7377]"
                      : "border-gray-200 hover:border-[#0d7377]/50 bg-white",
                    isSoldOut ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
                  ].join(" ")}
                >
                  <span className="flex items-center gap-1.5 text-sm font-medium text-[#1a1a2e]">
                    <CalendarDays className="w-3.5 h-3.5 text-[#0d7377] flex-shrink-0" />
                    {slot.label}
                  </span>
                  <span className={`text-xs font-medium ${slotsColor}`}>{slotsText}</span>
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#0d7377]" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <hr className="border-gray-100 mb-5" />

      {/* Pickup / Drop location */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Pickup &amp; Drop
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <LocationDropdown
            label="Pickup From"
            selected={pickupLocation}
            onChange={onPickupChange}
            iconColor="text-[#0d7377]"
          />
          <LocationDropdown
            label="Drop To"
            selected={dropLocation}
            onChange={onDropChange}
            iconColor="text-gray-400"
          />
        </div>
      </div>

      <hr className="border-gray-100 mb-6" />

      {/* Included / Excluded grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* What's Included */}
        <div>
          <h3 className="text-sm font-semibold text-emerald-600 mb-3 uppercase tracking-wide">
            What&apos;s Included
          </h3>
          <ul className="space-y-2.5">
            {trip.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 leading-snug">{item}</span>
              </li>
            ))}
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-600 leading-snug">
                Intercity pickup &amp; drop — assembly point to airport/train station (from select cities)
              </span>
            </li>
          </ul>
        </div>

        {/* What's Not Included */}
        <div>
          <h3 className="text-sm font-semibold text-red-500 mb-3 uppercase tracking-wide">
            What&apos;s Not Included
          </h3>
          <ul className="space-y-2.5">
            {trip.excluded.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-500 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
