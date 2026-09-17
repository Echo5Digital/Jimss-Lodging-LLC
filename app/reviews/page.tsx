import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReviewsClient from "./ReviewsClient";

export const metadata: Metadata = {
  title: "Guest Reviews | Scottish Inns Unadilla Georgia",
  description:
    "Read real guest reviews of Scottish Inns in Unadilla, GA. See what road-trip travelers and overnight guests say about comfort, value, and convenience on I-75.",
  alternates: {
    canonical: "/reviews",
  },
};

const realReviews = [
  {
    author: "Veronica Michael",
    text: "We were broken down on the highway about two miles south of the hotel... Alan was such a gentleman, very patient (especially with my 3 rugrats!), very hospitable, and helpful! I am so pleased with the room — the renovations have been turning out beautifully. The beds are so comfortable, the room very clean and tidy, AMAZING AC!!! 10 out of 10 ABSOLUTELY staying here again!",
  },
  {
    author: "Liezl Camacho",
    text: "I found this place through Expedia and I'm so glad I did. The room is so clean. The gentleman who runs the place is friendly, professional and accommodating. The room I reserved wasn't available, however I was given a free upgrade and I am very grateful. Definitely worth the stay!",
  },
  {
    author: "Billy Poindexter",
    text: "Booked a room for the Angel City Bike Rally. Great experience — the manager Allen is on top of everything. We were in one of the newly remodeled rooms, everything was clean, and the bed was comfortable for an affordable price.",
  },
  {
    author: "Doug Martin",
    text: "I got in late and rang the doorbell and the Manager instantly opened the door. The room was completely remodeled and very clean. I'm glad and enjoyed the stay. I will definitely stay again.",
  },
  {
    author: "Jeffery Street",
    text: "It was very nice, I actually enjoyed the hospitality especially for a last minute stay — they really helped me.",
  },
  {
    author: "Beverly",
    text: "The man that runs the motel was awesome and very cool with awesome tattoos! The room was very nice and comfy and clean.",
  },
];

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/reviews",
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
    reviewCount: String(realReviews.length),
  },
  review: realReviews.map((r) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: r.author,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
    reviewBody: r.text,
  })),
};

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusinessSchema) }}
      />
      <Header />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Reviews", href: "/reviews" },
        ]}
      />

      {/* Quick Answer Block */}
      <div
        role="note"
        aria-label="Quick Answer"
        style={{
          backgroundColor: "#222222",
          borderLeft: "4px solid #C9A96E",
          fontFamily: "Jost, sans-serif",
        }}
        className="w-full px-4 py-5"
      >
        <div className="max-w-6xl mx-auto">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-1"
            style={{ color: "#C9A96E" }}
          >
            Quick Answer
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#F8F5F0" }}>
            Scottish Inns — Jimss Lodging LLC in Unadilla, Georgia welcomes
            guest reviews that reflect traveler experiences along the I-75
            corridor. The reviews page highlights feedback on comfort, value,
            cleanliness, and location to help prospective guests make informed
            booking decisions.
          </p>
        </div>
      </div>

      <ReviewsClient />

      {/* Local Relevance Section */}
      <Section background="secondary" paddingSize="md" maxWidth="xl">
        <div className="text-center">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Serving the I-75 Corridor
          </p>
          <h2
            className="text-2xl md:text-3xl font-semibold mb-4"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              letterSpacing: "0.03em",
            }}
          >
            Trusted by Travelers Passing Through Unadilla, Georgia
          </h2>
          <p
            className="text-sm leading-relaxed max-w-2xl mx-auto"
            style={{ color: "rgba(248,245,240,0.8)", fontFamily: "Jost, sans-serif" }}
          >
            Travelers passing through Unadilla, Georgia on I-75 often rely on
            peer reviews when choosing a quick overnight stop. The Scottish Inns
            reviews page helps I-75 road-trip travelers and budget-conscious
            guests evaluate the property before committing to a stay in the I-75
            service corridor.
          </p>
          <address
            className="not-italic mt-4 text-sm"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Unadilla, Georgia — I-75 Corridor
          </address>
        </div>
      </Section>

      <VisitUs />
      <Footer />
    </>
  );
}