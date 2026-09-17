import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import UnadillaGaClient from "./UnadillaGaClient";

export const metadata: Metadata = {
  title: "Hotels in Unadilla, GA | I-75 Overnight Stop",
  description:
    "Planning a stop in Unadilla, Georgia? Scottish Inns offers affordable, comfortable lodging right on the I-75 corridor — perfect between Macon and Valdosta.",
  alternates: {
    canonical: "/unadilla-ga",
  },
};

const faqData = [
  {
    question: "Where is Unadilla, Georgia located on I-75?",
    answer:
      "Unadilla, Georgia sits along the I-75 corridor in middle Georgia, roughly between Macon to the north and Valdosta to the south, making it a well-placed overnight stop for long-distance highway travelers.",
  },
  {
    question: "Is there a hotel in Unadilla, GA?",
    answer:
      "Yes, Scottish Inns — Jimss Lodging LLC is a hotel located in Unadilla, Georgia offering King and Double rooms for road-trip travelers, families, and budget-conscious guests on I-75.",
  },
  {
    question: "What is there to do near Unadilla, Georgia?",
    answer:
      "Unadilla, GA is primarily a convenient travel hub on I-75. The area is close to several Georgia cities and serves travelers who need a reliable, affordable overnight stop in middle Georgia.",
  },
  {
    question: "How far is Unadilla, GA from Macon and Valdosta?",
    answer:
      "Unadilla, Georgia is located along the I-75 corridor between Macon and Valdosta. Exact driving distances are shown in the Nearby Cities section of this page.",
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
  url: "https://jimsslodging.com/unadilla-ga",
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

export default function UnadillaGaPage() {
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
          { label: "Unadilla, GA", href: "/unadilla-ga" },
        ]}
      />

      {/* Quick Answer Block */}
      <div
        style={{
          backgroundColor: "#222222",
          borderTop: "3px solid #C9A96E",
          borderBottom: "3px solid #C9A96E",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 py-6 md:px-8">
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#F8F5F0",
              fontSize: "0.95rem",
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            <span
              style={{
                color: "#C9A96E",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontSize: "0.7rem",
                marginRight: "0.75rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              Quick Answer:
            </span>
            Unadilla, Georgia is a small town conveniently located along the I-75 corridor in middle Georgia, making it a popular overnight stop for road-trip travelers heading between Macon and Valdosta. Scottish Inns — Jimss Lodging LLC offers budget-friendly lodging in Unadilla, GA for families, couples, and business travelers seeking an affordable I-75 rest stop.
          </p>
        </div>
      </div>

      <UnadillaGaClient faqData={faqData} />

      {/* Local Relevance / Serving Area */}
      <Section background="secondary" paddingSize="md">
        <div className="text-center">
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#C9A96E",
              fontSize: "0.68rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Our Location
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 600,
              letterSpacing: "0.03em",
              marginBottom: "1rem",
            }}
          >
            Serving Unadilla, Georgia & the I-75 Corridor
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.8)",
              fontSize: "0.95rem",
              lineHeight: 1.75,
              maxWidth: "680px",
              margin: "0 auto",
            }}
          >
            As a property physically located in{" "}
            <strong style={{ color: "#C9A96E" }}>Unadilla, Georgia</strong>{" "}
            along the I-75 service corridor, Scottish Inns — Jimss Lodging LLC
            is directly relevant to travelers searching for lodging in Unadilla,
            GA. We serve the surrounding middle Georgia service area and welcome
            all road-trip travelers, families, and business guests.
          </p>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.65)",
              fontSize: "0.85rem",
              marginTop: "1rem",
            }}
          >
            <strong style={{ color: "#C9A96E" }}>Address:</strong> Unadilla, Georgia
          </p>
        </div>
      </Section>

      <VisitUs />
      <Footer />
    </>
  );
}