import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import HomeClient from "./HomeClient";
import { barlowCondensed } from "./homeFonts";

export const metadata: Metadata = {
  title: "Scottish Inns Unadilla GA | I-75 Hotel Stop",
  description:
    "Scottish Inns in Unadilla, Georgia offers affordable, comfortable rooms right off I-75. The ideal overnight stop between Macon and Valdosta for road-trip travelers.",
  alternates: {
    canonical: "/",
  },
};

const faqData = [
  {
    question: "Where is Scottish Inns located in Georgia?",
    answer:
      "Scottish Inns — Jimss Lodging LLC is located in Unadilla, Georgia, along the I-75 corridor, making it a convenient stop between Macon and Valdosta.",
  },
  {
    question: "Is Scottish Inns Unadilla a budget-friendly hotel?",
    answer:
      "Yes, Scottish Inns in Unadilla is designed to offer affordable rates for budget-conscious leisure travelers, business travelers, and families on road trips along I-75.",
  },
  {
    question: "What types of rooms does Scottish Inns offer?",
    answer:
      "Scottish Inns Unadilla offers four room types — the Luxury Room (1 King Bed), Deluxe Room, Basic Single Room, and Basic Double Room — to accommodate solo travelers, couples, and families.",
  },
];

const faqJsonLd = {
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
  url: "https://jimsslodging.com",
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
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "6",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header
        transparentOverlay
        className={barlowCondensed.variable}
        navFontFamily="var(--font-gilda-display), serif"
      />
      <main>
        <HomeClient faqData={faqData} />
      </main>
      <VisitUs />
      <Footer address="1062 Pine St, Unadilla, GA 31091" />
    </>
  );
}