export type TripCategory = "Adventure" | "Cultural" | "Beach" | "Mountain" | "City" | "Wildlife" | "Trek";

export type TripStatus = "Available" | "Almost Full" | "Sold Out";

export type TripDifficulty = "Easy" | "Moderate" | "Challenging";

export type RoomType = "single" | "couple" | "sharing3" | "quad";

export interface RoomOption {
  type: RoomType;
  label: string;
  /** Multiplier applied to base priceINR per person */
  priceMultiplier: number;
}

export interface TripDateSlot {
  id: string;
  departureDate: string;
  returnDate: string;
  /** Human-readable label, e.g. "May 15 – May 25, 2026" */
  label: string;
  slotsTotal: number;
  slotsLeft: number;
}

export interface TripDay {
  day: number;
  title: string;
  description: string;
  highlights?: string[];
}

export interface TripHighlight {
  icon?: string;
  text: string;
}

export interface Trip {
  id: string;
  slug: string;
  title: string;
  destination: string;
  country: string;
  continent: string;
  duration: number;
  groupSize: { min: number; max: number };
  price: number;
  currency: string;
  /** Base price per person in INR (single occupancy) */
  priceINR: number;
  /** Available departure date slots with slot availability */
  availableDates: TripDateSlot[];
  category: TripCategory;
  status: TripStatus;
  difficulty: TripDifficulty;
  featured: boolean;
  description: string;
  shortDescription: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: TripDay[];
  image: string;
  gallery: string[];
  departureDate: string;
  returnDate: string;
  rating: number;
  reviewCount: number;
}

export const ROOM_OPTIONS: RoomOption[] = [
  { type: "single", label: "Single Occupancy", priceMultiplier: 1.0 },
  { type: "couple", label: "Couple Room", priceMultiplier: 0.9 },
  { type: "sharing3", label: "3 Sharing", priceMultiplier: 0.8 },
  { type: "quad", label: "Quad Sharing", priceMultiplier: 0.75 },
];
