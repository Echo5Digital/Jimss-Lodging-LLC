import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import RoomsAndRatesClient from "./RoomsAndRatesClient";

export const metadata: Metadata = {
  title: "Rooms & Rates | Scottish Inns Unadilla Georgia",
  description:
    "Explore the Luxury Room, Deluxe Room, Basic Single Room, and Basic Double Room at Scottish Inns in Unadilla, GA. Affordable rates for I-75 road-trip travelers, families, and business guests in middle Georgia.",
  alternates: {
    canonical: "/rooms-and-rates",
  },
};

const faqData = [
  {
    question: "What room types are available at Scottish Inns Unadilla?",
    answer:
      "Scottish Inns Unadilla offers four room types: the Luxury Room (1 King Bed), Deluxe Room, Basic Single Room, and Basic Double Room, to suit solo travelers, couples, and families.",
  },
  {
    question: "Are rates at Scottish Inns Unadilla budget-friendly?",
    answer:
      "Yes, Scottish Inns is designed to provide affordable rates for budget-conscious travelers along the I-75 corridor in Georgia.",
  },
  {
    question: "Can I check room availability before booking?",
    answer:
      "Yes, you can check availability using the booking widget on the website by entering your check-in and check-out dates and number of guests.",
  },
];

const collectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Rooms & Rates | Scottish Inns Unadilla Georgia",
  description:
    "Explore King and Double rooms at Scottish Inns in Unadilla, GA. Affordable rates for I-75 road-trip travelers, families, and business guests in middle Georgia.",
  url: "https://jimsslodging.com/rooms-and-rates",
  provider: {
    "@type": "LodgingBusiness",
    name: "Scottish Inns — Jimss Lodging LLC",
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
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function RoomsAndRatesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      <div className="bg-[#F8F5F0]">
        <div className="max-w-6xl mx-auto px-4 pt-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Rooms & Rates", href: "/rooms-and-rates" },
            ]}
          />
        </div>

        {/* Quick Answer Block */}
        <Section paddingSize="sm" maxWidth="xl">
          <div
            className="rounded-[0.25rem] border-l-4 px-6 py-5"
            style={{
              borderLeftColor: "#C9A96E",
              backgroundColor: "rgba(201,169,110,0.08)",
            }}
            role="note"
            aria-label="Quick Answer"
          >
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-2"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Quick Answer
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "#222222", fontFamily: "Jost, sans-serif" }}
            >
              Scottish Inns in Unadilla, Georgia offers four room types — the Luxury Room (1 King Bed), Deluxe Room, Basic Single Room, and Basic Double Room — at budget-friendly rates suited for road-trip travelers, families, and business guests along the I-75 corridor. Every room category is designed for comfortable overnight stays with straightforward, transparent pricing.
            </p>
          </div>
        </Section>

        <RoomsAndRatesClient faqData={faqData} />

        {/* Local Relevance Section */}
        <Section background="secondary" paddingSize="md" maxWidth="xl">
          <div className="text-center">
            <p
              className="text-xs uppercase tracking-widest mb-3"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Serving the I-75 Corridor
            </p>
            <h2
              className="text-2xl md:text-3xl font-semibold mb-4"
              style={{ fontFamily: "var(--font-gilda-display), serif", color: "#F8F5F0" }}
            >
              Rooms Designed for Middle Georgia Travelers
            </h2>
            <p
              className="max-w-2xl mx-auto text-sm leading-relaxed"
              style={{ color: "rgba(248,245,240,0.8)", fontFamily: "Jost, sans-serif" }}
            >
              Scottish Inns' room offerings are specifically priced and configured to serve the I-75 travel corridor in{" "}
              <strong style={{ color: "#C9A96E" }}>Unadilla, Georgia</strong>, catering to the steady flow of overnight guests passing through middle Georgia between Macon and Valdosta.
            </p>
            <address
              className="not-italic mt-4 text-sm"
              style={{ color: "rgba(248,245,240,0.6)", fontFamily: "Jost, sans-serif" }}
            >
              Unadilla, Georgia — I-75 Corridor, Middle Georgia
            </address>
          </div>
        </Section>
      </div>

      <VisitUs />
      <Footer />
    </>
  );
}