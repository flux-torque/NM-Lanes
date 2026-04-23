import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTripBySlug, getAllTripSlugs } from "@/lib/data/trips-db";
import { dbTripToTrip } from "@/lib/data/trip-mapper";
import { TripHero } from "@/components/sections/TripHero";
import { TripDetailClient } from "@/components/sections/TripDetailClient";
import { RelatedTrips } from "@/components/sections/RelatedTrips";
import { StickyBookingBar } from "@/components/common/StickyBookingBar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllTripSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dbTrip = await getTripBySlug(slug);

  if (!dbTrip) {
    return { title: "Trip Not Found | Nomad Lanes" };
  }

  const trip = dbTripToTrip(dbTrip);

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
  const dbTrip = await getTripBySlug(slug);

  if (!dbTrip) {
    notFound();
  }

  const trip = dbTripToTrip(dbTrip);

  return (
    <main className="bg-white">
      <TripHero trip={trip} />

      <div className="w-full px-[6%] py-10">
        <TripDetailClient trip={trip} />
      </div>

      {dbTrip.map_lat && dbTrip.map_lng && (
        <section className="w-full px-[6%] pb-10">
          <h2
            className="text-2xl font-semibold text-[#1a1a2e] mb-5"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Location
          </h2>
          <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm" style={{ height: "340px" }}>
            <iframe
              src={`https://maps.google.com/maps?q=${dbTrip.map_lat},${dbTrip.map_lng}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map showing location of ${trip.title}`}
            />
          </div>
        </section>
      )}

      <section className="bg-[#f9f5f0] py-14">
        <div className="w-full px-[6%]">
          <RelatedTrips trip={trip} />
        </div>
      </section>

      <StickyBookingBar trip={trip} />
    </main>
  );
}
