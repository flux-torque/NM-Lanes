"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Clock, Calendar, Users, Phone, ChevronDown, Minus, Plus, Tag, Heart, CheckCircle } from "lucide-react";
import { Trip, TripDateSlot, RoomType, ROOM_OPTIONS } from "@/types/trip";
import { useWishlist } from "@/hooks/useWishlist";
import { useBookings } from "@/hooks/useBookings";

interface TripSidebarProps {
  trip: Trip;
  selectedDateSlot: TripDateSlot;
  memberCount: number;
  onMemberCountChange: (count: number) => void;
  roomType: RoomType;
  onRoomTypeChange: (type: RoomType) => void;
  roomMultiplier: number;
  locationSurcharge: number;
  pickupLabel: string;
  dropLabel: string;
  pickupSurcharge: number;
  dropSurcharge: number;
}

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function slotsLeftLabel(left: number): { text: string; color: string } {
  if (left === 0) return { text: "Sold Out", color: "text-red-500" };
  if (left <= 3) return { text: `Only ${left} slots left!`, color: "text-red-500" };
  if (left <= 6) return { text: `${left} slots left`, color: "text-amber-500" };
  return { text: `${left} slots available`, color: "text-[#0d7377]" };
}

const VALID_COUPON = "vibewithyogi";
const DISCOUNT_PCT = 20;

export function TripSidebar({
  trip,
  selectedDateSlot,
  memberCount,
  onMemberCountChange,
  roomType,
  onRoomTypeChange,
  roomMultiplier,
  locationSurcharge,
  pickupLabel,
  dropLabel,
  pickupSurcharge,
  dropSurcharge,
}: TripSidebarProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(trip.slug);
  const { addBooking } = useBookings();
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [roomOpen, setRoomOpen] = useState(false);
  const [couponOpen, setCouponOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState(false);

  const pricePerPax = Math.round(trip.priceINR * roomMultiplier);
  const totalPrice = pricePerPax * memberCount + locationSurcharge;
  const discountedTotal = Math.round(totalPrice * (1 - DISCOUNT_PCT / 100));

  const selectedRoom = ROOM_OPTIONS.find((r) => r.type === roomType)!;
  const { text: slotsText, color: slotsColor } = slotsLeftLabel(selectedDateSlot.slotsLeft);

  function handleDecrement() {
    onMemberCountChange(Math.max(1, memberCount - 1));
  }
  function handleIncrement() {
    const max = Math.min(trip.groupSize.max, selectedDateSlot.slotsLeft);
    onMemberCountChange(Math.min(max, memberCount + 1));
  }

  function handleBookNow() {
    addBooking({
      tripSlug: trip.slug,
      memberCount,
      pricePerPerson: pricePerPax,
      totalPrice: couponApplied ? discountedTotal : totalPrice,
      roomType,
      roomLabel: selectedRoom.label,
      pickupLabel,
      dropLabel,
      locationSurcharge,
      departureDate: selectedDateSlot.departureDate,
      returnDate: selectedDateSlot.returnDate,
      departureDateLabel: selectedDateSlot.label,
    });
    setBookingConfirmed(true);
    setTimeout(() => setBookingConfirmed(false), 2500);
  }

  function handleApplyCoupon() {
    if (couponInput.trim().toLowerCase() === VALID_COUPON) {
      setCouponApplied(true);
      setCouponError(false);
    } else {
      setCouponError(true);
      setCouponApplied(false);
    }
  }

  function handleCouponInputChange(val: string) {
    setCouponInput(val);
    if (couponError) setCouponError(false);
    if (couponApplied && val.trim().toLowerCase() !== VALID_COUPON) {
      setCouponApplied(false);
    }
  }

  return (
    <div className="sticky top-24">
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-5">

        {/* ── Price per person ── */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500 mb-1">Price per person</p>
            <p className="text-5xl font-bold text-[#1a1a2e] leading-none">
              {formatINR(pricePerPax)}
            </p>
            <p className="text-sm text-gray-400 mt-1">per person</p>
          </div>
          <button
            type="button"
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            onClick={() => toggle(trip.slug)}
            className={`mt-1 w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-200 ${
              saved
                ? "bg-[#0d7377] text-white"
                : "bg-gray-100 text-gray-400 hover:bg-[#0d7377]/10 hover:text-[#0d7377]"
            }`}
          >
            <Heart className={`w-5 h-5 ${saved ? "fill-white" : ""}`} />
          </button>
        </div>

        <hr className="border-gray-100" />

        {/* ── Trip details ── */}
        <div className="space-y-4">
          {/* Duration + Dates side by side */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#0d7377] flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs text-gray-400 leading-none mb-0.5">Duration</p>
                <p className="text-sm font-medium text-[#1a1a2e]">
                  {trip.duration} Days / {trip.duration - 1} Nights
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-[#0d7377] flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs text-gray-400 leading-none mb-0.5">Dates</p>
                <p className="text-sm font-medium text-[#1a1a2e] leading-snug">
                  {selectedDateSlot.label}
                </p>
              </div>
            </div>
          </div>

          {/* Members */}
          <div className="flex items-start gap-3">
            <Users className="w-4 h-4 text-[#0d7377] flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-xs text-gray-400 leading-none mb-2">Members</p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Remove member"
                  onClick={handleDecrement}
                  disabled={memberCount <= 1}
                  className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0d7377] hover:text-[#0d7377] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-base font-semibold text-[#1a1a2e] w-6 text-center tabular-nums">
                  {memberCount}
                </span>
                <button
                  type="button"
                  aria-label="Add member"
                  onClick={handleIncrement}
                  disabled={memberCount >= Math.min(trip.groupSize.max, selectedDateSlot.slotsLeft)}
                  className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0d7377] hover:text-[#0d7377] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
                <span className="text-sm text-gray-400">/ max {trip.groupSize.max}</span>
              </div>
              <p className={`text-sm font-medium mt-1.5 ${slotsColor}`}>{slotsText}</p>
            </div>
          </div>
        </div>

        {/* ── Room type ── */}
        <div className="relative">
          <p className="text-xs text-gray-400 mb-1.5">Room Type</p>
          <button
            type="button"
            onClick={() => setRoomOpen((o) => !o)}
            className="w-full flex items-center justify-between gap-2 border border-gray-200 rounded-xl px-4 py-3 text-base text-[#1a1a2e] hover:border-[#0d7377] transition-colors"
          >
            <span className="font-medium">{selectedRoom.label}</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${roomOpen ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence>
            {roomOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full mt-1 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg z-30 overflow-hidden"
              >
                {ROOM_OPTIONS.map((opt) => (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => { onRoomTypeChange(opt.type); setRoomOpen(false); }}
                    className={[
                      "w-full px-4 py-3 text-base transition-colors text-left",
                      opt.type === roomType
                        ? "bg-[#0d7377]/8 text-[#0d7377] font-semibold"
                        : "text-gray-600 hover:bg-gray-50",
                    ].join(" ")}
                  >
                    {opt.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Coupon ── */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-sm text-gray-500">Have a coupon?</span>
            {!couponOpen && (
              <button
                type="button"
                onClick={() => setCouponOpen(true)}
                className="text-sm font-semibold text-[#0d7377] hover:underline"
              >
                Apply
              </button>
            )}
          </div>

          <AnimatePresence>
            {couponOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className="overflow-hidden"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => handleCouponInputChange(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                    placeholder="Enter code"
                    className={[
                      "flex-1 border rounded-xl px-4 py-2.5 text-base outline-none transition-colors",
                      couponError
                        ? "border-red-400 focus:border-red-500"
                        : couponApplied
                        ? "border-emerald-400 bg-emerald-50"
                        : "border-gray-200 focus:border-[#0d7377]",
                    ].join(" ")}
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={couponApplied}
                    className="bg-[#0d7377] hover:bg-[#0b6165] disabled:opacity-60 text-white text-sm font-semibold px-5 rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-xs text-red-500 mt-1.5">Invalid coupon code. Try again.</p>
                )}
                {couponApplied && (
                  <p className="text-xs text-emerald-600 font-medium mt-1.5">
                    🎉 {DISCOUNT_PCT}% off applied!
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Total price ── */}
        <div className="bg-gray-50 rounded-xl px-4 py-3">
          <p className="text-sm text-gray-500 mb-1.5">
            Total for {memberCount} {memberCount === 1 ? "person" : "people"}
          </p>

          {/* Location surcharges breakdown */}
          {locationSurcharge > 0 && (
            <div className="space-y-0.5 mb-2">
              {pickupSurcharge > 0 && (
                <p className="text-xs text-gray-400">
                  + {formatINR(pickupSurcharge * memberCount)} pickup from {pickupLabel}
                </p>
              )}
              {dropSurcharge > 0 && (
                <p className="text-xs text-gray-400">
                  + {formatINR(dropSurcharge * memberCount)} drop to {dropLabel}
                </p>
              )}
            </div>
          )}

          {/* Without coupon: single price line */}
          {!couponApplied && (
            <span className="text-2xl font-bold text-[#1a1a2e]">
              {formatINR(totalPrice)}
            </span>
          )}

          {/* With coupon: stacked layout — strikethrough above, new price + badge below */}
          <AnimatePresence>
            {couponApplied && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                className="flex flex-col gap-1"
              >
                {/* Strikethrough original */}
                <div className="relative inline-block self-start">
                  <span className="text-base font-medium text-gray-400">
                    {formatINR(totalPrice)}
                  </span>
                  <motion.div
                    className="absolute top-1/2 left-0 h-[2px] bg-red-400 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: "easeOut" }}
                  />
                </div>
                {/* New price + badge on same row */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-2xl font-bold text-[#0d7377]">
                    {formatINR(discountedTotal)}
                  </span>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                    {DISCOUNT_PCT}% OFF
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Book Now ── */}
        <AnimatePresence mode="wait">
          {bookingConfirmed ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold py-4 rounded-xl text-lg tracking-wide"
            >
              <CheckCircle className="w-5 h-5" />
              Booking Confirmed!
            </motion.div>
          ) : (
            <motion.button
              key="book"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
              type="button"
              onClick={handleBookNow}
              className="w-full bg-[#0d7377] hover:bg-[#0b6165] active:bg-[#095356] text-white font-bold py-4 rounded-xl transition-colors duration-200 text-lg tracking-wide"
            >
              Book Now
            </motion.button>
          )}
        </AnimatePresence>
        <p className="text-xs text-gray-400 text-center -mt-2 leading-relaxed">
          You can book multiple configurations — couple room, quad, etc.
        </p>

        <hr className="border-gray-100" />

        {/* ── Need help ── */}
        <div>
          <p className="text-base font-semibold text-[#1a1a2e] mb-0.5">Need help?</p>
          <p className="text-sm text-gray-500 mb-2">Contact our travel experts</p>
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 text-[#0d7377] text-sm font-medium hover:underline"
          >
            <Phone className="w-3.5 h-3.5" />
            +91 98765 43210
          </a>
        </div>

      </div>
    </div>
  );
}
