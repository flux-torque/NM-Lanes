export interface PickupLocation {
  id: string;
  label: string;
  /** Additional surcharge per person in INR (applied for both pickup and drop independently) */
  surcharge: number;
}

export const PICKUP_LOCATIONS: PickupLocation[] = [
  { id: "delhi-kashmere-gate", label: "Delhi – Kashmere Gate", surcharge: 0 },
  { id: "noida", label: "Noida", surcharge: 500 },
  { id: "gurgaon", label: "Gurgaon", surcharge: 700 },
  { id: "jaipur", label: "Jaipur", surcharge: 1500 },
  { id: "agra", label: "Agra", surcharge: 1200 },
  { id: "chandigarh", label: "Chandigarh", surcharge: 2000 },
  { id: "mumbai", label: "Mumbai", surcharge: 3500 },
  { id: "bangalore", label: "Bangalore", surcharge: 4000 },
];
