import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTripBySlug, getAllTrips } from "@/lib/data/trips";
import { TripHero } from "@/components/sections/TripHero";
import { TripOverview } from "@/components/sections/TripOverview";
import { TripItinerary } from "@/components/sections/TripItinerary";
import { TripSidebar } from "@/components/sections/TripSidebar";
import { RelatedTrips } from "@/components/sections/RelatedTrips";
import { StickyBookingBar } from "@/components/common/StickyBookingBar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const trips = getAllTrips();
  return trips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip) {
    return { title: "Trip Not Found | Nomad Lanes" };
  }

  return {
    title: `${trip.title} | Nomad Lanes`,
    description: trip.shortDescription,
    openGraph: {
      title: `${trip.title} | Nomad Lanes`,
      description: trip.shortDescription,
      images: [{ url: trip.image, alt: trip.title }],
    },
  };
}

export default async function TripDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip) {
    notFound();
  }

  return (
    <main className="bg-white">
      <TripHero trip={trip} />

      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
        {/* Main content */}
        <div className="min-w-0">
          <TripOverview trip={trip} />
          <div className="mt-10">
            <TripItinerary trip={trip} />
          </div>
        </div>

        {/* Sidebar */}
        <aside>
          <TripSidebar trip={trip} />
        </aside>
      </div>

      {/* Related trips — full width sand background */}
      <section className="bg-[#f9f5f0] py-14">
        <div className="max-w-6xl mx-auto px-4">
          <RelatedTrips trip={trip} />
        </div>
      </section>

      {/* Sticky booking bar — mobile only */}
      <StickyBookingBar trip={trip} />
    </main>
  );
}
