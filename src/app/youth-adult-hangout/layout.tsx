import type { Metadata } from "next";
import { churchInfo } from "@/data/churchData";

export const metadata: Metadata = {
  title: `Young Adult Hangout & Community – ${churchInfo.name}`,
  description:
    "Photos and fellowship highlights from Young Adult Hangouts and campus ministry at RCCG New Life Chapel Lethbridge.",
  openGraph: {
    title: `Young Adult Hangout | ${churchInfo.shortName} Lethbridge`,
    description:
      "Students and young adults growing together in faith, friendship, and community in Lethbridge.",
    url: "https://rccgnlc.ca/youth-adult-hangout",
    siteName: churchInfo.shortName,
    images: [
      {
        url: "/images/hilltop-youth-cover.jpg",
        width: 1200,
        height: 675,
        alt: "Young adults fellowshipping in Lethbridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Young Adult Hangout | ${churchInfo.shortName} Lethbridge`,
    description:
      "Fellowship highlights for students and young adults in Lethbridge.",
    images: ["/images/hilltop-youth-cover.jpg"],
  },
};

export default function YouthAdultHangoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
