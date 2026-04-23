import type { Metadata } from "next";
import { Inter, Playfair_Display, Dancing_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Nomad Lanes — Your Journey, Your Story",
  description:
    "Nomad Lanes is a full-service travel company offering curated experiences, bespoke itineraries, and unforgettable journeys to destinations worldwide.",
  keywords: ["travel", "tours", "destinations", "nomad lanes", "adventure", "luxury travel"],
  openGraph: {
    title: "Nomad Lanes — Your Journey, Your Story",
    description: "Curated travel experiences to destinations worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} ${dancing.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
