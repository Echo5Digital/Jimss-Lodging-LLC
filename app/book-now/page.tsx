import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import BookNowClient from "./BookNowClient";

export const metadata: Metadata = {
  title: "Book Your Stay | Scottish Inns Unadilla Georgia",
  description:
    "Reserve your room at Scottish Inns in Unadilla, GA. Check availability, choose your dates, and book a King or Double room on the I-75 corridor today.",
  alternates: {
    canonical: "/book-now",
  },
};

const faqData = [
  {
    question: "What room types can I book at Scottish Inns Unadilla?",
    answer:
      "Scottish Inns Unadilla offers King rooms and Double rooms. Both options are available to select during the booking process on this page.",
  },
  {
    question: "Can I check availability before booking?",
    answer:
      "Yes, the booking widget on this page allows you to enter your check-in and check-out dates along with your guest count to check real-time availability.",
  },
  {
    question: "Is it better to book directly with Scottish Inns?",
    answer:
      "Booking directly through the Scottish Inns website ensures you are communicating reservation details directly with Jimss Lodging LLC for your stay in Unadilla, Georgia.",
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
  url: "https://jimsslodging.com/book-now",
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

export default function BookNowPage() {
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
          { label: "Book Now", href: "/book-now" },
        ]}
      />

      {/* Quick Answer Block */}
      <div
        style={{
          backgroundColor: "#222222",
          borderBottom: "2px solid #C9A96E",
          fontFamily: "Jost, sans-serif",
        }}
        role="note"
        aria-label="Quick Answer"
      >
        <div className="max-w-6xl mx-auto px-4 py-4 md:px-6">
          <div className="flex items-start gap-3">
            <span
              style={{
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontSize: "0.6rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                padding: "0.2rem 0.6rem",
                borderRadius: "0.25rem",
                whiteSpace: "nowrap",
                marginTop: "2px",
                flexShrink: 0,
              }}
            >
              QUICK ANSWER
            </span>
            <p
              style={{
                color: "#F8F5F0",
                fontSize: "0.875rem",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Book a room at Scottish Inns — Jimss Lodging LLC in Unadilla,
              Georgia directly through the availability checker on this page.
              Choose from King or Double room options and confirm your dates for
              an affordable, convenient overnight stay on the I-75 corridor in
              middle Georgia.
            </p>
          </div>
        </div>
      </div>

      <BookNowClient faqData={faqData} />

      <VisitUs />
      <Footer />
    </>
  );
}