export interface Profile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  city: string | null;
  avatar_url: string | null;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface TripDate {
  id: string;
  trip_id: string;
  departure_date: string | null;
  return_date: string | null;
  label: string | null;
  slots_total: number | null;
  slots_left: number | null;
}

export interface TripItineraryItem {
  id: string;
  trip_id: string;
  day: number | null;
  title: string | null;
  description: string | null;
  highlights: string[] | null;
}

export interface DbTrip {
  id: string;
  slug: string;
  title: string;
  destination: string | null;
  country: string | null;
  continent: string | null;
  duration: number | null;
  group_size_min: number | null;
  group_size_max: number | null;
  price_usd: number | null;
  price_inr: number | null;
  category: string | null;
  trip_type: string | null;
  status: string | null;
  difficulty: string | null;
  featured: boolean | null;
  is_active: boolean | null;
  description: string | null;
  short_description: string | null;
  highlights: string[] | null;
  included: string[] | null;
  excluded: string[] | null;
  cover_image: string | null;
  hero_image: string | null;
  rating: number | null;
  review_count: number | null;
  departure_location: string | null;
  arrival_location: string | null;
  map_lat: number | null;
  map_lng: number | null;
  created_at: string;
  trip_dates?: TripDate[];
  trip_itinerary?: TripItineraryItem[];
}

export type BookingStatus =
  | "pending"
  | "payment_confirmed"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rejected";

export interface Booking {
  id: string;
  user_id: string;
  trip_id: string;
  trip_date_id: string | null;
  status: BookingStatus;
  member_count: number;
  room_type: string | null;
  price_per_person: number | null;
  total_price: number | null;
  pickup_label: string | null;
  drop_label: string | null;
  coupon_code: string | null;
  discount_amount: number | null;
  notes: string | null;
  admin_notes: string | null;
  booked_at: string;
  updated_at: string;
  trips?: DbTrip;
  trip_dates?: TripDate;
  profiles?: Profile;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  trip_id: string;
  created_at: string;
  trips?: DbTrip;
}

export interface CouponCode {
  id: string;
  trip_id: string;
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  max_uses: number | null;
  uses_count: number;
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
}

export interface CreateBookingData {
  trip_id: string;
  trip_date_id: string | null;
  member_count: number;
  room_type: string;
  price_per_person: number;
  total_price: number;
  pickup_label?: string;
  drop_label?: string;
  coupon_code?: string;
  discount_amount?: number;
  notes?: string;
}
