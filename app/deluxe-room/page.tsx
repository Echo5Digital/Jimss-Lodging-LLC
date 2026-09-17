import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import DeluxeRoomClient from "./DeluxeRoomClient";

export const metadata: Metadata = {
  title: "Deluxe Room | Affordable I-75 Hotel in Unadilla GA",
  description:
    "The Deluxe Room at Scottish Inns Unadilla, GA offers a renovated, spacious retreat with two double beds for families and travel companions. Budget-friendly comfort on the I-75 corridor.",
  alternates: {
    canonical: "/deluxe-room",
  },
};

const faqItems = [
  {
    question: "Is the Deluxe Room suitable for families?",
    answer:
      "Yes, the Deluxe Room at Scottish Inns Unadilla sleeps up to 4 guests across two double beds, making it well-suited for families or travel companions who need extra sleeping space during their overnight stay.",
  },
  {
    question: "How is the Deluxe Room different from the other room types?",
    answer:
      "The Deluxe Room features two double beds in a renovated, freshly updated room, sleeping up to 4 guests. It offers a more modern finish compared to the Basic Double Room, while the Luxury Room and Basic Single Room each feature a single king bed.",
  },
  {
    question: "Can I book the Deluxe Room online?",
    answer:
      "Yes, the Deluxe Room can be reserved through the Book Now page on this website by entering your preferred dates and checking availability.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/deluxe-room",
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

export default function DeluxeRoomPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Rooms & Rates", href: "/rooms-and-rates" },
          { label: "Deluxe Room", href: "/deluxe-room" },
        ]}
      />

      {/* Quick Answer Block */}
      <div
        style={{
          backgroundColor: "#222222",
          borderTop: "2px solid #C9A96E",
          borderBottom: "2px solid #C9A96E",
          fontFamily: "Jost, sans-serif",
        }}
        role="note"
        aria-label="Quick Answer"
      >
        <div className="max-w-6xl mx-auto px-4 py-5 md:px-6 md:py-6 flex gap-4 items-start">
          <div
            style={{
              backgroundColor: "#C9A96E",
              color: "#222222",
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              fontWeight: 700,
              padding: "0.3rem 0.65rem",
              borderRadius: "0.25rem",
              whiteSpace: "nowrap",
              marginTop: "2px",
              flexShrink: 0,
              fontFamily: "Jost, sans-serif",
              textTransform: "uppercase",
            }}
          >
            Quick Answer
          </div>
          <p
            style={{
              color: "#F8F5F0",
              fontSize: "0.9rem",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            The Deluxe Room at Scottish Inns in Unadilla, Georgia is a renovated,
            budget-friendly accommodation featuring two double beds and sleeping
            up to 4 guests, making it ideal for families, friends, or travel
            companions stopping along the I-75 corridor in middle Georgia.
            Operated by Jimss Lodging LLC, it provides comfortable and
            affordable lodging for overnight guests.
          </p>
        </div>
      </div>

      <DeluxeRoomClient faqItems={faqItems} />

      {/* Local Relevance Section */}
      <Section background="secondary" paddingSize="md" maxWidth="xl">
        <div className="text-center">
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontFamily: "Jost, sans-serif",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Serving Middle Georgia
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 600,
              marginBottom: "1rem",
              letterSpacing: "0.02em",
            }}
          >
            A Practical Stop on the I-75 Corridor
          </h2>
          <p
            style={{
              color: "rgba(248,245,240,0.8)",
              fontSize: "0.95rem",
              lineHeight: 1.75,
              maxWidth: "680px",
              margin: "0 auto",
              fontFamily: "Jost, sans-serif",
            }}
          >
            The Deluxe Room at Scottish Inns is a practical choice for families
            and groups traveling the I-75 corridor through Unadilla, Georgia,
            offering renovated, flexible sleeping arrangements for road-trip
            travelers making an overnight stop in middle Georgia.
          </p>
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.85rem",
              marginTop: "1rem",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Scottish Inns — Jimss Lodging LLC &bull; Unadilla, Georgia
          </p>
        </div>
      </Section>

      <VisitUs />
      <Footer />
    </>
  );
}
