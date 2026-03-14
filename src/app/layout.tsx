import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
