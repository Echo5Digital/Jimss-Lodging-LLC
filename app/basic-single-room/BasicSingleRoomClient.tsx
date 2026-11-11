"use client";

import { useState } from "react";
import Link from "next/link";
import Section from "@/components/Section";
import RoomGalleryStrip from "@/components/RoomGalleryStrip";
import {
  BedDouble,
  Users,
  Wifi,
  Tv,
  AirVent,
  Coffee,
  ShowerHead,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
  Shield,
  Ruler,
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface BasicSingleRoomClientProps {
  faqData: FaqItem[];
  quickAnswer?: React.ReactNode;
}

const amenities = [
  { icon: BedDouble, label: "1 King Bed" },
  { icon: Ruler, label: "230 Sq. Ft." },
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Tv, label: "36-Inch TV" },
  { icon: AirVent, label: "Air Conditioning & Heating" },
  { icon: Coffee, label: "Coffee/Tea Maker" },
  { icon: ShowerHead, label: "Private Bathroom" },
  { icon: Shield, label: "Daily Housekeeping" },
];

const galleryImages = [
  {
    src: "/hotel/basic-single-room/basic-single-room-1.jpg",
    alt: "Basic Single Room at Scottish Inns Unadilla with 1 king bed and patterned bedspread",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-2.jpg",
    alt: "Basic Single Room seating area with table and chairs at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-3.jpg",
    alt: "Wide view of the Basic Single Room layout at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-4.jpg",
    alt: "TV, dresser, and mirror in the Basic Single Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-bathroom-1.jpg",
    alt: "Bathroom with shower/bathtub combination in the Basic Single Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-bathroom-2.jpg",
    alt: "Sink and toilet in the Basic Single Room bathroom at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-bathroom-3.jpg",
    alt: "Bathroom vanity in the Basic Single Room at Scottish Inns Unadilla",
  },
];

export default function BasicSingleRoomClient({
  faqData,
  quickAnswer,
}: BasicSingleRoomClientProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ── Room Hero ─────────────────────────────────────────────────── */}
      <section
        style={{ position: "relative", width: "100%", overflow: "hidden" }}
        aria-label="Basic Single Room hero"
      >
        <div style={{ position: "relative", width: "100%", minHeight: "100vh" }}>
          <img
            src="/hotel/basic-single-room/basic-single-room-1.jpg"
            alt="Basic Single Room at Scottish Inns in Unadilla, Georgia — a comfortable king bed and clean, straightforward décor"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(34,34,34,0.78) 0%, rgba(34,34,34,0.45) 60%, rgba(34,34,34,0.2) 100%)",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "5rem 1.5rem",
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
            <p
              style={{
                color: "#C9A96E",
                fontSize: "0.8rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                marginBottom: "1rem",
              }}
            >
              Scottish Inns — Unadilla, Georgia
            </p>
            <h1
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#F8F5F0",
                fontSize: "clamp(2.8rem, 6vw, 5.2rem)",
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "0.02em",
                maxWidth: "820px",
                marginBottom: "1.25rem",
              }}
            >
              Basic Single Room
            </h1>
            <p
              style={{
                color: "rgba(248,245,240,0.85)",
                fontSize: "clamp(1.1rem, 1.9vw, 1.45rem)",
                lineHeight: 1.75,
                maxWidth: "620px",
                fontFamily: "Jost, sans-serif",
                marginBottom: "2rem",
              }}
            >
              A straightforward, budget-friendly room with one king bed — the
              practical choice for solo travelers and couples along the I-75
              corridor.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book-now"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#222222",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "1.05rem 2.4rem",
                  borderRadius: "0.25rem",
                  boxShadow: "0 4px 16px rgba(201,169,110,0.4)",
                  fontFamily: "Jost, sans-serif",
                  transition: "background-color 0.2s ease",
                }}
              >
                Book This Room
              </Link>
              <Link
                href="/rooms-and-rates"
                style={{
                  display: "inline-block",
                  backgroundColor: "transparent",
                  color: "#F8F5F0",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "1.05rem 2.4rem",
                  borderRadius: "0.25rem",
                  border: "1px solid rgba(248,245,240,0.5)",
                  fontFamily: "Jost, sans-serif",
                }}
              >
                All Rooms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {quickAnswer}

      {/* ── Room Details & Features ───────────────────────────────────── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <p
              style={{
                color: "#C9A96E",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              Room Overview
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                fontWeight: 600,
                letterSpacing: "0.02em",
                marginBottom: "1.25rem",
                lineHeight: 1.2,
              }}
            >
              Simple, Practical Comfort
            </h2>
            <div
              style={{
                width: "48px",
                height: "2px",
                backgroundColor: "#C9A96E",
                marginBottom: "1.5rem",
              }}
            />
            <p
              style={{
                color: "#4a4a4a",
                fontSize: "0.95rem",
                lineHeight: 1.8,
                fontFamily: "Jost, sans-serif",
                marginBottom: "1.25rem",
              }}
            >
              The Basic Single Room at Scottish Inns offers a no-frills space
              anchored by a king-size bed — ideal for a quick overnight stop
              along I-75. Straightforward furnishings and essential amenities
              keep the experience simple and affordable.
            </p>
            <p
              style={{
                color: "#4a4a4a",
                fontSize: "0.95rem",
                lineHeight: 1.8,
                fontFamily: "Jost, sans-serif",
                marginBottom: "1.75rem",
              }}
            >
              This 230 sq. ft. room sleeps up to 2 guests and includes a private
              bathroom with a shower/tub combination — our most budget-friendly
              room type for solo travelers and couples passing through Unadilla,
              Georgia.
            </p>
            {/* Spec chips */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Ruler, text: "230 Sq. Ft." },
                { icon: BedDouble, text: "1 King Bed" },
                { icon: Users, text: "Sleeps Up to 2 Guests" },
                { icon: ShowerHead, text: "Private, Shower/Tub Combo" },
                { icon: MapPin, text: "I-75 Corridor, Unadilla GA" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    backgroundColor: "#222222",
                    color: "#F8F5F0",
                    fontSize: "0.75rem",
                    fontFamily: "Jost, sans-serif",
                    letterSpacing: "0.06em",
                    padding: "0.45rem 0.9rem",
                    borderRadius: "0.25rem",
                  }}
                >
                  <Icon size={14} color="#C9A96E" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            style={{
              position: "relative",
              borderRadius: "0.25rem",
              overflow: "hidden",
              boxShadow: "0 8px 40px rgba(34,34,34,0.12)",
            }}
          >
            <img
              src="/hotel/basic-single-room/basic-single-room-2.jpg"
              alt="Seating area with table and chairs in the Basic Single Room at Scottish Inns"
              style={{
                width: "100%",
                aspectRatio: "4/3",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "3px",
                background:
                  "linear-gradient(90deg, #C9A96E 0%, #e2c99a 50%, #C9A96E 100%)",
              }}
            />
          </div>
        </div>

        {/* Alternating second block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center mt-16 md:mt-24">
          <div
            style={{
              position: "relative",
              borderRadius: "0.25rem",
              overflow: "hidden",
              boxShadow: "0 8px 40px rgba(34,34,34,0.12)",
            }}
            className="order-2 md:order-1"
          >
            <img
              src="/hotel/basic-single-room/basic-single-room-bathroom-1.jpg"
              alt="Bathroom with shower/bathtub combination in the Basic Single Room at Scottish Inns Unadilla"
              style={{
                width: "100%",
                aspectRatio: "4/3",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background:
                  "linear-gradient(90deg, #C9A96E 0%, #e2c99a 50%, #C9A96E 100%)",
              }}
            />
          </div>

          <div className="order-1 md:order-2">
            <p
              style={{
                color: "#C9A96E",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              Comfort &amp; Furnishings
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(1.6rem, 2.5vw, 2.3rem)",
                fontWeight: 600,
                letterSpacing: "0.02em",
                marginBottom: "1.25rem",
                lineHeight: 1.2,
              }}
            >
              Everything You Need for a Restful Stay
            </h2>
            <div
              style={{
                width: "48px",
                height: "2px",
                backgroundColor: "#C9A96E",
                marginBottom: "1.5rem",
              }}
            />
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              {[
                "One king-size bed with fresh bed sheets",
                "Private bathroom with shower/bathtub combination, hair dryer, and towels",
                "36-inch TV with cable channels",
                "Individual in-room air conditioning and heating",
                "In-room coffee/tea maker plus free bottled water",
                "Complimentary Wi-Fi throughout your stay",
                "Daily housekeeping service",
              ].map((feature) => (
                <li
                  key={feature}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.65rem",
                    color: "#4a4a4a",
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                  }}
                >
                  <CheckCircle2
                    size={17}
                    color="#C9A96E"
                    style={{ flexShrink: 0, marginTop: "2px" }}
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── Amenities Included ─────────────────────────────────────────── */}
      <Section
        background="custom"
        customBackground="#222222"
        paddingSize="lg"
        maxWidth="xl"
        centered
      >
        <p
          style={{
            color: "#C9A96E",
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            fontFamily: "Jost, sans-serif",
            fontWeight: 600,
            marginBottom: "0.75rem",
          }}
        >
          What&apos;s Included
        </p>
        <h2
          style={{
            fontFamily: "var(--font-gilda-display), serif",
            color: "#F8F5F0",
            fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            fontWeight: 600,
            letterSpacing: "0.02em",
            marginBottom: "0.5rem",
          }}
        >
          Basic Single Room Amenities
        </h2>
        <div
          style={{
            width: "48px",
            height: "2px",
            backgroundColor: "#C9A96E",
            margin: "0 auto 2.5rem",
          }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {amenities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              style={{
                backgroundColor: "rgba(248,245,240,0.07)",
                border: "1px solid rgba(201,169,110,0.25)",
                borderRadius: "0.25rem",
                padding: "1.5rem 1rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.75rem",
                transition: "background-color 0.2s ease, border-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.backgroundColor =
                  "rgba(201,169,110,0.12)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(201,169,110,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.backgroundColor =
                  "rgba(248,245,240,0.07)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(201,169,110,0.25)";
              }}
            >
              <Icon size={26} color="#C9A96E" strokeWidth={1.5} />
              <span
                style={{
                  color: "#F8F5F0",
                  fontSize: "0.8rem",
                  fontFamily: "Jost, sans-serif",
                  letterSpacing: "0.04em",
                  textAlign: "center",
                  lineHeight: 1.4,
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Rate & Availability Block ──────────────────────────────────── */}
      <Section background="white" paddingSize="lg" maxWidth="lg" centered>
        <p
          style={{
            color: "#C9A96E",
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            fontFamily: "Jost, sans-serif",
            fontWeight: 600,
            marginBottom: "0.75rem",
          }}
        >
          Reserve Your Stay
        </p>
        <h2
          style={{
            fontFamily: "var(--font-gilda-display), serif",
            color: "#222222",
            fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            fontWeight: 600,
            letterSpacing: "0.02em",
            marginBottom: "0.5rem",
          }}
        >
          Basic Single Room Rate &amp; Availability
        </h2>
        <div
          style={{
            width: "48px",
            height: "2px",
            backgroundColor: "#C9A96E",
            margin: "0 auto 2.5rem",
          }}
        />

        <div
          style={{
            backgroundColor: "#F8F5F0",
            borderRadius: "0.25rem",
            border: "1px solid rgba(201,169,110,0.3)",
            boxShadow: "0 8px 32px rgba(34,34,34,0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              backgroundColor: "#222222",
              padding: "2rem 2.5rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <p
                style={{
                  color: "rgba(248,245,240,0.65)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontFamily: "Jost, sans-serif",
                  marginBottom: "0.25rem",
                }}
              >
                Rate
              </p>
              <div
                style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-gilda-display), serif",
                    color: "#C9A96E",
                    fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
                    fontWeight: 600,
                    lineHeight: 1,
                  }}
                >
                  Check Availability for Current Rate
                </span>
              </div>
              <p
                style={{
                  color: "rgba(248,245,240,0.55)",
                  fontSize: "0.78rem",
                  fontFamily: "Jost, sans-serif",
                  marginTop: "0.4rem",
                }}
              >
                Per night · Rates may vary by date
              </p>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
            >
              {["1 King Bed", "Sleeps Up to 2 Guests", "Free Wi-Fi"].map(
                (perk) => (
                  <div
                    key={perk}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <CheckCircle2 size={15} color="#C9A96E" />
                    <span
                      style={{
                        color: "#F8F5F0",
                        fontSize: "0.85rem",
                        fontFamily: "Jost, sans-serif",
                      }}
                    >
                      {perk}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          <div style={{ padding: "2rem 2.5rem" }}>
            <p
              style={{
                color: "#4a4a4a",
                fontSize: "0.9rem",
                lineHeight: 1.7,
                fontFamily: "Jost, sans-serif",
                marginBottom: "1.5rem",
                textAlign: "center",
              }}
            >
              Our most budget-friendly rate for a simple, comfortable king-bed
              room in Unadilla, GA. Select your dates to check live availability
              and confirm your reservation — no hidden fees, direct booking.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/book-now"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#222222",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.95rem 2.5rem",
                  borderRadius: "0.25rem",
                  boxShadow: "0 4px 16px rgba(201,169,110,0.4)",
                  fontFamily: "Jost, sans-serif",
                  textAlign: "center",
                  transition: "background-color 0.2s ease",
                }}
              >
                Check Availability &amp; Book
              </Link>
              <Link
                href="/contact-and-location"
                style={{
                  display: "inline-block",
                  backgroundColor: "transparent",
                  color: "#222222",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.95rem 2.5rem",
                  borderRadius: "0.25rem",
                  border: "1px solid #222222",
                  fontFamily: "Jost, sans-serif",
                  textAlign: "center",
                }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Room Image Gallery Strip ───────────────────────────────────── */}
      <RoomGalleryStrip
        heading="Explore the Basic Single Room"
        images={galleryImages}
        ariaLabel="Basic Single Room photo gallery"
      />

      {/* ── FAQ Section ───────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hotel/exterior/qndabg.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(250,248,244,0.96) 0%, rgba(250,248,244,0.88) 45%, rgba(250,248,244,0.55) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-20 md:py-28">
          <div className="text-center mb-10">
            <p
              style={{
                color: "#C9A96E",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              Common Questions
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              Basic Single Room FAQ
            </h2>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            {faqData.map((item, idx) => (
              <div
                key={idx}
                style={{
                  border: "1px solid rgba(201,169,110,0.3)",
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                  backgroundColor: "rgba(248,245,240,0.9)",
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 4px 16px rgba(34,34,34,0.08)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    padding: "1.25rem 1.5rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-gilda-display), serif",
                      color: "#222222",
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      lineHeight: 1.35,
                    }}
                  >
                    {item.question}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp
                      size={18}
                      color="#C9A96E"
                      style={{ flexShrink: 0 }}
                    />
                  ) : (
                    <ChevronDown
                      size={18}
                      color="#C9A96E"
                      style={{ flexShrink: 0 }}
                    />
                  )}
                </button>
                {openFaq === idx && (
                  <div
                    style={{
                      padding: "0 1.5rem 1.25rem",
                      borderTop: "1px solid rgba(201,169,110,0.2)",
                    }}
                  >
                    <p
                      style={{
                        color: "#4a4a4a",
                        fontSize: "0.9rem",
                        lineHeight: 1.75,
                        fontFamily: "Jost, sans-serif",
                        margin: "1rem 0 0",
                      }}
                    >
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related Room Suggestions ───────────────────────────────────── */}
      <Section background="default" paddingSize="lg" maxWidth="xl" withDivider>
        <div className="text-center mb-10">
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              fontFamily: "Jost, sans-serif",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Also Consider
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            Explore Other Room Options
          </h2>
          <div
            style={{
              width: "48px",
              height: "2px",
              backgroundColor: "#C9A96E",
              margin: "0.75rem auto 0",
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              href: "/luxury-room",
              img: "/hotel/luxury-room/luxury-room-1.jpg",
              alt: "Luxury Room, 1 King Bed at Scottish Inns",
              title: "Luxury Room, 1 King Bed",
              desc: "A renovated king room, sleeps up to 3 — ideal for couples or solo travelers wanting an updated space.",
              tags: ["1 King Bed", "Sleeps 3"],
            },
            {
              href: "/deluxe-room",
              img: "/hotel/deluxe-room/deluxe-room-1.jpg",
              alt: "Deluxe Room at Scottish Inns with two double beds",
              title: "Deluxe Room",
              desc: "Two double beds in a renovated room, sleeps up to 4 — great for families or groups.",
              tags: ["2 Double Beds", "Sleeps 4"],
            },
            {
              href: "/basic-double-room",
              img: "/hotel/basic-double-room/basic-double-room-1.jpg",
              alt: "Basic Double Room at Scottish Inns with two double beds",
              title: "Basic Double Room",
              desc: "Two double beds at our budget-friendly rate — a practical option if you need more sleeping space.",
              tags: ["2 Double Beds", "Sleeps 2"],
            },
          ].map((room) => (
            <div
              key={room.href}
              style={{
                backgroundColor: "#fff",
                borderRadius: "0.25rem",
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(34,34,34,0.1)",
                border: "1px solid rgba(201,169,110,0.2)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16/9",
                }}
              >
                <img
                  src={room.img}
                  alt={room.alt}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div style={{ padding: "1.5rem" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-gilda-display), serif",
                    color: "#222222",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    marginBottom: "0.6rem",
                    lineHeight: 1.2,
                  }}
                >
                  {room.title}
                </h3>
                <p
                  style={{
                    color: "#4a4a4a",
                    fontSize: "0.85rem",
                    lineHeight: 1.65,
                    fontFamily: "Jost, sans-serif",
                    marginBottom: "1.1rem",
                  }}
                >
                  {room.desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  {room.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: "#F8F5F0",
                        color: "#222222",
                        fontSize: "0.68rem",
                        fontFamily: "Jost, sans-serif",
                        letterSpacing: "0.05em",
                        padding: "0.3rem 0.65rem",
                        borderRadius: "0.25rem",
                        border: "1px solid rgba(34,34,34,0.2)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={room.href}
                  style={{
                    display: "inline-block",
                    backgroundColor: "#C9A96E",
                    color: "#222222",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    padding: "0.7rem 1.4rem",
                    borderRadius: "0.25rem",
                    boxShadow: "0 4px 14px rgba(201,169,110,0.35)",
                    fontFamily: "Jost, sans-serif",
                  }}
                >
                  View Room
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
