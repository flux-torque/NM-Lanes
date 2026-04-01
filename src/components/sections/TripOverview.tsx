import { Calendar, CheckCircle2, XCircle } from "lucide-react";
import { Trip } from "@/types/trip";

interface TripOverviewProps {
  trip: Trip;
}

function formatDateRange(departure: string, returnDate: string): string {
  const start = new Date(departure).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const end = new Date(returnDate).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return `${start} — ${end}`;
}

export function TripOverview({ trip }: TripOverviewProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
      {/* Date row */}
      <div className="flex items-center gap-3 text-gray-500 text-sm">
        <Calendar className="w-4 h-4 text-[#0d7377] flex-shrink-0" />
        <span>{formatDateRange(trip.departureDate, trip.returnDate)}</span>
      </div>

      <hr className="my-5 border-gray-100" />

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
