import type { Metadata } from "next";
import { churchInfo } from "@/data/churchData";

export const metadata: Metadata = {
  title: `Watch Sermons & Livestream – ${churchInfo.name}`,
  description:
    "Watch Sunday worship messages, mid-week Bible studies, and special services from RCCG New Life Chapel Lethbridge.",
  openGraph: {
    title: `Sermons & Livestream | ${churchInfo.shortName} Lethbridge`,
    description:
      "Listen to recent Sunday sermons and Wednesday Digging Deep teachings from RCCG New Life Chapel Lethbridge.",
    url: "https://rccgnlc.ca/sermons",
    siteName: churchInfo.shortName,
    images: [
      {
        url: "/images/hero-home.jpg",
        width: 1200,
        height: 675,
        alt: "Teaching the Word at RCCG New Life Chapel Lethbridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Sermons & Livestream | ${churchInfo.shortName} Lethbridge`,
    description:
      "Watch recent Sunday messages and Bible studies from RCCG New Life Chapel Lethbridge.",
    images: ["/images/hero-home.jpg"],
  },
};

export default function SermonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
