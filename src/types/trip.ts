export type TripCategory = "Adventure" | "Cultural" | "Beach" | "Mountain" | "City" | "Wildlife";

export type TripStatus = "Available" | "Almost Full" | "Sold Out";

export type TripDifficulty = "Easy" | "Moderate" | "Challenging";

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
