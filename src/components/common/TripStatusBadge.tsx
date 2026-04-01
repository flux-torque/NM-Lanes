import { TripStatus } from "@/types/trip";

interface TripStatusBadgeProps {
  status: TripStatus;
  className?: string;
}

const STATUS_CONFIG: Record<TripStatus, { label: string; classes: string }> = {
  Available: {
    label: "Available",
    classes: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  },
  "Almost Full": {
    label: "Almost Full",
    classes: "bg-amber-50 text-amber-700 border border-amber-100",
  },
  "Sold Out": {
    label: "Sold Out",
    classes: "bg-gray-100 text-gray-400 border border-gray-200",
  },
};

export function TripStatusBadge({ status, className = "" }: TripStatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${config.classes} ${className}`}
    >
      {config.label}
    </span>
  );
}
