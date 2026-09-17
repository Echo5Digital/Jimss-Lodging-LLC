"use client";

import { useState } from "react";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Button from "@/components/Button";
import {
  BedDouble,
  Wifi,
  Tv,
  AirVent,
  Coffee,
  ShowerHead,
  ChevronDown,
  ChevronUp,
  MapPin,
  Star,
  Shield,
  Ruler,
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface BasicSingleRoomClientProps {
  faqData: FaqItem[];
}

const amenities = [
  { icon: BedDouble, label: "1 King Bed", desc: "One king-size bed with fresh bed sheets" },
  { icon: Ruler, label: "230 Sq. Ft.", desc: "A comfortably sized room for solo travelers or couples" },
  { icon: Wifi, label: "Free Wi-Fi", desc: "Complimentary wireless internet throughout your stay" },
  { icon: Tv, label: "36-Inch TV", desc: "36-inch TV with cable channels" },
  { icon: AirVent, label: "Air Conditioning & Heating", desc: "Individual in-room climate control" },
  { icon: Coffee, label: "Coffee/Tea Maker", desc: "In-room coffee/tea maker plus free bottled water" },
  { icon: ShowerHead, label: "Private Bathroom", desc: "Private bathroom with shower/bathtub combination, hair dryer, and towels" },
  { icon: Shield, label: "Daily Housekeeping", desc: "Housekeeping service available daily" },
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
    src: "/hotel/basic-single-room/basic-single-room-dresser.jpg",
    alt: "TV, dresser, and mirror in the Basic Single Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-tub.jpg",
    alt: "Bathroom with shower/bathtub combination in the Basic Single Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-sink.jpg",
    alt: "Sink and toilet in the Basic Single Room bathroom at Scottish Inns Unadilla",
  },
];

export default function BasicSingleRoomClient({ faqData }: BasicSingleRoomClientProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ── Room Hero ── */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: "520px" }}>
        <img
          src="/hotel/basic-single-room/basic-single-room-1.jpg"
          alt="Basic Single Room at Scottish Inns in Unadilla, Georgia — a comfortable king bed and clean, straightforward décor"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ minHeight: "520px" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(34,34,34,0.75) 0%, rgba(34,34,34,0.55) 100%)",
          }}
        />
        <div
          className="relative z-10 flex flex-col items-center justify-center text-center px-4"
          style={{ minHeight: "520px", padding: "5rem 1rem" }}
        >
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#C9A96E",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            Scottish Inns · Unadilla, Georgia
          </p>
          <h1
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "clamp(2.2rem, 5.5vw, 3.6rem)",
              fontWeight: 600,
              color: "#F8F5F0",
              letterSpacing: "0.03em",
              lineHeight: 1.15,
              marginBottom: "1.25rem",
              maxWidth: "720px",
            }}
          >
            Basic Single Room
          </h1>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
              color: "rgba(248,245,240,0.85)",
              lineHeight: 1.75,
              maxWidth: "560px",
              marginBottom: "2rem",
            }}
          >
            A straightforward, budget-friendly room with one king bed — the practical choice for solo travelers and couples along the I-75 corridor.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <Link href="/book-now">
              <Button variant="primary" size="lg">
                Book This Room
              </Button>
            </Link>
            <Link href="/rooms-and-rates">
              <Button variant="outline" size="lg">
                View All Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Room Details & Features ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Editorial image */}
          <div className="relative rounded-sm overflow-hidden shadow-xl" style={{ minHeight: "360px" }}>
            <img
              src="/hotel/basic-single-room/basic-single-room-2.jpg"
              alt="Seating area with table and chairs in the Basic Single Room at Scottish Inns"
              className="w-full h-full object-cover"
              style={{ minHeight: "360px" }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 px-5 py-4"
              style={{
                background: "linear-gradient(0deg, rgba(34,34,34,0.88) 0%, transparent 100%)",
              }}
            >
              <div className="flex items-center gap-2">
                <BedDouble size={18} color="#C9A96E" />
                <span
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.78rem",
                    color: "#F8F5F0",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  One King-Size Bed
                </span>
              </div>
            </div>
          </div>

          {/* Details text */}
          <div>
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
              Room Overview
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 600,
                color: "#222222",
                letterSpacing: "0.02em",
                marginBottom: "1.25rem",
                lineHeight: 1.2,
              }}
            >
              Simple, Practical Comfort
            </h2>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                fontSize: "0.95rem",
                color: "#4a4a4a",
                lineHeight: 1.85,
                marginBottom: "1.5rem",
              }}
            >
              The Basic Single Room at Scottish Inns offers a no-frills space anchored by a king-size bed — ideal for a quick overnight stop along I-75. Straightforward furnishings and essential amenities keep the experience simple and affordable.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Room Size", value: "230 Sq. Ft." },
                { label: "Sleeps", value: "Up to 2 Guests" },
                { label: "Bed Configuration", value: "1 King Bed" },
                { label: "Bathroom", value: "Private, Shower/Tub Combo" },
              ].map((detail) => (
                <div
                  key={detail.label}
                  style={{
                    borderLeft: "3px solid #C9A96E",
                    paddingLeft: "0.875rem",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "Jost, sans-serif",
                      fontSize: "0.65rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#C9A96E",
                      fontWeight: 600,
                      marginBottom: "0.2rem",
                    }}
                  >
                    {detail.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-gilda-display), serif",
                      fontSize: "1.1rem",
                      color: "#222222",
                      fontWeight: 600,
                      margin: 0,
                    }}
                  >
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── Amenities Included ── */}
      <Section background="white" paddingSize="lg" maxWidth="xl" withDivider>
        <div className="text-center mb-10">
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
            What's Included
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 600,
              color: "#222222",
              letterSpacing: "0.02em",
            }}
          >
            Amenities & In-Room Features
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {amenities.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              style={{
                backgroundColor: "#F8F5F0",
                borderRadius: "0.25rem",
                padding: "1.5rem 1.25rem",
                borderBottom: "3px solid #C9A96E",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              <div
                style={{
                  width: "2.75rem",
                  height: "2.75rem",
                  backgroundColor: "#222222",
                  borderRadius: "0.25rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={20} color="#C9A96E" strokeWidth={1.5} />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-gilda-display), serif",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "#222222",
                    marginBottom: "0.25rem",
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.82rem",
                    color: "#5a5a5a",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Rate & Availability Block ── */}
      <Section background="secondary" paddingSize="lg" maxWidth="xl" centered>
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
          }}
        >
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
            Reserve Your Stay
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              fontWeight: 600,
              color: "#F8F5F0",
              letterSpacing: "0.03em",
              marginBottom: "1rem",
            }}
          >
            Book the Basic Single Room Tonight
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "0.95rem",
              color: "rgba(248,245,240,0.78)",
              lineHeight: 1.8,
              marginBottom: "2rem",
            }}
          >
            Our most budget-friendly rate for a simple, comfortable king-bed room in Unadilla, GA. Select your dates to check live availability and confirm your reservation.
          </p>

          {/* Rate Display */}
          <div
            style={{
              backgroundColor: "rgba(248,245,240,0.08)",
              border: "1px solid rgba(201,169,110,0.35)",
              borderRadius: "0.25rem",
              padding: "1.75rem 2rem",
              marginBottom: "2rem",
              display: "inline-block",
              width: "100%",
            }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#C9A96E",
                    fontWeight: 600,
                    marginBottom: "0.35rem",
                  }}
                >
                  Rate
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-gilda-display), serif",
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: "#F8F5F0",
                    lineHeight: 1.2,
                    marginBottom: "0.25rem",
                  }}
                >
                  Check Availability for Current Rate
                </p>
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.75rem",
                    color: "rgba(248,245,240,0.5)",
                    margin: 0,
                  }}
                >
                  Per night · Rates may vary by date
                </p>
              </div>
              <div className="flex flex-col gap-2 w-full sm:w-auto">
                <Link href="/book-now">
                  <Button variant="primary" size="lg" fullWidth>
                    Check Availability
                  </Button>
                </Link>
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.7rem",
                    color: "rgba(248,245,240,0.45)",
                    textAlign: "center",
                    margin: 0,
                  }}
                >
                  No hidden fees · Direct booking
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 flex-wrap">
            {[
              { icon: Star, text: "Our Most Affordable Rate" },
              { icon: Shield, text: "Direct Booking" },
              { icon: MapPin, text: "I-75 Exit — Unadilla, GA" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={15} color="#C9A96E" />
                <span
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.78rem",
                    color: "rgba(248,245,240,0.7)",
                    letterSpacing: "0.06em",
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Room Image Gallery Strip ── */}
      <Section background="default" paddingSize="lg" maxWidth="2xl">
        <div className="text-center mb-8">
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
            Photo Gallery
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              fontWeight: 600,
              color: "#222222",
              letterSpacing: "0.02em",
            }}
          >
            Explore the Basic Single Room
          </h2>
        </div>
        <div
          className="flex gap-4 overflow-x-auto pb-4"
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            msOverflowStyle: "none",
            scrollbarWidth: "thin",
          }}
          role="list"
          aria-label="Basic Single Room photo gallery"
        >
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              role="listitem"
              style={{
                flex: "0 0 clamp(260px, 40vw, 380px)",
                scrollSnapAlign: "start",
                borderRadius: "0.25rem",
                overflow: "hidden",
                position: "relative",
                height: "260px",
                boxShadow: "0 6px 24px rgba(34,34,34,0.12)",
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                  display: "block",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "60px",
                  background: "linear-gradient(0deg, rgba(34,34,34,0.55) 0%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link href="/gallery">
            <Button variant="outline" size="md">
              View Full Gallery
            </Button>
          </Link>
        </div>
      </Section>

      {/* ── FAQ Section ── */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hotel/exterior/qndabg.png" alt="" aria-hidden="true" className="w-full h-full object-cover" />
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
                fontFamily: "Jost, sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#C9A96E",
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              Common Questions
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                fontWeight: 600,
                color: "#222222",
                letterSpacing: "0.02em",
              }}
            >
              Frequently Asked Questions
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {faqData.map((item, idx) => (
              <div
                key={idx}
                style={{
                  border: "1px solid #e0d8cc",
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                  backgroundColor: "rgba(253,250,246,0.92)",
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
                    padding: "1.1rem 1.25rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    gap: "1rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-gilda-display), serif",
                      fontSize: "1.15rem",
                      fontWeight: 600,
                      color: "#222222",
                      lineHeight: 1.35,
                    }}
                  >
                    {item.question}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp size={18} color="#C9A96E" style={{ flexShrink: 0 }} />
                  ) : (
                    <ChevronDown size={18} color="#C9A96E" style={{ flexShrink: 0 }} />
                  )}
                </button>
                {openFaq === idx && (
                  <div
                    style={{
                      padding: "0 1.25rem 1.1rem",
                      borderTop: "1px solid #ede9e0",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "Jost, sans-serif",
                        fontSize: "0.92rem",
                        color: "#4a4a4a",
                        lineHeight: 1.8,
                        margin: "0.85rem 0 0",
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

      {/* ── Related Room Suggestions ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl" withDivider>
        <div className="text-center mb-8">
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
            Also Consider
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              fontWeight: 600,
              color: "#222222",
              letterSpacing: "0.02em",
            }}
          >
            Explore Other Room Types
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card
            variant="service"
            imageSrc="/hotel/luxury-room/luxury-room-1.jpg"
            imageAlt="Luxury Room, 1 King Bed at Scottish Inns"
            title="Luxury Room, 1 King Bed"
            description="A renovated king room, sleeps up to 3 — ideal for couples or solo travelers wanting an updated space."
            ctaText="View Luxury Room"
            onCtaClick={() => {
              window.location.href = "/luxury-room";
            }}
          />
          <Card
            variant="service"
            imageSrc="/hotel/basic-double-room/basic-double-room-1.jpg"
            imageAlt="Basic Double Room at Scottish Inns with two double beds"
            title="Basic Double Room"
            description="Two double beds at our budget-friendly rate — a practical option if you need more sleeping space."
            ctaText="View Basic Double Room"
            onCtaClick={() => {
              window.location.href = "/basic-double-room";
            }}
          />
          <Card
            variant="service"
            imageSrc="/hotel/deluxe-room/deluxe-room-1.jpg"
            imageAlt="Deluxe Room at Scottish Inns with two double beds"
            title="Deluxe Room"
            description="Two double beds in a renovated room, sleeps up to 4 — great for families or groups."
            ctaText="View Deluxe Room"
            onCtaClick={() => {
              window.location.href = "/deluxe-room";
            }}
          />
        </div>
        <div className="text-center mt-8">
          <Link href="/rooms-and-rates">
            <Button variant="secondary" size="md">
              Compare All Rooms & Rates
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
