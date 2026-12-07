
import type { Metadata } from "next";
import Contact from "@/components/Contact/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Scalda Adhesives Pvt. Ltd. | Nashik, India",

  description:
    "Get in touch with Scalda Adhesives Pvt. Ltd., Nashik, Maharashtra. Contact us for HMPSA and hot melt adhesive product enquiries, product samples, technical support and business collaborations.",

  keywords: [
    "Contact Scalda Adhesives",
    "Scalda Adhesives Nashik",
    "Hot Melt Adhesive Manufacturer India",
    "HMPSA Manufacturer",
    "Hot Melt Adhesive Supplier",
    "Adhesive Company Maharashtra",
    "Adhesive Product Enquiry",
    "Industrial Adhesive Solutions",
  ],

  authors: [{ name: "Scalda Adhesives Pvt. Ltd." }],

  creator: "Scalda Adhesives Pvt. Ltd.",

  metadataBase: new URL("https://www.scaldaadhesives.com"),

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact Scalda Adhesives | Get in Touch",
    description:
      "Connect with Scalda Adhesives for hot melt adhesive solutions, product samples and technical collaboration.",
    url: "https://www.scaldaadhesives.com/contact",
    siteName: "Scalda Adhesives Pvt. Ltd.",
    images: [
      {
        url: "/images/scalda-facility.jpg",
        width: 1200,
        height: 630,
        alt: "Scalda Adhesives Manufacturing Facility",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Scalda Adhesives",
    description:
      "Connect with Scalda Adhesives Pvt. Ltd. for adhesive solutions and business enquiries.",
    images: ["/images/scalda-facility.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactPage() {
  return <Contact />;
}
