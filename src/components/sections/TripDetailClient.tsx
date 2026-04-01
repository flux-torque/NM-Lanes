"use client";

import { useState } from "react";
import { Trip, TripDateSlot, RoomType, ROOM_OPTIONS } from "@/types/trip";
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

  const roomMultiplier =
    ROOM_OPTIONS.find((r) => r.type === roomType)?.priceMultiplier ?? 1;

  function handleDateChange(slot: TripDateSlot) {
    setSelectedDateSlot(slot);
    // Cap members to new slot's availability
    if (memberCount > slot.slotsLeft) {
      setMemberCount(Math.max(1, slot.slotsLeft));
    }
  }

  function handleMemberCountChange(count: number) {
    const max = Math.min(trip.groupSize.max, selectedDateSlot.slotsLeft);
    setMemberCount(Math.min(max, Math.max(1, count)));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-8">
      {/* Main content */}
      <div className="min-w-0">
        <TripOverview
          trip={trip}
          selectedDateSlot={selectedDateSlot}
          onDateChange={handleDateChange}
        />
        <div className="mt-10">
          <TripItinerary trip={trip} />
        </div>
      </div>

      {/* Sidebar */}
      <aside>
        <TripSidebar
          trip={trip}
          selectedDateSlot={selectedDateSlot}
          memberCount={memberCount}
          onMemberCountChange={handleMemberCountChange}
          roomType={roomType}
          onRoomTypeChange={setRoomType}
          roomMultiplier={roomMultiplier}
        />
      </aside>
    </div>
  );
}
