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
  ParkingCircle,
  Shield,
  ChevronDown,
  ChevronUp,
  MapPin,
  Star,
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface KingRoomClientProps {
  faqData: FaqItem[];
}

const amenities = [
  { icon: BedDouble, label: "King-Size Bed", desc: "Plush, comfortable king mattress for a restful night" },
  { icon: Wifi, label: "Free Wi-Fi", desc: "Complimentary wireless internet throughout your stay" },
  { icon: Tv, label: "Flat-Screen TV", desc: "Cable TV with a variety of channels" },
  { icon: AirVent, label: "Climate Control", desc: "Individual in-room heating & air conditioning" },
  { icon: Coffee, label: "Coffee Maker", desc: "In-room coffee maker for your morning brew" },
  { icon: ShowerHead, label: "Private Bathroom", desc: "Full private bathroom with shower/tub" },
  { icon: ParkingCircle, label: "Free Parking", desc: "Complimentary on-site parking at the property" },
  { icon: Shield, label: "Daily Housekeeping", desc: "Housekeeping service available daily" },
];

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/35747339/pexels-photo-35747339.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "King Room bed with warm lighting and comfortable bedding at Scottish Inns Unadilla",
  },
  {
    src: "https://images.pexels.com/photos/36331296/pexels-photo-36331296.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "In-room workspace desk with window view at Scottish Inns",
  },
  {
    src: "https://images.pexels.com/photos/27359993/pexels-photo-27359993.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Clean private bathroom in the King Room at Scottish Inns Unadilla",
  },
  {
    src: "https://images.pexels.com/photos/8082217/pexels-photo-8082217.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Flat-screen TV and dresser in the Scottish Inns King Room",
  },
  {
    src: "https://images.pexels.com/photos/12588195/pexels-photo-12588195.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Scottish Inns exterior along I-75 in Unadilla Georgia",
  },
];

export default function KingRoomClient({ faqData }: KingRoomClientProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ── Room Hero ── */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: "520px" }}>
        <img
          src="https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Spacious King Room at Scottish Inns in Unadilla, Georgia — comfortable bed, warm lighting, and clean décor"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ minHeight: "520px" }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(45,74,53,0.75) 0%, rgba(28,28,28,0.55) 100%)",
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
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2.4rem, 6vw, 4rem)",
              fontWeight: 600,
              color: "#F5F0E8",
              letterSpacing: "0.04em",
              lineHeight: 1.15,
              marginBottom: "1.25rem",
              maxWidth: "720px",
            }}
          >
            The King Room
          </h1>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
              color: "rgba(245,240,232,0.85)",
              lineHeight: 1.75,
              maxWidth: "560px",
              marginBottom: "2rem",
            }}
          >
            A refined, restful retreat for solo travelers, couples, and business guests — thoughtfully designed for comfort along the I-75 corridor.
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
              src="https://images.pexels.com/photos/3755585/pexels-photo-3755585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Interior of the King Room showing a neatly made king-size bed and room furnishings"
              className="w-full h-full object-cover"
              style={{ minHeight: "360px" }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 px-5 py-4"
              style={{
                background: "linear-gradient(0deg, rgba(45,74,53,0.88) 0%, transparent 100%)",
              }}
            >
              <div className="flex items-center gap-2">
                <BedDouble size={18} color="#C9A96E" />
                <span
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.78rem",
                    color: "#F5F0E8",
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
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 600,
                color: "#1C1C1C",
                letterSpacing: "0.02em",
                marginBottom: "1.25rem",
                lineHeight: 1.2,
              }}
            >
              Comfort Crafted for the Modern Traveler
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
              The King Room at Scottish Inns offers a welcoming space anchored by a plush king-size bed — ideal for a single night's rest or an extended stay along I-75. Clean lines, practical furnishings, and essential amenities ensure every guest enjoys an effortless experience.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Bed Configuration", value: "1 King-Size Bed" },
                { label: "Occupancy", value: "1–2 Guests" },
                { label: "Bathroom", value: "Private, Full Bath" },
                { label: "Ideal For", value: "Couples, Solo & Business" },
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
                      fontFamily: "Cormorant Garamond, serif",
                      fontSize: "1.1rem",
                      color: "#1C1C1C",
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
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 600,
              color: "#1C1C1C",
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
                backgroundColor: "#F5F0E8",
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
                  backgroundColor: "#2D4A35",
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
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "#1C1C1C",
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
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              fontWeight: 600,
              color: "#F5F0E8",
              letterSpacing: "0.03em",
              marginBottom: "1rem",
            }}
          >
            Book the King Room Tonight
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "0.95rem",
              color: "rgba(245,240,232,0.78)",
              lineHeight: 1.8,
              marginBottom: "2rem",
            }}
          >
            Affordable nightly rates for a restful, comfortable king-bed experience in Unadilla, GA. Select your dates to check live availability and confirm your reservation.
          </p>

          {/* Rate Display */}
          <div
            style={{
              backgroundColor: "rgba(245,240,232,0.08)",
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
                  Starting From
                </p>
                <p
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "3rem",
                    fontWeight: 700,
                    color: "#F5F0E8",
                    lineHeight: 1,
                    marginBottom: "0.25rem",
                  }}
                >
                  {/* Placeholder rate — replace with actual rate */}
                  $59
                  <span
                    style={{
                      fontFamily: "Jost, sans-serif",
                      fontSize: "1rem",
                      fontWeight: 400,
                      color: "rgba(245,240,232,0.6)",
                      marginLeft: "0.4rem",
                    }}
                  >
                    / night
                  </span>
                </p>
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.75rem",
                    color: "rgba(245,240,232,0.5)",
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
                    color: "rgba(245,240,232,0.45)",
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
              { icon: Star, text: "Budget-Friendly Rates" },
              { icon: Shield, text: "Direct Booking" },
              { icon: MapPin, text: "I-75 Exit — Unadilla, GA" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={15} color="#C9A96E" />
                <span
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.78rem",
                    color: "rgba(245,240,232,0.7)",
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
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              fontWeight: 600,
              color: "#1C1C1C",
              letterSpacing: "0.02em",
            }}
          >
            Explore the King Room
          </h2>
        </div>
        {/* Horizontal scroll strip */}
        <div
          className="flex gap-4 overflow-x-auto pb-4"
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            msOverflowStyle: "none",
            scrollbarWidth: "thin",
          }}
          role="list"
          aria-label="King Room photo gallery"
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
                boxShadow: "0 6px 24px rgba(28,28,28,0.12)",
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
              {/* subtle overlay on bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "60px",
                  background: "linear-gradient(0deg, rgba(45,74,53,0.55) 0%, transparent 100%)",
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
      <Section background="white" paddingSize="lg" maxWidth="lg" withDivider>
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
            Common Questions
          </p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              fontWeight: 600,
              color: "#1C1C1C",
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
                borderRadius: "0.25rem",
                overflow: "hidden",
                backgroundColor: "#FDFAF6",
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
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1.15rem",
                    fontWeight: 600,
                    color: "#1C1C1C",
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
      </Section>

      {/* ── Related Room Suggestion ── */}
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
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              fontWeight: 600,
              color: "#1C1C1C",
              letterSpacing: "0.02em",
            }}
          >
            Explore Another Room Type
          </h2>
        </div>
        <div className="max-w-md mx-auto">
          <Card
            variant="service"
            imageSrc="https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            imageAlt="Double Room at Scottish Inns with two beds, ideal for families or groups"
            title="The Double Room"
            description="Need more sleeping space? The Double Room features two beds and is perfectly suited for families, small groups, or guests who prefer extra room to spread out — all at an equally affordable rate along I-75 in Unadilla, Georgia."
            ctaText="View Double Room"
            onCtaClick={() => {
              window.location.href = "/double-room";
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