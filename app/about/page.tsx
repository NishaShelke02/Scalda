
import type { Metadata } from "next";
import About from "@/components/About/About";

export const metadata: Metadata = {
  title: "About Scalda Adhesives | HMPSA & HMA Manufacturer",
  description:
    "Discover Scalda Adhesives Pvt. Ltd., a Nashik-based manufacturer specialising in Hot Melt Pressure Sensitive Adhesives and Hot Melt Adhesives, with in-house R&D and quality testing.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Scalda Adhesives Pvt. Ltd.",
    description:
      "Engineering Bonds. Enabling Industries. Discover our adhesive expertise, R&D capabilities and industry applications.",
    url: "https://www.scaldaadhesives.com/about",
    type: "website",
  },
};

export default function AboutPage() {
  return <About />;
}
