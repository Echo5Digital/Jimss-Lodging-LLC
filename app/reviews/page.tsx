import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReviewsClient from "./ReviewsClient";

export const metadata: Metadata = {
  title: "Guest Reviews | Scottish Inns Unadilla Georgia",
  description:
    "Read real guest reviews of Scottish Inns in Unadilla, GA. See what road-trip travelers and overnight guests say about comfort, value, and convenience on I-75.",
  alternates: {
    canonical: "/reviews",
  },
};

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/reviews",
  telephone: "+1-478-783-0000",
  email: "jimsslodging@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1062 Pine St",
    addressLocality: "Unadilla",
    addressRegion: "GA",
    postalCode: "31091",
    addressCountry: "US",
  },
  areaServed: "I-75 corridor, Unadilla, Georgia",
};

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusinessSchema) }}
      />
      <Header />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Reviews", href: "/reviews" },
        ]}
      />

      {/* Quick Answer Block */}
      <div
        role="note"
        aria-label="Quick Answer"
        style={{
          backgroundColor: "#2D4A35",
          borderLeft: "4px solid #C9A96E",
          fontFamily: "Jost, sans-serif",
        }}
        className="w-full px-4 py-5"
      >
        <div className="max-w-6xl mx-auto">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-1"
            style={{ color: "#C9A96E" }}
          >
            Quick Answer
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#F5F0E8" }}>
            Scottish Inns — Jimss Lodging LLC in Unadilla, Georgia welcomes
            guest reviews that reflect traveler experiences along the I-75
            corridor. The reviews page highlights feedback on comfort, value,
            cleanliness, and location to help prospective guests make informed
            booking decisions.
          </p>
        </div>
      </div>

      <ReviewsClient />

      {/* Local Relevance Section */}
      <Section background="secondary" paddingSize="md" maxWidth="xl">
        <div className="text-center">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Serving the I-75 Corridor
          </p>
          <h2
            className="text-2xl md:text-3xl font-semibold mb-4"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#F5F0E8",
              letterSpacing: "0.03em",
            }}
          >
            Trusted by Travelers Passing Through Unadilla, Georgia
          </h2>
          <p
            className="text-sm leading-relaxed max-w-2xl mx-auto"
            style={{ color: "rgba(245,240,232,0.8)", fontFamily: "Jost, sans-serif" }}
          >
            Travelers passing through Unadilla, Georgia on I-75 often rely on
            peer reviews when choosing a quick overnight stop. The Scottish Inns
            reviews page helps I-75 road-trip travelers and budget-conscious
            guests evaluate the property before committing to a stay in the I-75
            service corridor.
          </p>
          <address
            className="not-italic mt-4 text-sm"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Unadilla, Georgia — I-75 Corridor
          </address>
        </div>
      </Section>

      <Footer />
    </>
  );
}