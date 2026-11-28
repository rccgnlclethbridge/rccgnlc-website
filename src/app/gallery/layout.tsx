import type { Metadata } from "next";
import { churchInfo } from "@/data/churchData";

export const metadata: Metadata = {
  title: `Worship Gallery & Instagram Reels – ${churchInfo.name}`,
  description:
    "Browse Sunday worship photography and Instagram video highlights from RCCG New Life Chapel Lethbridge.",
  openGraph: {
    title: `Gallery & Worship Reels | ${churchInfo.shortName} Lethbridge`,
    description:
      "Worship highlights, sermon recaps, and community fellowship photos from RCCG New Life Chapel Lethbridge.",
    url: "https://rccgnlc.ca/gallery",
    siteName: churchInfo.shortName,
    images: [
      {
        url: "/images/hero-giving.jpeg",
        width: 1200,
        height: 675,
        alt: "Choir leading worship at RCCG New Life Chapel Lethbridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Gallery & Worship Reels | ${churchInfo.shortName} Lethbridge`,
    description:
      "Worship highlights and community photos from RCCG New Life Chapel Lethbridge.",
    images: ["/images/hero-giving.jpeg"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
