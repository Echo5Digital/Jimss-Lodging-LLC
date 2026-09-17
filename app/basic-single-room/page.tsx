import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import BasicSingleRoomClient from "./BasicSingleRoomClient";

export const metadata: Metadata = {
  title: "Basic Single Room | Budget I-75 Hotel in Unadilla GA",
  description:
    "Book the Basic Single Room at Scottish Inns in Unadilla, GA — an affordable 1 King Bed room for solo travelers and couples stopping along I-75 in Georgia.",
  alternates: {
    canonical: "/basic-single-room",
  },
};

const faqData = [
  {
    question: "Who is the Basic Single Room best suited for?",
    answer:
      "The Basic Single Room sleeps up to 2 guests and is well-suited for solo travelers or couples looking for a straightforward, affordable place to sleep during an overnight stop along I-75 in Georgia.",
  },
  {
    question: "What is included in the Basic Single Room?",
    answer:
      "The Basic Single Room includes 1 king bed, a private bathroom with a shower/bathtub combination, air conditioning and heating, a 36-inch TV with cable channels, free Wi-Fi, a coffee/tea maker, free bottled water, bed sheets and towels, and daily housekeeping.",
  },
  {
    question: "How do I book the Basic Single Room at Scottish Inns Unadilla?",
    answer:
      "You can book the Basic Single Room directly through the Book Now page on this website by selecting your dates and checking availability.",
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
  url: "https://jimsslodging.com/basic-single-room",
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

export default function BasicSingleRoomPage() {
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
          { label: "Basic Single Room", href: "/basic-single-room" },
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
            The Basic Single Room at Scottish Inns in Unadilla, Georgia is a 230
            sq. ft., 1-bedroom room that sleeps up to 2 guests, featuring one
            king bed and a private bathroom. It is Scottish Inns' most
            budget-friendly room type, ideal for solo travelers or couples
            making a quick overnight stop on the I-75 corridor in middle
            Georgia. It is offered by Jimss Lodging LLC.
          </p>
        </div>
      </Section>

      <BasicSingleRoomClient faqData={faqData} />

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
          The Basic Single Room at Scottish Inns serves budget-conscious
          travelers along the I-75 corridor in Unadilla, Georgia, providing a
          simple, affordable stop for those driving through middle Georgia
          between Macon and Valdosta.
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
