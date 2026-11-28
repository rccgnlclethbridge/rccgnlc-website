import type { Metadata } from "next";
import { churchInfo } from "@/data/churchData";

export const metadata: Metadata = {
  title: `Giving & Stewardship – ${churchInfo.name}`,
  description:
    "Give securely via Interac e-Transfer, cheque, or in person to support ministry, missions, and the weekly Food Pantry at RCCG New Life Chapel Lethbridge (CRA #768310716RR0001).",
  openGraph: {
    title: `Ways to Give | ${churchInfo.shortName} Lethbridge`,
    description:
      "Partner with RCCG New Life Chapel Lethbridge through generous giving. Official Canadian charitable tax receipts issued annually.",
    url: "https://rccgnlc.ca/giving",
    siteName: churchInfo.shortName,
    images: [
      {
        url: "/images/giving-cover.jpg",
        width: 1200,
        height: 675,
        alt: "Giving and stewardship at RCCG New Life Chapel Lethbridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Ways to Give | ${churchInfo.shortName} Lethbridge`,
    description:
      "Give via Interac e-Transfer, cheque, or in person with annual CRA charitable tax receipts.",
    images: ["/images/giving-cover.jpg"],
  },
};

export default function GivingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
