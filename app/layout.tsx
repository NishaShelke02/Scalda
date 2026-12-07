
import type { Metadata } from "next";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import "./globals.css";




export const metadata: Metadata = {
  metadataBase: new URL("https://scaldaadhesives.com"),

  title: {
    default: "Scalda Adhesives | Industrial Adhesive Manufacturer in India",
    template: "%s | Scalda Adhesives",
  },

  description:
    "Scalda Adhesives Pvt. Ltd. offers HMPSA and hot melt adhesive solutions for hygiene, packaging, tapes, labels and industrial applications in India.",

  keywords: [
    "Scalda Adhesives",
    "industrial adhesive manufacturer India",
    "HMPSA manufacturer",
    "hot melt pressure sensitive adhesive",
    "hot melt adhesives",
    "industrial adhesives",
    "adhesive solutions",
  ],

  openGraph: {
    title: "Scalda Adhesives | Industrial Adhesive Solutions",
    description:
      "Explore HMPSA and hot melt adhesive solutions from Scalda Adhesives Pvt. Ltd.",
    url: "https://scaldaadhesives.com",
    siteName: "Scalda Adhesives",
    type: "website",
    images: ["/images/scalda-logo.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
