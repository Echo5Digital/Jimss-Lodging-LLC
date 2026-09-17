import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import RoadTripClient from "./RoadTripClient";

export const metadata: Metadata = {
  title: "I-75 Georgia Road Trip Guide — Best Stops & Stays",
  description:
    "Plan your I-75 Georgia road trip with our complete guide to top stops, driving distances, and the best overnight stay in Unadilla, GA — perfectly placed between Macon and Valdosta.",
  alternates: {
    canonical: "/i-75-road-trip-guide",
  },
};

const faqData = [
  {
    question: "Where is Unadilla, GA located on I-75?",
    answer:
      "Unadilla, Georgia is located along the I-75 corridor in Middle Georgia, positioned between Macon to the north and Cordele and Valdosta to the south, making it a convenient midpoint stop for long-distance travelers.",
  },
  {
    question: "Is Scottish Inns in Unadilla a good stop for I-75 road trippers?",
    answer:
      "Yes. Scottish Inns Unadilla, operated by Jimss Lodging LLC, is designed to serve budget-conscious road-trip travelers, families, and business travelers who need a convenient, affordable overnight stop along the I-75 corridor in Georgia.",
  },
  {
    question: "What cities are near Unadilla on I-75 in Georgia?",
    answer:
      "Unadilla is situated near several notable I-75 corridor cities in Georgia, including Perry to the north and Cordele to the south, with Macon and Valdosta further along the route in each direction.",
  },
  {
    question: "What types of travelers does Scottish Inns Unadilla cater to?",
    answer:
      "Scottish Inns Unadilla caters to road-trip travelers on I-75, budget-conscious leisure and business travelers, and families and couples looking for a comfortable, affordable overnight stop in Georgia.",
  },
  {
    question: "How can I book a room at Scottish Inns Unadilla for my I-75 road trip?",
    answer:
      "You can book a room directly through the Scottish Inns Unadilla website using the online booking widget, which allows you to check availability, select dates, and confirm your stay for your I-75 journey.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "I-75 Georgia Road Trip Guide — Best Stops & Stays",
  description:
    "Plan your I-75 Georgia road trip with our complete guide to top stops, driving distances, and the best overnight stay in Unadilla, GA — perfectly placed between Macon and Valdosta.",
  author: {
    "@type": "Organization",
    name: "Jimss Lodging LLC",
  },
  publisher: {
    "@type": "Organization",
    name: "Scottish Inns — Jimss Lodging LLC",
  },
  about: {
    "@type": "Place",
    name: "Unadilla, Georgia",
    description: "A strategic midpoint on I-75 between Macon and Valdosta, Georgia.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/i-75-road-trip-guide",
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

export default function I75RoadTripGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
              { label: "I-75 Road Trip Guide", href: "/i-75-road-trip-guide" },
            ]}
          />
        </div>
        <RoadTripClient faqData={faqData} />
      </div>
      <VisitUs />
      <Footer />
    </>
  );
}