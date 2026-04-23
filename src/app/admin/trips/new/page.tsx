import { TripForm } from "@/components/admin/TripForm";

export default function NewTripPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a1a2e]">Add New Trip</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in the details below to create a new trip</p>
      </div>
      <TripForm />
    </div>
  );
}
