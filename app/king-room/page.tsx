import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import KingRoomClient from "./KingRoomClient";

export const metadata: Metadata = {
  title: "King Room | Scottish Inns Unadilla GA I-75 Hotel",
  description:
    "Book the King Room at Scottish Inns in Unadilla, GA — a comfortable, affordable option for couples, solo travelers, and business guests along I-75 in Georgia.",
  alternates: {
    canonical: "/king-room",
  },
};

const faqData = [
  {
    question: "Who is the King Room best suited for?",
    answer:
      "The King Room is well-suited for solo travelers, couples, or business guests looking for a comfortable, private space during an overnight stop along I-75 in Georgia.",
  },
  {
    question: "How do I book the King Room at Scottish Inns Unadilla?",
    answer:
      "You can book the King Room directly through the Book Now page on this website by selecting your dates and checking availability.",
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

export default function KingRoomPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "King Room", href: "/king-room" },
        ]}
      />

      {/* Quick Answer Block */}
      <Section background="white" paddingSize="sm" maxWidth="xl">
        <div
          style={{
            borderLeft: "4px solid #C9A96E",
            backgroundColor: "#F5F0E8",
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
              color: "#1C1C1C",
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            The King Room at Scottish Inns in Unadilla, Georgia features a king-size bed and is ideal for solo travelers, couples, and business guests seeking a comfortable and affordable overnight stay on the I-75 corridor in middle Georgia. It is offered by Jimss Lodging LLC as part of their budget-friendly lodging options.
          </p>
        </div>
      </Section>

      {/* All interactive / visual sections */}
      <KingRoomClient faqData={faqData} />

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
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
            fontWeight: 600,
            color: "#F5F0E8",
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
            color: "rgba(245,240,232,0.8)",
            lineHeight: 1.8,
            maxWidth: "640px",
            margin: "0 auto",
          }}
        >
          The King Room at Scottish Inns serves travelers along the I-75 corridor in Unadilla, Georgia, providing a restful stop for those driving through middle Georgia between Macon and Valdosta.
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

      <Footer />
    </>
  );
}