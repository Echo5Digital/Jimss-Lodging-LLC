import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import BasicDoubleRoomClient from "./BasicDoubleRoomClient";

export const metadata: Metadata = {
  title: "Basic Double Room | Budget I-75 Hotel in Unadilla GA",
  description:
    "The Basic Double Room at Scottish Inns Unadilla, GA offers two double beds at our most budget-friendly rate for travel companions on the I-75 corridor.",
  alternates: {
    canonical: "/basic-double-room",
  },
};

const faqItems = [
  {
    question: "Is the Basic Double Room suitable for two travelers?",
    answer:
      "Yes, the Basic Double Room at Scottish Inns Unadilla sleeps up to 2 guests across two double beds, making it a good option for two travel companions who each want their own bed.",
  },
  {
    question: "How is the Basic Double Room different from the Deluxe Room?",
    answer:
      "The Basic Double Room and Deluxe Room both feature two double beds, but the Basic Double Room is offered at Scottish Inns' most budget-friendly rate, while the Deluxe Room is a renovated room that sleeps up to 4 guests.",
  },
  {
    question: "Can I book the Basic Double Room online?",
    answer:
      "Yes, the Basic Double Room can be reserved through the Book Now page on this website by entering your preferred dates and checking availability.",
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
  url: "https://jimsslodging.com/basic-double-room",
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

export default function BasicDoubleRoomPage() {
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
          { label: "Basic Double Room", href: "/basic-double-room" },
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
            The Basic Double Room at Scottish Inns in Unadilla, Georgia is a 230
            sq. ft., 1-bedroom room with two double beds, sleeping up to 2
            guests. It is offered at Scottish Inns' most budget-friendly rate,
            making it a practical choice for travel companions stopping along
            the I-75 corridor in middle Georgia. Operated by Jimss Lodging LLC.
          </p>
        </div>
      </div>

      <BasicDoubleRoomClient faqItems={faqItems} />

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
            The Basic Double Room at Scottish Inns is a budget-friendly choice
            for travelers along the I-75 corridor through Unadilla, Georgia,
            offering two double beds for road-trip travelers making an
            overnight stop in middle Georgia.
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
