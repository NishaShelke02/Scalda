import type { Metadata } from "next";
import Quality from "@/components/Quality/Quality";

const SITE_URL = "https://www.scaldaadhesives.com";
const PAGE_URL = `${SITE_URL}/quality-testing`;

const title = "Quality & Testing | ISO 9001:2015 Adhesives | Scalda";
const description =
  "ISO 9001:2015 certified (TÜV Rheinland). Scalda tests every HMPSA and HMA batch for peel, tack, shear, SAFT, viscosity and temperature resistance in its Nashik lab.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "adhesive quality control",
    "ISO 9001:2015 adhesive manufacturer",
    "HMPSA testing",
    "peel strength loop tack shear SAFT",
    "hot melt adhesive testing laboratory",
    "batch to batch consistency adhesive",
    "adhesive manufacturer Nashik",
    "Scalda Adhesives",
  ],
  alternates: { canonical: "/quality-testing" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Scalda Adhesives Pvt. Ltd.",
    title,
    description,
    locale: "en_IN",
    images: [
      {
        url: "/images/scalda-lab.jpg",
        width: 1200,
        height: 630,
        alt: "Scalda Adhesives quality control laboratory in Nashik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/scalda-lab.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Scalda Adhesives Pvt. Ltd.",
      url: SITE_URL,
      logo: `${SITE_URL}/images/scalda-logo.png`,
      email: "info@scaldaadhesives.com",
      foundingDate: "2022",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Archit Zodiac Apt, Flat No. C-901, Gangapur Road, Anandwalli Shiwar",
        addressLocality: "Nashik",
        addressRegion: "Maharashtra",
        postalCode: "422013",
        addressCountry: "IN",
      },
      sameAs: ["https://www.linkedin.com/company/scalda-adhesives"],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: title,
      description,
      inLanguage: "en-IN",
      about: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Quality & Testing", item: PAGE_URL },
      ],
    },
  ],
};

export default function QualityTestingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Quality />
    </>
  );
}