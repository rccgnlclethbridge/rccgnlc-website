import type { Metadata } from "next";
import { cacheLife } from "next/cache";

const SUNDAY_RIDES: Metadata = {
  title: "Sunday Rides | RCCG New Life Chapel Lethbridge",
  description:
    "Book a complimentary Sunday ride to RCCG New Life Chapel (9:30 AM Service) in Lethbridge. Safe door-to-door transportation across the city.",
  openGraph: {
    title: "Sunday Rides | RCCG New Life Chapel Lethbridge",
    description:
      "Book a complimentary Sunday ride to RCCG New Life Chapel (9:30 AM Service) in Lethbridge.",
    url: "https://rccgnlc.ca/rides",
    siteName: "RCCG New Life Chapel",
    images: [
      {
        url: "/images/sunday-rides-cover.jpg",
        width: 1200,
        height: 675,
        alt: "Friendly volunteer offering Sunday church ride in Lethbridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunday Rides | RCCG New Life Chapel Lethbridge",
    description:
      "Book a complimentary Sunday ride to RCCG New Life Chapel in Lethbridge.",
    images: ["/images/sunday-rides-cover.jpg"],
  },
};

const CROSSOVER_TITLE = "Need a ride to Crossover?";
const CROSSOVER_DESCRIPTION =
  "Free pickup and a ride home for the No More Delay Crossover Service. Thursday, December 31, 9:30 PM, 234 13 Street North, Lethbridge.";

const CROSSOVER_RIDES: Metadata = {
  title: "Crossover Rides, Dec 31",
  description: CROSSOVER_DESCRIPTION,
  openGraph: {
    title: CROSSOVER_TITLE,
    description: CROSSOVER_DESCRIPTION,
    url: "https://rccgnlc.ca/rides",
    siteName: "RCCG New Life Chapel",
    images: [
      {
        url: "/images/crossover/share-flyer.jpg",
        width: 1200,
        height: 630,
        alt: "No More Delay. Crossover Service, Thursday, Dec 31, 9:30 PM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: CROSSOVER_TITLE,
    description: CROSSOVER_DESCRIPTION,
    images: ["/images/crossover/share-flyer.jpg"],
  },
};

/** When the Crossover ride form closes (Alberta stays on UTC-6). The Sunday cover comes back after this. */
const CROSSOVER_CLOSES = Date.parse("2027-01-01T01:00:00-06:00");

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 600, expire: 86400 });
  return Date.now() < CROSSOVER_CLOSES ? CROSSOVER_RIDES : SUNDAY_RIDES;
}

export default function RidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
