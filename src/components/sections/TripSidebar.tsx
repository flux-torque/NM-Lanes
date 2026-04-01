import { Clock, Calendar, Users, Phone } from "lucide-react";
import { Trip } from "@/types/trip";

interface TripSidebarProps {
  trip: Trip;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TripSidebar({ trip }: TripSidebarProps) {
  return (
    <div className="sticky top-24">
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
        {/* Price */}
        <p className="text-sm text-gray-500 mb-1">Price per person</p>
        <div className="flex items-baseline gap-1.5 mb-5">
          <span className="text-4xl font-bold text-[#1a1a2e]">
            ${trip.price.toLocaleString()}
          </span>
          <span className="text-lg text-gray-400">USD</span>
        </div>

        <hr className="border-gray-100 mb-5" />

        {/* Details */}
        <ul className="space-y-4 mb-5">
          <li className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-[#0d7377] flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-400 leading-none mb-0.5">Duration</p>
              <p className="text-sm font-medium text-[#1a1a2e]">
                {trip.duration} Days / {trip.duration - 1} Nights
              </p>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <Calendar className="w-4 h-4 text-[#0d7377] flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-400 leading-none mb-0.5">Dates</p>
              <p className="text-sm font-medium text-[#1a1a2e]">
                {formatDate(trip.departureDate)} — {formatDate(trip.returnDate)}
              </p>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <Users className="w-4 h-4 text-[#0d7377] flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-400 leading-none mb-0.5">Group Size</p>
              <p className="text-sm font-medium text-[#1a1a2e]">Max {trip.groupSize.max} people</p>
            </div>
          </li>
        </ul>

        {/* Book Now button */}
        <button
          type="button"
          className="w-full bg-[#0d7377] hover:bg-[#0b6165] active:bg-[#095356] text-white font-semibold py-3 rounded-xl transition-colors duration-200 text-sm"
        >
          Book Now
        </button>

        <p className="text-xs text-gray-400 text-center mt-2 leading-relaxed">
          Free cancellation up to 30 days before departure
        </p>

        <hr className="border-gray-100 my-5" />

        {/* Need help */}
        <div>
          <p className="text-sm font-medium text-[#1a1a2e] mb-0.5">Need help?</p>
          <p className="text-xs text-gray-500 mb-2">Contact our travel experts</p>
          <a
            href="tel:+12345678900"
            className="flex items-center gap-2 text-[#0d7377] text-sm font-medium hover:underline"
          >
            <Phone className="w-3.5 h-3.5" />
            +1 (234) 567-890
          </a>
        </div>
      </div>
    </div>
  );
}
