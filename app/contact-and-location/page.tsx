import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactAndLocationClient from "./ContactAndLocationClient";
import Link from "next/link";
import { MapPin, Navigation, Compass, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Directions | Scottish Inns in Unadilla, GA",
  description:
    "Find Scottish Inns on I-75 in Unadilla, Georgia. Get directions, view our map, and contact us for reservations or questions about your upcoming stay.",
  alternates: {
    canonical: "/contact-and-location",
  },
};

const faqData = [
  {
    question: "Where is Scottish Inns located in Unadilla, Georgia?",
    answer:
      "Scottish Inns — Jimss Lodging LLC is located in Unadilla, Georgia, conveniently positioned along the I-75 corridor between Macon and Valdosta for easy access by road-trip travelers.",
  },
  {
    question: "How do I get to Scottish Inns from I-75?",
    answer:
      "Driving directions from I-75 to the Unadilla, Georgia property are provided on this page, including the relevant I-75 exit and local turn-by-turn guidance.",
  },
  {
    question: "How can I contact Scottish Inns Unadilla before my stay?",
    answer:
      "You can reach the property using the contact form on this page. Additional contact details, if available, are listed in the Contact Information section.",
  },
];

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact & Directions | Scottish Inns in Unadilla, GA",
  description:
    "Find Scottish Inns on I-75 in Unadilla, Georgia. Get directions, view our map, and contact us for reservations or questions about your upcoming stay.",
  url: "https://jimsslodging.com/contact-and-location",
  mainEntity: {
    "@type": "LodgingBusiness",
    name: "Scottish Inns — Jimss Lodging LLC",
    legalName: "Jimss Lodging LLC",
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
  },
};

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

const nearbyLandmarks = [
  {
    city: "Macon, GA",
    distance: "~45 miles north",
    note: "Major city and regional hub along I-75 North",
  },
  {
    city: "Perry, GA",
    distance: "~20 miles north",
    note: "Home of the Georgia National Fair, just up I-75",
  },
  {
    city: "Cordele, GA",
    distance: "~25 miles south",
    note: "Known as the 'Watermelon Capital of the World' on I-75 South",
  },
  {
    city: "Valdosta, GA",
    distance: "~100 miles south",
    note: "Gateway city near the Georgia–Florida border on I-75",
  },
];

export default function ContactAndLocationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      <div className="bg-[#F5F0E8]">
        <div className="max-w-6xl mx-auto px-4 pt-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact & Location", href: "/contact-and-location" },
            ]}
          />
        </div>

        {/* ── HERO ── */}
        <section
          className="relative overflow-hidden"
          style={{ backgroundColor: "#2D4A35" }}
          aria-labelledby="contact-hero-heading"
        >
          <img
            src="https://images.pexels.com/photos/7008308/pexels-photo-7008308.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="I-75 highway through middle Georgia at sunrise"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(45,74,53,0.85) 0%, rgba(28,28,28,0.5) 100%)",
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 md:py-28 text-center">
            <p
              className="uppercase tracking-widest text-xs mb-4"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif", letterSpacing: "0.2em" }}
            >
              Scottish Inns · Unadilla, Georgia
            </p>
            <h1
              id="contact-hero-heading"
              className="font-semibold leading-tight mb-6"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(2.2rem, 6vw, 3.8rem)",
                color: "#F5F0E8",
                letterSpacing: "0.03em",
              }}
            >
              Contact &amp; Find Us
            </h1>
            <p
              className="max-w-2xl mx-auto leading-relaxed"
              style={{
                fontFamily: "Jost, sans-serif",
                fontSize: "1.05rem",
                color: "rgba(245,240,232,0.85)",
              }}
            >
              Our team is ready to assist with reservations, directions, and any
              questions about your upcoming stay on I-75 in Unadilla, Georgia.
            </p>
            <div
              className="flex items-center justify-center gap-3 mt-8"
              aria-hidden="true"
            >
              <span
                className="block h-px w-12"
                style={{ backgroundColor: "#C9A96E", opacity: 0.7 }}
              />
              <MapPin size={18} color="#C9A96E" />
              <span
                className="block h-px w-12"
                style={{ backgroundColor: "#C9A96E", opacity: 0.7 }}
              />
            </div>
          </div>
          {/* bottom gold line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)",
              opacity: 0.6,
            }}
            aria-hidden="true"
          />
        </section>

        {/* ── QUICK ANSWER ── */}
        <Section background="white" paddingSize="sm" maxWidth="xl">
          <div
            className="rounded flex flex-col md:flex-row items-start gap-4 px-6 py-5"
            style={{
              backgroundColor: "#F5F0E8",
              borderLeft: "4px solid #C9A96E",
              borderRadius: "0.25rem",
            }}
            role="note"
            aria-label="Quick Answer"
          >
            <div className="flex-shrink-0 mt-0.5">
              <Compass size={22} color="#C9A96E" />
            </div>
            <div>
              <p
                className="uppercase tracking-widest text-xs font-semibold mb-1"
                style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
              >
                Quick Answer
              </p>
              <p
                className="leading-relaxed"
                style={{
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.93rem",
                  color: "#1C1C1C",
                }}
              >
                Scottish Inns — Jimss Lodging LLC is located in Unadilla,
                Georgia along the I-75 corridor, offering a convenient overnight
                stop for road-trip travelers between Macon and Valdosta. Use the
                map, driving directions, and contact form on this page to plan
                your visit or reach the property with any questions.
              </p>
            </div>
          </div>
        </Section>

        {/* ── LOCATION OVERVIEW ── */}
        <Section background="default" paddingSize="md" maxWidth="xl" withDivider>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p
                className="uppercase tracking-widest text-xs font-semibold mb-3"
                style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
              >
                Our Location
              </p>
              <h2
                className="font-semibold leading-tight mb-5"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                  color: "#2D4A35",
                }}
              >
                Strategically Positioned on I-75 in Middle Georgia
              </h2>
              <p
                className="leading-relaxed mb-4"
                style={{
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.95rem",
                  color: "#1C1C1C",
                }}
              >
                Scottish Inns sits in Unadilla, Georgia — a classic I-75
                corridor town in the heart of middle Georgia. Whether you're
                heading north toward Macon and Atlanta or south toward Cordele
                and Valdosta, Unadilla offers a well-placed rest stop that puts
                you back on the road refreshed.
              </p>
              <p
                className="leading-relaxed"
                style={{
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.95rem",
                  color: "#1C1C1C",
                }}
              >
                The property is easily accessible from I-75, with clear signage
                and a straightforward route from the interstate exit into town.
                No complicated navigation — just a simple turn off the highway
                and you've arrived.
              </p>
            </div>
            <div className="relative rounded overflow-hidden shadow-lg" style={{ borderRadius: "0.25rem" }}>
              <img
                src="https://images.pexels.com/photos/35285706/pexels-photo-35285706.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Main street in Unadilla, Georgia — a welcoming small southern town along I-75"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-5 py-4"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(45,74,53,0.9) 0%, transparent 100%)",
                }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: "#F5F0E8", fontFamily: "Jost, sans-serif" }}
                >
                  <MapPin size={13} className="inline mr-1" color="#C9A96E" />
                  Unadilla, Georgia · I-75 Corridor
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── SERVING THE I-75 CORRIDOR (Local Relevance) ── */}
        <Section
          background="secondary"
          paddingSize="md"
          maxWidth="xl"
          centered
        >
          <p
            className="uppercase tracking-widest text-xs font-semibold mb-3"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Serving Travelers
          </p>
          <h2
            className="font-semibold mb-5"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              color: "#F5F0E8",
            }}
          >
            Serving the I-75 Corridor Through Unadilla, Georgia
          </h2>
          <p
            className="max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "0.95rem",
              color: "rgba(245,240,232,0.85)",
            }}
          >
            Scottish Inns makes it easy for guests arriving via I-75 to navigate
            to the property and reach the team with pre-arrival questions. Our
            contact and location page is designed to give northbound and
            southbound travelers everything they need to find us quickly and stay
            confidently.
          </p>
          {/* NAP — real text, not image */}
          <address
            className="not-italic mt-6 inline-flex items-center gap-2 text-sm"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            <MapPin size={16} />
            <span>Scottish Inns — Jimss Lodging LLC · Unadilla, Georgia</span>
          </address>
        </Section>

        {/* ── GOOGLE MAPS EMBED ── */}
        <Section background="white" paddingSize="md" maxWidth="2xl">
          <div className="text-center mb-8">
            <p
              className="uppercase tracking-widest text-xs font-semibold mb-2"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Interactive Map
            </p>
            <h2
              className="font-semibold"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                color: "#2D4A35",
              }}
            >
              Find Us on the Map
            </h2>
          </div>
          <div
            className="w-full overflow-hidden shadow-lg"
            style={{ borderRadius: "0.25rem", border: "2px solid #C9A96E" }}
          >
            <iframe
              title="Scottish Inns Unadilla GA location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13428.123456789!2d-83.7376!3d32.2593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f12c2f2c2f2c2f%3A0x0!2sUnadilla%2C%20GA%2031091!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="420"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Google Map showing Scottish Inns location in Unadilla, Georgia along I-75"
            />
          </div>
          <div className="text-center mt-4">
            <a
              href="https://www.google.com/maps/search/Scottish+Inns+Unadilla+GA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
              style={{
                color: "#2D4A35",
                fontFamily: "Jost, sans-serif",
                textDecoration: "underline",
                textDecorationColor: "#C9A96E",
              }}
              aria-label="Open Scottish Inns Unadilla GA in Google Maps (opens in new tab)"
            >
              <ExternalLink size={14} />
              Open in Google Maps
            </a>
          </div>
        </Section>

        {/* ── CONTACT INFORMATION BLOCK ── */}
        <Section background="default" paddingSize="md" maxWidth="xl" withDivider>
          <div className="text-center mb-10">
            <p
              className="uppercase tracking-widest text-xs font-semibold mb-2"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Get in Touch
            </p>
            <h2
              className="font-semibold"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                color: "#2D4A35",
              }}
            >
              Contact Information
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-stretch">
            {/* Address card */}
            <div
              className="flex-1 flex flex-col items-center text-center px-8 py-8 shadow"
              style={{
                backgroundColor: "#fff",
                borderRadius: "0.25rem",
                borderTop: "3px solid #C9A96E",
                maxWidth: "340px",
                margin: "0 auto",
              }}
            >
              <div
                className="flex items-center justify-center w-12 h-12 mb-4"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderRadius: "0.25rem",
                }}
              >
                <MapPin size={22} color="#C9A96E" />
              </div>
              <h3
                className="font-semibold mb-2"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "1.3rem",
                  color: "#2D4A35",
                }}
              >
                Our Address
              </h3>
              {/* NAP address as real crawlable text */}
              <address
                className="not-italic text-sm leading-relaxed"
                style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
              >
                Scottish Inns — Jimss Lodging LLC
                <br />
                1062 Pine St
                <br />
                Unadilla, GA 31091
              </address>
              <a
                href="https://www.google.com/maps/search/Scottish+Inns+Unadilla+GA"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold transition-colors"
                style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
                aria-label="Get directions to Scottish Inns Unadilla GA via Google Maps (opens in new tab)"
              >
                <Navigation size={13} />
                Get Directions
              </a>
            </div>

            {/* Location context card */}
            <div
              className="flex-1 flex flex-col items-center text-center px-8 py-8 shadow"
              style={{
                backgroundColor: "#fff",
                borderRadius: "0.25rem",
                borderTop: "3px solid #2D4A35",
                maxWidth: "340px",
                margin: "0 auto",
              }}
            >
              <div
                className="flex items-center justify-center w-12 h-12 mb-4"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderRadius: "0.25rem",
                }}
              >
                <Compass size={22} color="#2D4A35" />
              </div>
              <h3
                className="font-semibold mb-2"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "1.3rem",
                  color: "#2D4A35",
                }}
              >
                Service Area
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
              >
                I-75 Corridor · Unadilla, Georgia
                <br />
                Between Macon &amp; Valdosta
              </p>
              <p
                className="mt-3 text-xs leading-relaxed"
                style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
              >
                Ideal overnight stop for I-75 road-trip travelers heading north
                or south through middle Georgia.
              </p>
            </div>
          </div>
        </Section>

        {/* ── CONTACT FORM ── */}
        <Section background="white" paddingSize="md" maxWidth="xl">
          <div className="text-center mb-10">
            <p
              className="uppercase tracking-widest text-xs font-semibold mb-2"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Send a Message
            </p>
            <h2
              className="font-semibold"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                color: "#2D4A35",
              }}
            >
              Inquire About Your Stay
            </h2>
            <p
              className="mt-3 max-w-lg mx-auto text-sm leading-relaxed"
              style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
            >
              Have questions about reservations, amenities, or policies? Fill out
              the form below and we'll get back to you promptly.
            </p>
          </div>
          <ContactAndLocationClient />
        </Section>

        {/* ── DRIVING DIRECTIONS ── */}
        <Section background="default" paddingSize="md" maxWidth="xl" withDivider>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p
                className="uppercase tracking-widest text-xs font-semibold mb-3"
                style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
              >
                Getting Here
              </p>
              <h2
                className="font-semibold mb-6"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                  color: "#2D4A35",
                }}
              >
                Driving Directions from I-75
              </h2>

              {/* Northbound */}
              <div className="mb-7">
                <h3
                  className="font-semibold mb-3 text-sm uppercase tracking-wider"
                  style={{ color: "#2D4A35", fontFamily: "Jost, sans-serif" }}
                >
                  From the South (Valdosta / Cordele)
                </h3>
                <ol className="space-y-3">
                  {[
                    "Travel north on I-75 toward Macon.",
                    "Take the Unadilla exit (Exit 121) off I-75.",
                    "At the end of the ramp, follow local signage toward downtown Unadilla.",
                    "Scottish Inns will be visible along the main road near the interstate exit.",
                  ].map((step, i) => (
                    <li
                      key={i}
                      className="flex gap-3 items-start text-sm leading-relaxed"
                      style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
                    >
                      <span
                        className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-xs font-bold rounded-full"
                        style={{
                          backgroundColor: "#C9A96E",
                          color: "#1C1C1C",
                          fontFamily: "Jost, sans-serif",
                        }}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Southbound */}
              <div>
                <h3
                  className="font-semibold mb-3 text-sm uppercase tracking-wider"
                  style={{ color: "#2D4A35", fontFamily: "Jost, sans-serif" }}
                >
                  From the North (Macon / Perry)
                </h3>
                <ol className="space-y-3">
                  {[
                    "Travel south on I-75 from Macon or Perry.",
                    "Take the Unadilla exit (Exit 121) off I-75.",
                    "Follow the exit ramp and local signage into Unadilla.",
                    "Scottish Inns is conveniently located near the exit for easy access.",
                  ].map((step, i) => (
                    <li
                      key={i}
                      className="flex gap-3 items-start text-sm leading-relaxed"
                      style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
                    >
                      <span
                        className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-xs font-bold rounded-full"
                        style={{
                          backgroundColor: "#2D4A35",
                          color: "#F5F0E8",
                          fontFamily: "Jost, sans-serif",
                        }}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Directions image */}
            <div
              className="relative rounded overflow-hidden shadow-md"
              style={{ borderRadius: "0.25rem" }}
            >
              <img
                src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="I-75 exit sign in Georgia guiding travelers toward Unadilla"
                className="w-full h-72 md:h-96 object-cover"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-6"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(45,74,53,0.88) 0%, transparent 60%)",
                }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: "#F5F0E8", fontFamily: "Jost, sans-serif" }}
                >
                  Easy I-75 access in Unadilla, Georgia
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
                >
                  Exit 121 · Unadilla, GA 31091
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── NEARBY LANDMARKS ── */}
        <Section background="secondary" paddingSize="md" maxWidth="xl">
          <div className="text-center mb-10">
            <p
              className="uppercase tracking-widest text-xs font-semibold mb-2"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              I-75 Corridor Reference
            </p>
            <h2
              className="font-semibold mb-3"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                color: "#F5F0E8",
              }}
            >
              Nearby Cities &amp; Landmarks
            </h2>
            <p
              className="max-w-xl mx-auto text-sm leading-relaxed"
              style={{ color: "rgba(245,240,232,0.8)", fontFamily: "Jost, sans-serif" }}
            >
              Unadilla sits at the heart of Georgia's I-75 route. Here are key
              reference points to help orient you on your road trip.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {nearbyLandmarks.map((landmark) => (
              <div
                key={landmark.city}
                className="flex flex-col px-6 py-6"
                style={{
                  backgroundColor: "rgba(245,240,232,0.07)",
                  border: "1px solid rgba(201,169,110,0.25)",
                  borderRadius: "0.25rem",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={15} color="#C9A96E" aria-hidden="true" />
                  <h3
                    className="font-semibold text-sm"
                    style={{ color: "#F5F0E8", fontFamily: "Jost, sans-serif" }}
                  >
                    {landmark.city}
                  </h3>
                </div>
                <p
                  className="text-xs font-medium mb-2"
                  style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
                >
                  {landmark.distance}
                </p>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "rgba(245,240,232,0.7)", fontFamily: "Jost, sans-serif" }}
                >
                  {landmark.note}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── FAQ ── */}
        <Section background="white" paddingSize="md" maxWidth="xl">
          <div className="text-center mb-10">
            <p
              className="uppercase tracking-widest text-xs font-semibold mb-2"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Common Questions
            </p>
            <h2
              className="font-semibold"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                color: "#2D4A35",
              }}
            >
              Frequently Asked Questions
            </h2>
          </div>
          <dl className="max-w-2xl mx-auto space-y-6">
            {faqData.map((item, i) => (
              <div
                key={i}
                className="px-6 py-6"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderRadius: "0.25rem",
                  borderLeft: "3px solid #C9A96E",
                }}
              >
                <dt
                  className="font-semibold mb-2"
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1.2rem",
                    color: "#2D4A35",
                  }}
                >
                  {item.question}
                </dt>
                <dd
                  className="text-sm leading-relaxed"
                  style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
                >
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ── BOOK NOW CTA ── */}
        <Section background="default" paddingSize="lg" maxWidth="xl" centered withDivider>
          <div
            className="relative overflow-hidden rounded px-8 py-14 md:py-20"
            style={{ backgroundColor: "#2D4A35", borderRadius: "0.25rem" }}
          >
            <img
              src="https://images.pexels.com/photos/10660270/pexels-photo-10660270.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Comfortable hotel room at Scottish Inns in Unadilla, Georgia"
              className="absolute inset-0 w-full h-full object-cover opacity-15"
              aria-hidden="true"
            />
            {/* Gold accent line top */}
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ backgroundColor: "#C9A96E" }}
              aria-hidden="true"
            />
            <div className="relative z-10 text-center">
              <p
                className="uppercase tracking-widest text-xs font-semibold mb-3"
                style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
              >
                Ready to Stay?
              </p>
              <h2
                className="font-semibold mb-5"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(1.8rem, 5vw, 3rem)",
                  color: "#F5F0E8",
                }}
              >
                Reserve Your Room Tonight
              </h2>
              <p
                className="max-w-lg mx-auto mb-8 leading-relaxed"
                style={{
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.95rem",
                  color: "rgba(245,240,232,0.82)",
                }}
              >
                You know where we are — now make it official. Book your stay at
                Scottish Inns in Unadilla, Georgia and enjoy a comfortable,
                convenient stop along your I-75 journey.
              </p>
              <Link
                href="/book-now"
                className="inline-block uppercase tracking-widest text-xs font-bold px-10 py-4 transition-all duration-200"
                style={{
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  borderRadius: "0.25rem",
                  fontFamily: "Jost, sans-serif",
                  letterSpacing: "0.2em",
                  boxShadow: "0 4px 16px rgba(201,169,110,0.4), 0 2px 4px rgba(0,0,0,0.2)",
                  textDecoration: "none",
                }}
              >
                Book Now
              </Link>
              <p
                className="mt-6 text-xs"
                style={{
                  color: "rgba(245,240,232,0.5)",
                  fontFamily: "Jost, sans-serif",
                }}
              >
                Or use the contact form above to send us a question first.
              </p>
            </div>
            {/* Gold accent line bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-1"
              style={{ backgroundColor: "#C9A96E", opacity: 0.5 }}
              aria-hidden="true"
            />
          </div>
        </Section>
      </div>

      <Footer />
    </>
  );
}