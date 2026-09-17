import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import {
  Wifi,
  Car,
  Tv,
  Wind,
  Coffee,
  Bath,
  Phone,
  ShieldCheck,
  Zap,
  Thermometer,
  BedDouble,
  Layers,
  CheckCircle2,
  MapPin,
  Navigation,
  Moon,
  Luggage,
  ParkingSquare,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Hotel Amenities | Scottish Inns Unadilla Georgia",
  description:
    "Discover the amenities at Scottish Inns in Unadilla, GA. Comfortable, practical features for I-75 road-trip travelers, families, and overnight guests in middle Georgia.",
  alternates: {
    canonical: "/amenities",
  },
};

const faqData = [
  {
    question: "What amenities are available at Scottish Inns Unadilla?",
    answer:
      "Scottish Inns in Unadilla, GA offers a range of property and in-room amenities suited for road-trip travelers and overnight guests. Details are listed on the Amenities page.",
  },
  {
    question: "Is parking available at Scottish Inns Unadilla?",
    answer:
      "Scottish Inns is positioned for convenient access off I-75, and property-level amenities including parking are featured on the Amenities page. Specific details are outlined there.",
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

const propertyAmenities = [
  { icon: ParkingSquare, label: "Free On-Site Parking" },
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: ShieldCheck, label: "24-Hour Front Desk" },
  { icon: Navigation, label: "Easy I-75 Access" },
  { icon: Luggage, label: "Ground-Floor Rooms Available" },
  { icon: MapPin, label: "Central Middle Georgia Location" },
];

const inRoomAmenities = [
  { icon: Tv, label: "Flat-Screen TV" },
  { icon: Wind, label: "Air Conditioning & Heat" },
  { icon: Coffee, label: "Coffee Maker" },
  { icon: Bath, label: "Private Bathroom" },
  { icon: Thermometer, label: "In-Room Climate Control" },
  { icon: Zap, label: "USB & Standard Outlets" },
  { icon: Phone, label: "In-Room Phone" },
  { icon: Layers, label: "Fresh Linens & Towels" },
];

const kingAmenities = [
  "1 King Bed",
  "36-Inch TV with Cable",
  "Free Wi-Fi",
  "Air Conditioning & Heating",
  "Private Bathroom, Shower/Tub Combo",
  "Fresh Bed Sheets & Towels",
  "Daily Housekeeping",
  "Sleeps Up to 3",
];

const doubleAmenities = [
  "2 Double Beds",
  "36-Inch TV with Cable",
  "Free Wi-Fi",
  "Air Conditioning & Heating",
  "Private Bathroom, Shower/Tub Combo",
  "Fresh Bed Sheets & Towels",
  "Daily Housekeeping",
  "Sleeps Up to 4",
];

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Amenities", href: "/amenities" },
];

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/amenities",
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

export default function AmenitiesPage() {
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
      <Breadcrumbs items={breadcrumbItems} />

      {/* Quick Answer Block */}
      <div
        style={{ backgroundColor: "#2D4A35" }}
        className="w-full"
        role="note"
        aria-label="Quick answer about Scottish Inns amenities"
      >
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-5 flex gap-4 items-start">
          <div className="flex-shrink-0 mt-0.5">
            <CheckCircle2 size={20} color="#C9A96E" strokeWidth={1.8} />
          </div>
          <div>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#F5F0E8",
                fontSize: "0.88rem",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              <span
                style={{
                  color: "#C9A96E",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontSize: "0.7rem",
                  marginRight: "0.5rem",
                }}
              >
                Quick Answer:
              </span>
              Scottish Inns in Unadilla, Georgia provides a range of amenities
              designed for road-trip travelers, families, and business guests
              staying along the I-75 corridor in middle Georgia. The property,
              operated by Jimss Lodging LLC, offers in-room and property-wide
              conveniences focused on comfort, accessibility, and value for
              budget-conscious overnight guests.
            </p>
          </div>
        </div>
      </div>

      {/* Page Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#1C1C1C" }}>
        <img
          src="https://images.pexels.com/photos/32418082/pexels-photo-32418082.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Comfortable room interior at Scottish Inns, Unadilla, Georgia"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(45,74,53,0.6) 0%, rgba(28,28,28,0.5) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 py-20 md:py-32 text-center">
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#C9A96E",
              letterSpacing: "0.25em",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            Scottish Inns · Unadilla, Georgia
          </p>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#F5F0E8",
              fontSize: "clamp(2.4rem, 6vw, 4rem)",
              fontWeight: 600,
              letterSpacing: "0.03em",
              lineHeight: 1.15,
              marginBottom: "1.25rem",
            }}
          >
            Thoughtfully Curated Amenities
          </h1>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(245,240,232,0.8)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Every feature at Scottish Inns has been selected with the road-trip
            traveler in mind — practical, comfortable, and designed to make your
            overnight stay along the I-75 corridor genuinely restorative.
          </p>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)",
            opacity: 0.5,
          }}
          aria-hidden="true"
        />
      </section>

      {/* Full Amenities Grid */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="text-center mb-12">
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#C9A96E",
              letterSpacing: "0.22em",
              fontSize: "0.68rem",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            What We Offer
          </p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              marginBottom: "1rem",
            }}
          >
            Full Amenities Overview
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#5a5a5a",
              fontSize: "0.95rem",
              lineHeight: 1.8,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            From property-wide conveniences to in-room essentials, here is
            everything available to guests at Scottish Inns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Property Amenities */}
          <div>
            <div
              className="mb-6 pb-4"
              style={{ borderBottom: "2px solid #C9A96E" }}
            >
              <h3
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  color: "#2D4A35",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  margin: 0,
                }}
              >
                Property Amenities
              </h3>
            </div>
            <ul className="space-y-4" role="list">
              {propertyAmenities.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span
                    style={{
                      backgroundColor: "#F5F0E8",
                      border: "1px solid rgba(201,169,110,0.3)",
                      borderRadius: "0.25rem",
                      width: "2.5rem",
                      height: "2.5rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={18} color="#C9A96E" strokeWidth={1.6} />
                  </span>
                  <span
                    style={{
                      fontFamily: "Jost, sans-serif",
                      color: "#1C1C1C",
                      fontSize: "0.95rem",
                      fontWeight: 400,
                    }}
                  >
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* In-Room Amenities */}
          <div>
            <div
              className="mb-6 pb-4"
              style={{ borderBottom: "2px solid #C9A96E" }}
            >
              <h3
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  color: "#2D4A35",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  margin: 0,
                }}
              >
                In-Room Amenities
              </h3>
            </div>
            <ul className="space-y-4" role="list">
              {inRoomAmenities.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span
                    style={{
                      backgroundColor: "#F5F0E8",
                      border: "1px solid rgba(201,169,110,0.3)",
                      borderRadius: "0.25rem",
                      width: "2.5rem",
                      height: "2.5rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={18} color="#C9A96E" strokeWidth={1.6} />
                  </span>
                  <span
                    style={{
                      fontFamily: "Jost, sans-serif",
                      color: "#1C1C1C",
                      fontSize: "0.95rem",
                      fontWeight: 400,
                    }}
                  >
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Traveler Comfort Highlight */}
      <Section background="secondary" paddingSize="lg" maxWidth="xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative rounded-sm overflow-hidden" style={{ minHeight: "340px" }}>
            <img
              src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Convenient highway access at Scottish Inns for I-75 road-trip travelers in Unadilla, Georgia"
              className="w-full h-full object-cover absolute inset-0"
              style={{ minHeight: "340px" }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "rgba(45,74,53,0.25)" }}
              aria-hidden="true"
            />
          </div>
          <div>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#C9A96E",
                letterSpacing: "0.22em",
                fontSize: "0.68rem",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "0.875rem",
              }}
            >
              I-75 Corridor · Middle Georgia
            </p>
            <h2
              style={{
                fontFamily: "Cormorant Garamond, serif",
                color: "#F5F0E8",
                fontSize: "clamp(1.75rem, 3.5vw, 2.6rem)",
                fontWeight: 600,
                letterSpacing: "0.02em",
                lineHeight: 1.2,
                marginBottom: "1.25rem",
              }}
            >
              Built for the Road-Trip Traveler
            </h2>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(245,240,232,0.8)",
                fontSize: "0.95rem",
                lineHeight: 1.85,
                marginBottom: "2rem",
              }}
            >
              Whether you're heading south toward Valdosta or north toward
              Macon, Scottish Inns offers a genuinely convenient overnight stop
              on the I-75 corridor in Unadilla, Georgia. We've prioritized the
              things that matter most after a long day of driving.
            </p>
            <ul className="space-y-4" role="list">
              {[
                {
                  icon: ParkingSquare,
                  title: "Ample Free Parking",
                  desc: "Pull straight up to your room — no circling, no fees.",
                },
                {
                  icon: Navigation,
                  title: "Direct Highway Access",
                  desc: "Positioned off I-75 for easy on-and-off convenience.",
                },
                {
                  icon: Moon,
                  title: "Quiet, Restful Rooms",
                  desc: "In-room climate control and comfortable bedding for a solid night's sleep.",
                },
                {
                  icon: Wifi,
                  title: "Free Wi-Fi Throughout",
                  desc: "Stay connected whether for work or keeping in touch with family.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-4 items-start">
                  <span
                    style={{
                      backgroundColor: "rgba(201,169,110,0.15)",
                      border: "1px solid rgba(201,169,110,0.4)",
                      borderRadius: "0.25rem",
                      width: "2.5rem",
                      height: "2.5rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "0.1rem",
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={17} color="#C9A96E" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: "Jost, sans-serif",
                        color: "#F5F0E8",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        margin: "0 0 0.2rem 0",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {title}
                    </p>
                    <p
                      style={{
                        fontFamily: "Jost, sans-serif",
                        color: "rgba(245,240,232,0.7)",
                        fontSize: "0.85rem",
                        lineHeight: 1.65,
                        margin: 0,
                      }}
                    >
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Local Relevance */}
      <Section background="white" paddingSize="sm" maxWidth="xl">
        <div
          className="rounded-sm px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-3"
          style={{
            backgroundColor: "#F5F0E8",
            borderLeft: "4px solid #C9A96E",
          }}
        >
          <MapPin size={20} color="#C9A96E" strokeWidth={1.8} className="flex-shrink-0 mt-0.5" />
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#1C1C1C",
              fontSize: "0.92rem",
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            <strong style={{ color: "#2D4A35" }}>Serving the I-75 Corridor:</strong>{" "}
            The amenities at Scottish Inns are tailored to the needs of travelers
            along the I-75 corridor in{" "}
            <strong>Unadilla, Georgia</strong>, providing practical comforts for
            those making overnight stops in middle Georgia between Macon and
            Valdosta.
          </p>
        </div>
      </Section>

      {/* Room-Level Amenities Breakdown */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="text-center mb-12">
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#C9A96E",
              letterSpacing: "0.22em",
              fontSize: "0.68rem",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Room Comparison
          </p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              marginBottom: "1rem",
            }}
          >
            Room-Level Amenities Breakdown
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#5a5a5a",
              fontSize: "0.95rem",
              lineHeight: 1.8,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            Compare amenities included in each room type to choose the option
            that best suits your travel needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Luxury Room */}
          <div
            className="rounded-sm overflow-hidden"
            style={{
              backgroundColor: "#fff",
              boxShadow: "0 4px 24px rgba(28,28,28,0.07)",
              border: "1px solid rgba(201,169,110,0.2)",
            }}
          >
            <div
              className="px-6 py-5"
              style={{ backgroundColor: "#2D4A35" }}
            >
              <div className="flex items-center gap-3">
                <BedDouble size={22} color="#C9A96E" strokeWidth={1.6} />
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#F5F0E8",
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    letterSpacing: "0.03em",
                    margin: 0,
                  }}
                >
                  Luxury Room, 1 King Bed
                </h3>
              </div>
              <p
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(245,240,232,0.7)",
                  fontSize: "0.8rem",
                  margin: "0.4rem 0 0 0",
                  letterSpacing: "0.04em",
                }}
              >
                Ideal for solo travelers & couples
              </p>
            </div>
            <div
              className="h-1"
              style={{
                background:
                  "linear-gradient(90deg, #C9A96E 0%, #e2c99a 60%, #C9A96E 100%)",
              }}
              aria-hidden="true"
            />
            <ul className="px-6 py-6 space-y-3" role="list">
              {kingAmenities.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={16}
                    color="#C9A96E"
                    strokeWidth={2}
                    className="flex-shrink-0"
                  />
                  <span
                    style={{
                      fontFamily: "Jost, sans-serif",
                      color: "#1C1C1C",
                      fontSize: "0.9rem",
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="px-6 pb-6">
              <Link
                href="/luxury-room"
                style={{
                  display: "block",
                  textAlign: "center",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.75rem 1rem",
                  borderRadius: "0.25rem",
                  boxShadow: "0 3px 10px rgba(201,169,110,0.35)",
                }}
              >
                View Luxury Room
              </Link>
            </div>
          </div>

          {/* Deluxe Room */}
          <div
            className="rounded-sm overflow-hidden"
            style={{
              backgroundColor: "#fff",
              boxShadow: "0 4px 24px rgba(28,28,28,0.07)",
              border: "1px solid rgba(201,169,110,0.2)",
            }}
          >
            <div
              className="px-6 py-5"
              style={{ backgroundColor: "#2D4A35" }}
            >
              <div className="flex items-center gap-3">
                <Layers size={22} color="#C9A96E" strokeWidth={1.6} />
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#F5F0E8",
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    letterSpacing: "0.03em",
                    margin: 0,
                  }}
                >
                  Deluxe Room
                </h3>
              </div>
              <p
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(245,240,232,0.7)",
                  fontSize: "0.8rem",
                  margin: "0.4rem 0 0 0",
                  letterSpacing: "0.04em",
                }}
              >
                Ideal for families & small groups
              </p>
            </div>
            <div
              className="h-1"
              style={{
                background:
                  "linear-gradient(90deg, #C9A96E 0%, #e2c99a 60%, #C9A96E 100%)",
              }}
              aria-hidden="true"
            />
            <ul className="px-6 py-6 space-y-3" role="list">
              {doubleAmenities.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={16}
                    color="#C9A96E"
                    strokeWidth={2}
                    className="flex-shrink-0"
                  />
                  <span
                    style={{
                      fontFamily: "Jost, sans-serif",
                      color: "#1C1C1C",
                      fontSize: "0.9rem",
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="px-6 pb-6">
              <Link
                href="/deluxe-room"
                style={{
                  display: "block",
                  textAlign: "center",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.75rem 1rem",
                  borderRadius: "0.25rem",
                  boxShadow: "0 3px 10px rgba(201,169,110,0.35)",
                }}
              >
                View Deluxe Room
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section background="white" paddingSize="md" maxWidth="lg">
        <div className="text-center mb-10">
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#C9A96E",
              letterSpacing: "0.22em",
              fontSize: "0.68rem",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Common Questions
          </p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            Amenities FAQ
          </h2>
        </div>
        <div className="space-y-5">
          {faqData.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: "#F5F0E8",
                borderLeft: "4px solid #C9A96E",
                borderRadius: "0.25rem",
                padding: "1.5rem 1.75rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  color: "#2D4A35",
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  marginBottom: "0.625rem",
                  letterSpacing: "0.02em",
                }}
              >
                {item.question}
              </h3>
              <p
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "#1C1C1C",
                  fontSize: "0.92rem",
                  lineHeight: 1.8,
                  margin: 0,
                  opacity: 0.85,
                }}
              >
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Booking CTA Banner */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#1C1C1C" }}>
        <img
          src="https://images.pexels.com/photos/20272830/pexels-photo-20272830.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Scottish Inns welcoming exterior, ready for road-trip guests in Unadilla, Georgia"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(45,74,53,0.7) 0%, rgba(28,28,28,0.65) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 py-20 md:py-28 text-center">
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#C9A96E",
              letterSpacing: "0.25em",
              fontSize: "0.68rem",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            Ready to Stay?
          </p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#F5F0E8",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 600,
              letterSpacing: "0.03em",
              lineHeight: 1.15,
              marginBottom: "1.25rem",
            }}
          >
            Reserve Your Room at Scottish Inns
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(245,240,232,0.78)",
              fontSize: "1rem",
              lineHeight: 1.8,
              maxWidth: "520px",
              margin: "0 auto 2.25rem",
            }}
          >
            Satisfied with what we offer? Book your stay at Scottish Inns in
            Unadilla, Georgia and enjoy a comfortable, convenient overnight stop
            on the I-75 corridor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/book-now"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "1rem 2.5rem",
                borderRadius: "0.25rem",
                boxShadow:
                  "0 4px 18px rgba(201,169,110,0.4), 0 1px 4px rgba(0,0,0,0.2)",
              }}
            >
              Book Now
            </Link>
            <Link
              href="/rooms-and-rates"
              style={{
                display: "inline-block",
                backgroundColor: "transparent",
                color: "#F5F0E8",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.95rem 2rem",
                borderRadius: "0.25rem",
                border: "1px solid rgba(245,240,232,0.45)",
              }}
            >
              View Rooms &amp; Rates
            </Link>
          </div>
        </div>
      </section>

      <Footer
        businessName="Scottish Inns — Jimss Lodging LLC"
        address="1062 Pine St, Unadilla, GA 31091"
        tagline="Comfort, value, and Southern hospitality along I-75."
      />
    </>
  );
}