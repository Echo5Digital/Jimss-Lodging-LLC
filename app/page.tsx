import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
      "Scottish Inns Unadilla offers King Rooms and Double Rooms to accommodate solo travelers, couples, and families.",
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header
        transparentOverlay
        className={barlowCondensed.variable}
        navFontFamily="var(--font-barlow-condensed), sans-serif"
      />
      <main>
        <HomeClient faqData={faqData} />
      </main>
      <Footer address="Unadilla, GA 31091" />
    </>
  );
}