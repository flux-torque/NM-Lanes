"use client";

import { useState } from "react";
import { Trip, TripDateSlot, RoomType, ROOM_OPTIONS } from "@/types/trip";
import { PICKUP_LOCATIONS, PickupLocation } from "@/lib/data/locations";
import { TripOverview } from "@/components/sections/TripOverview";
import { TripItinerary } from "@/components/sections/TripItinerary";
import { TripSidebar } from "@/components/sections/TripSidebar";

interface TripDetailClientProps {
  trip: Trip;
}

export function TripDetailClient({ trip }: TripDetailClientProps) {
  const [selectedDateSlot, setSelectedDateSlot] = useState<TripDateSlot>(
    trip.availableDates[0]
  );
  const [memberCount, setMemberCount] = useState(1);
  const [roomType, setRoomType] = useState<RoomType>("couple");
  const [pickupLocation, setPickupLocation] = useState<PickupLocation>(PICKUP_LOCATIONS[0]);
  const [dropLocation, setDropLocation] = useState<PickupLocation>(PICKUP_LOCATIONS[0]);

  const roomMultiplier =
    ROOM_OPTIONS.find((r) => r.type === roomType)?.priceMultiplier ?? 1;

  const locationSurcharge = (pickupLocation.surcharge + dropLocation.surcharge) * memberCount;

  function handleDateChange(slot: TripDateSlot) {
    setSelectedDateSlot(slot);
    if (memberCount > slot.slotsLeft) {
      setMemberCount(Math.max(1, slot.slotsLeft));
    }
  }

  function handleMemberCountChange(count: number) {
    const max = Math.min(trip.groupSize.max, selectedDateSlot.slotsLeft);
    setMemberCount(Math.min(max, Math.max(1, count)));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
      {/* Main content */}
      <div className="min-w-0">
        <TripOverview
          trip={trip}
          selectedDateSlot={selectedDateSlot}
          onDateChange={handleDateChange}
          pickupLocation={pickupLocation}
          dropLocation={dropLocation}
          onPickupChange={setPickupLocation}
          onDropChange={setDropLocation}
        />
        <div className="mt-10">
          <TripItinerary trip={trip} />
        </div>
      </div>

      {/* Sidebar */}
      <aside id="booking-sidebar">
        <TripSidebar
          trip={trip}
          selectedDateSlot={selectedDateSlot}
          memberCount={memberCount}
          onMemberCountChange={handleMemberCountChange}
          roomType={roomType}
          onRoomTypeChange={setRoomType}
          roomMultiplier={roomMultiplier}
          locationSurcharge={locationSurcharge}
          pickupLabel={pickupLocation.label}
          dropLabel={dropLocation.label}
          pickupSurcharge={pickupLocation.surcharge}
          dropSurcharge={dropLocation.surcharge}
        />
      </aside>
    </div>
  );
}
