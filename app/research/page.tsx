import type { Metadata } from "next";
import Research from "@/components/Research/Research";

const SITE_URL = "https://www.scaldaadhesives.com";
const PAGE_URL = `${SITE_URL}/research`;

const title = "Research & Development | HMPSA & HMA Adhesives | Scalda";
const description =
  "Scalda Adhesives' in-house R&D lab in Nashik develops custom HMPSA and HMA formulations, tested for peel, tack, shear and temperature resistance before dispatch.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "HMPSA research and development",
    "hot melt adhesive R&D",
    "hot melt pressure sensitive adhesive",
    "custom adhesive formulation",
    "adhesive testing laboratory",
    "peel strength loop tack shear testing",
    "SIS SBS SEBS APAO adhesives",
    "low VOC adhesives",
    "adhesive manufacturer Nashik",
    "Scalda Adhesives",
  ],
  alternates: {
    canonical: "/research",
  },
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
        alt: "Scalda Adhesives R&D and quality control laboratory in Nashik",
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
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      description:
        "Research-driven manufacturer of Hot Melt Pressure Sensitive Adhesives (HMPSA) and Hot Melt Adhesives (HMA).",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Archit Zodiac Apt, Flat No. C-901, Gangapur Road, Anandwalli Shiwar",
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
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: `${SITE_URL}/images/scalda-lab.jpg`,
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Scalda Adhesives",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Research & Development",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function ResearchPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Research />
    </>
  );
}