import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedTripsSection } from "@/components/sections/FeaturedTripsSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";
import { getFeaturedTrips } from "@/lib/data/trips-db";
import { dbTripToTrip } from "@/lib/data/trip-mapper";

export const metadata: Metadata = {
  title: "Nomad Lanes — Your Journey, Your Story",
  description:
    "Discover curated travel experiences to the world's most remarkable destinations. Expert-guided trips, small groups, and unforgettable memories.",
  keywords: ["travel", "curated tours", "adventure travel", "luxury travel", "nomad lanes"],
  openGraph: {
    title: "Nomad Lanes — Your Journey, Your Story",
    description: "Curated travel experiences to destinations worldwide.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Nomad Lanes — Travel the world",
      },
    ],
  },
};

export default async function LandingPage() {
  const dbFeatured = await getFeaturedTrips();
  const featured = dbFeatured.map(dbTripToTrip);
  const tripsList = featured.filter((t) => t.category !== "Trek").slice(0, 3);
  const treksList = featured.filter((t) => t.category === "Trek").slice(0, 3);

  return (
    <>
      <HeroSection />
      <FeaturedTripsSection tripsList={tripsList} treksList={treksList} />
      <WhyUsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
