import type { Metadata } from "next";
import { churchInfo } from "@/data/churchData";

export const metadata: Metadata = {
  title: `Contact Us & Plan a Visit – ${churchInfo.name}`,
  description:
    "Plan your Sunday visit, send a message, submit a confidential prayer request, share a testimony, or request pastoral counselling at RCCG New Life Chapel Lethbridge (234 13 St N).",
  openGraph: {
    title: `Connect & Plan a Visit | ${churchInfo.shortName} Lethbridge`,
    description:
      "Plan your first Sunday visit, request prayer, or reach our Care Team at 234 13 Street North, Lethbridge.",
    url: "https://rccgnlc.ca/contact",
    siteName: churchInfo.shortName,
    images: [
      {
        url: "/images/hero-contact.jpeg",
        width: 1200,
        height: 675,
        alt: "Welcoming faces at RCCG New Life Chapel Lethbridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Connect & Plan a Visit | ${churchInfo.shortName} Lethbridge`,
    description:
      "Plan a Sunday visit, request prayer, or connect with RCCG New Life Chapel Lethbridge.",
    images: ["/images/hero-contact.jpeg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
