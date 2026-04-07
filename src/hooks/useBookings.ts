"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "nomad_lanes_bookings";

export type BookingStatus = "confirmation_pending" | "confirmed" | "completed";

export interface Booking {
  id: string;
  tripSlug: string;
  status: BookingStatus;
  bookedAt: string;
  memberCount: number;
  pricePerPerson: number;
  totalPrice: number;
  roomType: string;
  roomLabel: string;
  pickupLabel: string;
  dropLabel: string;
  locationSurcharge: number;
  departureDate: string;
  returnDate: string;
  departureDateLabel: string;
}

function readFromStorage(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
}

function writeToStorage(bookings: Booking[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // localStorage may be unavailable in private browsing
  }
}

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBookings(readFromStorage());
  }, []);

  const addBooking = useCallback(
    (booking: Omit<Booking, "id" | "bookedAt" | "status">) => {
      const newBooking: Booking = {
        ...booking,
        id: `${booking.tripSlug}-${Date.now()}`,
        status: "confirmation_pending",
        bookedAt: new Date().toISOString(),
      };
      setBookings((prev) => {
        const next = [...prev, newBooking];
        writeToStorage(next);
        return next;
      });
    },
    []
  );

  const updateBooking = useCallback(
    (id: string, updates: Partial<Pick<Booking, "memberCount" | "roomType" | "roomLabel" | "pricePerPerson" | "totalPrice">>) => {
      setBookings((prev) => {
        const next = prev.map((b) => (b.id === id ? { ...b, ...updates } : b));
        writeToStorage(next);
        return next;
      });
    },
    []
  );

  const removeBooking = useCallback((id: string) => {
    setBookings((prev) => {
      const next = prev.filter((b) => b.id !== id);
      writeToStorage(next);
      return next;
    });
  }, []);

  return { bookings, addBooking, updateBooking, removeBooking };
}
