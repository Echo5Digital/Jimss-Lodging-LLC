"use client";

import { useState } from "react";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Button from "@/components/Button";
import {
  BedDouble,
  Users,
  Wifi,
  Tv,
  Wind,
  Coffee,
  ShowerHead,
  ParkingSquare,
  Snowflake,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface Props {
  faqItems: FaqItem[];
}

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Double Room interior with two beds at Scottish Inns Unadilla",
  },
  {
    src: "https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Two full beds with fresh linens in the Double Room",
  },
  {
    src: "https://images.pexels.com/photos/8082217/pexels-photo-8082217.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Television and dresser area in the Double Room",
  },
  {
    src: "https://images.pexels.com/photos/3769715/pexels-photo-3769715.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Clean bathroom with fresh towels in the Double Room",
  },
  {
    src: "https://images.pexels.com/photos/2889618/pexels-photo-2889618.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Natural light through window in the Double Room at Scottish Inns",
  },
  {
    src: "https://images.pexels.com/photos/10398735/pexels-photo-10398735.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Exterior parking and room access at Scottish Inns Unadilla",
  },
];

const amenities = [
  { icon: BedDouble, label: "Two Full Beds" },
  { icon: Users, label: "Sleeps Up to 4" },
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Tv, label: "Flat-Screen TV" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Snowflake, label: "In-Room Climate Control" },
  { icon: Coffee, label: "Coffee Maker" },
  { icon: ShowerHead, label: "Private Bathroom" },
  { icon: ParkingSquare, label: "Free Parking" },
  { icon: CheckCircle2, label: "Daily Housekeeping" },
];

export default function DoubleRoomClient({ faqItems }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ── Room Hero ─────────────────────────────────────────────────── */}
      <section
        style={{ position: "relative", width: "100%", overflow: "hidden" }}
        aria-label="Double Room hero"
      >
        <div style={{ position: "relative", width: "100%", minHeight: "520px" }}>
          <img
            src="https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Welcoming Double Room at Scottish Inns Unadilla with two comfortable beds"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          {/* Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(28,28,28,0.78) 0%, rgba(28,28,28,0.45) 60%, rgba(28,28,28,0.2) 100%)",
            }}
          />
          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              minHeight: "520px",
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
                fontSize: "0.65rem",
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
                fontFamily: "Cormorant Garamond, serif",
                color: "#F5F0E8",
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "0.02em",
                maxWidth: "600px",
                marginBottom: "1.25rem",
              }}
            >
              Double Room
            </h1>
            <p
              style={{
                color: "rgba(245,240,232,0.85)",
                fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                lineHeight: 1.75,
                maxWidth: "480px",
                fontFamily: "Jost, sans-serif",
                marginBottom: "2rem",
              }}
            >
              Two beds, flexible for the whole family or travel companions.
              Affordable comfort right off I-75 in middle Georgia.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book-now"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.85rem 2rem",
                  borderRadius: "0.25rem",
                  boxShadow: "0 4px 16px rgba(201,169,110,0.4)",
                  fontFamily: "Jost, sans-serif",
                  transition: "background-color 0.2s ease",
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
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.85rem 2rem",
                  borderRadius: "0.25rem",
                  border: "1px solid rgba(245,240,232,0.5)",
                  fontFamily: "Jost, sans-serif",
                }}
              >
                All Rooms
              </Link>
            </div>
          </div>
        </div>
      </section>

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
                fontFamily: "Cormorant Garamond, serif",
                color: "#1C1C1C",
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                fontWeight: 600,
                letterSpacing: "0.02em",
                marginBottom: "1.25rem",
                lineHeight: 1.2,
              }}
            >
              Designed for Flexibility &amp; Value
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
              The Double Room features two full-sized beds, making it the ideal
              choice for families traveling with children, pairs of road-trip
              companions, or any guests who simply prefer having extra sleeping
              space during their overnight stay.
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
              Thoughtfully furnished with practical amenities, the Double Room
              keeps you comfortable without unnecessary expense — a smart,
              budget-conscious choice along the I-75 corridor in Unadilla,
              Georgia.
            </p>
            {/* Spec chips */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: BedDouble, text: "2 Full Beds" },
                { icon: Users, text: "Sleeps Up to 4" },
                { icon: MapPin, text: "I-75 Corridor, Unadilla GA" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    backgroundColor: "#2D4A35",
                    color: "#F5F0E8",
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
              boxShadow: "0 8px 40px rgba(28,28,28,0.12)",
            }}
          >
            <img
              src="https://images.pexels.com/photos/14011098/pexels-photo-14011098.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Two comfortable full beds in the Double Room at Scottish Inns Unadilla"
              style={{
                width: "100%",
                aspectRatio: "4/3",
                objectFit: "cover",
                display: "block",
              }}
            />
            {/* Gold accent border */}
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
          {/* Image first on desktop (reversed) */}
          <div
            style={{
              position: "relative",
              borderRadius: "0.25rem",
              overflow: "hidden",
              boxShadow: "0 8px 40px rgba(28,28,28,0.12)",
            }}
            className="order-2 md:order-1"
          >
            <img
              src="https://images.pexels.com/photos/9068384/pexels-photo-9068384.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Furnishings and work area inside the Double Room at Scottish Inns"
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

          {/* Text */}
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
                fontFamily: "Cormorant Garamond, serif",
                color: "#1C1C1C",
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
                "Two full-sized beds with fresh linens",
                "Private bathroom with shower and daily towels",
                "Flat-screen television for entertainment",
                "Individual climate control (heating & A/C)",
                "In-room coffee maker for morning convenience",
                "Ample storage and closet space",
                "Ground-floor and upper-floor options subject to availability",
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
        customBackground="#2D4A35"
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
          Included With Every Stay
        </p>
        <h2
          style={{
            fontFamily: "Cormorant Garamond, serif",
            color: "#F5F0E8",
            fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            fontWeight: 600,
            letterSpacing: "0.02em",
            marginBottom: "0.5rem",
          }}
        >
          Double Room Amenities
        </h2>
        <div
          style={{
            width: "48px",
            height: "2px",
            backgroundColor: "#C9A96E",
            margin: "0 auto 2.5rem",
          }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
          {amenities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              style={{
                backgroundColor: "rgba(245,240,232,0.07)",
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
                  "rgba(245,240,232,0.07)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(201,169,110,0.25)";
              }}
            >
              <Icon size={26} color="#C9A96E" strokeWidth={1.5} />
              <span
                style={{
                  color: "#F5F0E8",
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
          Reserve Your Room
        </p>
        <h2
          style={{
            fontFamily: "Cormorant Garamond, serif",
            color: "#1C1C1C",
            fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            fontWeight: 600,
            letterSpacing: "0.02em",
            marginBottom: "0.5rem",
          }}
        >
          Double Room Rate &amp; Availability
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
            backgroundColor: "#F5F0E8",
            borderRadius: "0.25rem",
            border: "1px solid rgba(201,169,110,0.3)",
            boxShadow: "0 8px 32px rgba(28,28,28,0.08)",
            overflow: "hidden",
          }}
        >
          {/* Rate display */}
          <div
            style={{
              backgroundColor: "#2D4A35",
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
                  color: "rgba(245,240,232,0.65)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontFamily: "Jost, sans-serif",
                  marginBottom: "0.25rem",
                }}
              >
                Starting From
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
                <span
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#C9A96E",
                    fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
                    fontWeight: 600,
                    lineHeight: 1,
                  }}
                >
                  Budget-Friendly
                </span>
              </div>
              <p
                style={{
                  color: "rgba(245,240,232,0.55)",
                  fontSize: "0.78rem",
                  fontFamily: "Jost, sans-serif",
                  marginTop: "0.4rem",
                }}
              >
                Per night · Subject to availability
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["Two Full Beds", "Free Parking Included", "Free Wi-Fi"].map(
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
                        color: "#F5F0E8",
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

          {/* Booking CTA */}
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
              Check dates and confirm your reservation instantly through our
              booking page. The Double Room is popular with I-75 road-trip
              families — book early to secure your preferred dates.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/book-now"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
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
                  color: "#2D4A35",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.95rem 2.5rem",
                  borderRadius: "0.25rem",
                  border: "1px solid #2D4A35",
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
      <Section background="default" paddingSize="lg" maxWidth="2xl">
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
            Photo Gallery
          </p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            Preview the Double Room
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              style={{
                position: "relative",
                borderRadius: "0.25rem",
                overflow: "hidden",
                boxShadow: "0 4px 16px rgba(28,28,28,0.1)",
                aspectRatio: "4/3",
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1)";
                }}
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/gallery"
            style={{
              display: "inline-block",
              backgroundColor: "transparent",
              color: "#2D4A35",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "0.85rem 2rem",
              borderRadius: "0.25rem",
              border: "1px solid #2D4A35",
              fontFamily: "Jost, sans-serif",
            }}
          >
            View Full Gallery
          </Link>
        </div>
      </Section>

      {/* ── FAQ Section ───────────────────────────────────────────────── */}
      <Section background="white" paddingSize="lg" maxWidth="lg">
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
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            Double Room FAQ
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
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          {faqItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                border: "1px solid rgba(201,169,110,0.3)",
                borderRadius: "0.25rem",
                overflow: "hidden",
                backgroundColor: "#F5F0E8",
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
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#1C1C1C",
                    fontSize: "1.1rem",
                    fontWeight: 600,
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
      </Section>

      {/* ── Related Room Suggestion ────────────────────────────────────── */}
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
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            Explore Another Room Option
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

        <div className="max-w-md mx-auto">
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: "0.25rem",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(28,28,28,0.1)",
              border: "1px solid rgba(201,169,110,0.2)",
            }}
          >
            <div
              style={{ position: "relative", width: "100%", aspectRatio: "16/9" }}
            >
              <img
                src="https://images.pexels.com/photos/3755585/pexels-photo-3755585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="King Room with a large king-size bed at Scottish Inns Unadilla"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "1rem",
                  left: "1rem",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "0.3rem 0.7rem",
                  borderRadius: "0.25rem",
                  fontFamily: "Jost, sans-serif",
                }}
              >
                Alternative
              </div>
            </div>
            <div style={{ padding: "1.75rem" }}>
              <h3
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  color: "#1C1C1C",
                  fontSize: "1.6rem",
                  fontWeight: 600,
                  marginBottom: "0.75rem",
                  lineHeight: 1.2,
                }}
              >
                King Room
              </h3>
              <p
                style={{
                  color: "#4a4a4a",
                  fontSize: "0.9rem",
                  lineHeight: 1.75,
                  fontFamily: "Jost, sans-serif",
                  marginBottom: "1.5rem",
                }}
              >
                Prefer a single spacious king-size bed? The King Room at
                Scottish Inns is perfect for couples or solo travelers who value
                extra room and a premium sleeping experience along the I-75
                corridor.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                {["1 King Bed", "Sleeps 2", "Free Parking", "Free Wi-Fi"].map(
                  (tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: "#F5F0E8",
                        color: "#2D4A35",
                        fontSize: "0.72rem",
                        fontFamily: "Jost, sans-serif",
                        letterSpacing: "0.05em",
                        padding: "0.3rem 0.75rem",
                        borderRadius: "0.25rem",
                        border: "1px solid rgba(45,74,53,0.2)",
                      }}
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
              <Link
                href="/king-room"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.85rem 2rem",
                  borderRadius: "0.25rem",
                  boxShadow: "0 4px 14px rgba(201,169,110,0.35)",
                  fontFamily: "Jost, sans-serif",
                }}
              >
                View King Room
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}