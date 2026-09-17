import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import LuxuryRoomClient from "./LuxuryRoomClient";

export const metadata: Metadata = {
  title: "Luxury Room, 1 King Bed | Scottish Inns Unadilla GA I-75 Hotel",
  description:
    "Book the Luxury Room with 1 King Bed at Scottish Inns in Unadilla, GA — a renovated, comfortable option for couples, solo travelers, and business guests along I-75 in Georgia.",
  alternates: {
    canonical: "/luxury-room",
  },
};

const faqData = [
  {
    question: "Who is the Luxury Room, 1 King Bed best suited for?",
    answer:
      "The Luxury Room with 1 King Bed sleeps up to 3 guests and is well-suited for solo travelers, couples, or business guests looking for a renovated, comfortable space during an overnight stop along I-75 in Georgia.",
  },
  {
    question: "What is included in the Luxury Room, 1 King Bed?",
    answer:
      "The Luxury Room includes 1 king bed, a private bathroom with a shower/bathtub combination, air conditioning and heating, a 36-inch TV with cable channels, free Wi-Fi, bed sheets and towels, and daily housekeeping.",
  },
  {
    question: "How do I book the Luxury Room at Scottish Inns Unadilla?",
    answer:
      "You can book the Luxury Room, 1 King Bed directly through the Book Now page on this website by selecting your dates and checking availability.",
  },
];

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

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/luxury-room",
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

export default function LuxuryRoomPage() {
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
          { label: "Luxury Room, 1 King Bed", href: "/luxury-room" },
        ]}
      />

      {/* Quick Answer Block */}
      <Section background="white" paddingSize="sm" maxWidth="xl">
        <div
          style={{
            borderLeft: "4px solid #C9A96E",
            backgroundColor: "#F8F5F0",
            borderRadius: "0.25rem",
            padding: "1.25rem 1.5rem",
          }}
        >
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C9A96E",
              fontWeight: 600,
              marginBottom: "0.5rem",
            }}
          >
            Quick Answer
          </p>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "0.95rem",
              color: "#222222",
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            The Luxury Room, 1 King Bed at Scottish Inns in Unadilla, Georgia is a renovated 1-bedroom room that sleeps up to 3 guests, featuring one king bed and a private bathroom. It is ideal for solo travelers, couples, and business guests seeking a comfortable, updated overnight stay on the I-75 corridor in middle Georgia. It is offered by Jimss Lodging LLC as part of their budget-friendly lodging options.
          </p>
        </div>
      </Section>

      {/* All interactive / visual sections */}
      <LuxuryRoomClient faqData={faqData} />

      {/* Local Relevance Section */}
      <Section background="secondary" paddingSize="md" maxWidth="xl" centered>
        <p
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C9A96E",
            fontWeight: 600,
            marginBottom: "0.75rem",
          }}
        >
          Serving I-75 Travelers
        </p>
        <h2
          style={{
            fontFamily: "var(--font-gilda-display), serif",
            fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
            fontWeight: 600,
            color: "#F8F5F0",
            letterSpacing: "0.03em",
            marginBottom: "1rem",
          }}
        >
          Unadilla, Georgia — Your Rest Stop on I-75
        </h2>
        <p
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: "0.95rem",
            color: "rgba(248,245,240,0.8)",
            lineHeight: 1.8,
            maxWidth: "640px",
            margin: "0 auto",
          }}
        >
          The Luxury Room at Scottish Inns serves travelers along the I-75 corridor in Unadilla, Georgia, providing a restful, renovated stop for those driving through middle Georgia between Macon and Valdosta.
        </p>
        <address
          style={{
            fontStyle: "normal",
            marginTop: "1.25rem",
            color: "#C9A96E",
            fontFamily: "Jost, sans-serif",
            fontSize: "0.88rem",
            letterSpacing: "0.06em",
          }}
        >
          Unadilla, Georgia
        </address>
      </Section>

      <VisitUs />
      <Footer />
    </>
  );
}
