"use client";

import { useState } from "react";
import Link from "next/link";
import Section from "@/components/Section";
import Button from "@/components/Button";
import {
  CalendarDays,
  Users,
  BedDouble,
  Crown,
  CheckCircle,
  Shield,
  MapPin,
  Clock,
  CreditCard,
  XCircle,
  ChevronDown,
  ChevronUp,
  Star,
  Wifi,
  Car,
  Coffee,
  ArrowRight,
} from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface BookNowClientProps {
  faqData: FAQItem[];
}

export default function BookNowClient({ faqData }: BookNowClientProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [roomType, setRoomType] = useState("king");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main style={{ backgroundColor: "#F5F0E8", fontFamily: "Jost, sans-serif" }}>
      {/* ── BOOKING HERO ─────────────────────────────────────────────── */}
      <section
        style={{ position: "relative", overflow: "hidden", minHeight: "420px" }}
        aria-labelledby="booking-hero-heading"
      >
        <img
          src="https://images.pexels.com/photos/9408443/pexels-photo-9408443.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Scottish Inns exterior at sunrise along the I-75 corridor in Unadilla, Georgia"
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
              "linear-gradient(135deg, rgba(45,74,53,0.88) 0%, rgba(28,28,28,0.75) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "1152px",
            margin: "0 auto",
            padding: "5rem 1.5rem 4rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              color: "#C9A96E",
              fontSize: "0.65rem",
              fontWeight: 700,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              marginBottom: "1rem",
              borderBottom: "1px solid rgba(201,169,110,0.4)",
              paddingBottom: "0.4rem",
            }}
          >
            Scottish Inns — Jimss Lodging LLC · Unadilla, Georgia
          </span>
          <h1
            id="booking-hero-heading"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#F5F0E8",
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              fontWeight: 600,
              lineHeight: 1.15,
              letterSpacing: "0.02em",
              margin: "0 0 1.25rem",
              maxWidth: "760px",
            }}
          >
            Reserve Your Room on the I‑75 Corridor
          </h1>
          <p
            style={{
              color: "rgba(245,240,232,0.82)",
              fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
              lineHeight: 1.7,
              maxWidth: "560px",
              margin: "0 0 2rem",
            }}
          >
            Affordable, comfortable overnight accommodations in Unadilla, GA.
            Pick your dates below and confirm your King or Double room in
            minutes.
          </p>
          <a
            href="#booking-widget"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "#C9A96E",
              color: "#1C1C1C",
              fontFamily: "Jost, sans-serif",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              padding: "0.9rem 2rem",
              borderRadius: "0.25rem",
              textDecoration: "none",
              boxShadow: "0 6px 20px rgba(201,169,110,0.4)",
              transition: "background-color 0.2s ease, box-shadow 0.2s ease",
            }}
          >
            Check Availability <ArrowRight size={14} />
          </a>
        </div>
      </section>

      {/* ── FLOATING BOOKING WIDGET ───────────────────────────────────── */}
      <section
        id="booking-widget"
        aria-labelledby="booking-widget-heading"
        style={{
          backgroundColor: "#2D4A35",
          borderTop: "3px solid #C9A96E",
          borderBottom: "3px solid #C9A96E",
        }}
      >
        <div
          style={{
            maxWidth: "1152px",
            margin: "0 auto",
            padding: "3rem 1.5rem",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2
              id="booking-widget-heading"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                color: "#F5F0E8",
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                fontWeight: 600,
                margin: "0 0 0.5rem",
                letterSpacing: "0.02em",
              }}
            >
              Check Availability
            </h2>
            <p
              style={{
                color: "rgba(245,240,232,0.65)",
                fontSize: "0.875rem",
                margin: 0,
              }}
            >
              Select your dates, guests, and room type to see what's available.
            </p>
          </div>

          <form
            onSubmit={handleCheckAvailability}
            aria-label="Room availability checker"
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                marginBottom: "1.25rem",
              }}
            >
              {/* Check-In */}
              <div>
                <label
                  htmlFor="check-in"
                  style={{
                    display: "block",
                    color: "#C9A96E",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                  }}
                >
                  Check-In Date
                </label>
                <div style={{ position: "relative" }}>
                  <CalendarDays
                    size={16}
                    color="#C9A96E"
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                  <input
                    id="check-in"
                    type="date"
                    required
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    style={{
                      width: "100%",
                      paddingLeft: "2.5rem",
                      paddingRight: "1rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      border: "1px solid rgba(201,169,110,0.4)",
                      borderRadius: "0.25rem",
                      backgroundColor: "rgba(245,240,232,0.08)",
                      color: checkIn ? "#F5F0E8" : "rgba(245,240,232,0.45)",
                      fontSize: "0.9rem",
                      outline: "none",
                      fontFamily: "Jost, sans-serif",
                      colorScheme: "dark",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              {/* Check-Out */}
              <div>
                <label
                  htmlFor="check-out"
                  style={{
                    display: "block",
                    color: "#C9A96E",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                  }}
                >
                  Check-Out Date
                </label>
                <div style={{ position: "relative" }}>
                  <CalendarDays
                    size={16}
                    color="#C9A96E"
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                  <input
                    id="check-out"
                    type="date"
                    required
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    style={{
                      width: "100%",
                      paddingLeft: "2.5rem",
                      paddingRight: "1rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      border: "1px solid rgba(201,169,110,0.4)",
                      borderRadius: "0.25rem",
                      backgroundColor: "rgba(245,240,232,0.08)",
                      color: checkOut ? "#F5F0E8" : "rgba(245,240,232,0.45)",
                      fontSize: "0.9rem",
                      outline: "none",
                      fontFamily: "Jost, sans-serif",
                      colorScheme: "dark",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              {/* Guests */}
              <div>
                <label
                  htmlFor="guests"
                  style={{
                    display: "block",
                    color: "#C9A96E",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                  }}
                >
                  Guests
                </label>
                <div style={{ position: "relative" }}>
                  <Users
                    size={16}
                    color="#C9A96E"
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                  <select
                    id="guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    style={{
                      width: "100%",
                      paddingLeft: "2.5rem",
                      paddingRight: "1rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      border: "1px solid rgba(201,169,110,0.4)",
                      borderRadius: "0.25rem",
                      backgroundColor: "#2D4A35",
                      color: "#F5F0E8",
                      fontSize: "0.9rem",
                      outline: "none",
                      fontFamily: "Jost, sans-serif",
                      appearance: "none",
                      cursor: "pointer",
                      boxSizing: "border-box",
                    }}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              {/* Room Type */}
              <div>
                <label
                  htmlFor="room-type"
                  style={{
                    display: "block",
                    color: "#C9A96E",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                  }}
                >
                  Room Type
                </label>
                <div style={{ position: "relative" }}>
                  <BedDouble
                    size={16}
                    color="#C9A96E"
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                  <select
                    id="room-type"
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    style={{
                      width: "100%",
                      paddingLeft: "2.5rem",
                      paddingRight: "1rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      border: "1px solid rgba(201,169,110,0.4)",
                      borderRadius: "0.25rem",
                      backgroundColor: "#2D4A35",
                      color: "#F5F0E8",
                      fontSize: "0.9rem",
                      outline: "none",
                      fontFamily: "Jost, sans-serif",
                      appearance: "none",
                      cursor: "pointer",
                      boxSizing: "border-box",
                    }}
                  >
                    <option value="king">King Room</option>
                    <option value="double">Double Room</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
              <button
                type="submit"
                style={{
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "1rem 3rem",
                  borderRadius: "0.25rem",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 6px 20px rgba(201,169,110,0.4)",
                  transition: "background-color 0.2s ease, box-shadow 0.2s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <CheckCircle size={16} />
                Check Availability
              </button>
            </div>

            {submitted && (
              <div
                role="alert"
                style={{
                  marginTop: "1.5rem",
                  backgroundColor: "rgba(201,169,110,0.12)",
                  border: "1px solid rgba(201,169,110,0.4)",
                  borderRadius: "0.25rem",
                  padding: "1rem 1.5rem",
                  color: "#F5F0E8",
                  fontSize: "0.875rem",
                  textAlign: "center",
                  lineHeight: 1.6,
                }}
              >
                <strong style={{ color: "#C9A96E" }}>
                  Your request has been received.
                </strong>{" "}
                For immediate confirmation, please contact Jimss Lodging LLC
                directly. Our team will assist you with your reservation for{" "}
                {roomType === "king" ? "a King Room" : "a Double Room"} in
                Unadilla, Georgia.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* ── ROOM TYPE QUICK REFERENCE ─────────────────────────────────── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span
            style={{
              display: "inline-block",
              color: "#C9A96E",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Accommodations
          </span>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#2D4A35",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 600,
              margin: "0 0 1rem",
              letterSpacing: "0.02em",
            }}
          >
            Room Type Quick Reference
          </h2>
          <p
            style={{
              color: "#5a5a5a",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            Choose the room that best fits your travel needs — both options
            offer a comfortable, clean overnight stop on the I-75 corridor.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {/* King Room */}
          <article
            style={{
              backgroundColor: "#fff",
              borderRadius: "0.25rem",
              overflow: "hidden",
              boxShadow: "0 4px 24px rgba(28,28,28,0.08)",
              border: "2px solid transparent",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#C9A96E";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 8px 32px rgba(201,169,110,0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "transparent";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 4px 24px rgba(28,28,28,0.08)";
            }}
          >
            <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
              <img
                src="https://images.pexels.com/photos/3755585/pexels-photo-3755585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="King room with a large bed at Scottish Inns Unadilla"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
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
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "0.25rem 0.65rem",
                  borderRadius: "0.25rem",
                }}
              >
                King Room
              </div>
            </div>
            <div style={{ padding: "1.75rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "1rem",
                }}
              >
                <Crown size={20} color="#C9A96E" />
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    color: "#1C1C1C",
                    margin: 0,
                  }}
                >
                  King Room
                </h3>
              </div>
              <p
                style={{
                  color: "#5a5a5a",
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  marginBottom: "1.25rem",
                }}
              >
                A spacious room with one king-sized bed — ideal for solo
                travelers or couples looking for extra comfort during an
                overnight stop on I-75.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {["King bed", "Private bathroom", "TV & Wi-Fi", "Ground floor options"].map(
                  (feat) => (
                    <li
                      key={feat}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.875rem",
                        color: "#3a3a3a",
                      }}
                    >
                      <CheckCircle size={14} color="#C9A96E" />
                      {feat}
                    </li>
                  )
                )}
              </ul>
              <Link
                href="/king-room"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  padding: "0.65rem 1.5rem",
                  borderRadius: "0.25rem",
                  textDecoration: "none",
                  boxShadow: "0 3px 10px rgba(201,169,110,0.3)",
                }}
              >
                View King Room
              </Link>
            </div>
          </article>

          {/* Double Room */}
          <article
            style={{
              backgroundColor: "#fff",
              borderRadius: "0.25rem",
              overflow: "hidden",
              boxShadow: "0 4px 24px rgba(28,28,28,0.08)",
              border: "2px solid transparent",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#C9A96E";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 8px 32px rgba(201,169,110,0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "transparent";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 4px 24px rgba(28,28,28,0.08)";
            }}
          >
            <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
              <img
                src="https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Double room with two beds at Scottish Inns Unadilla"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "1rem",
                  left: "1rem",
                  backgroundColor: "#2D4A35",
                  color: "#F5F0E8",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "0.25rem 0.65rem",
                  borderRadius: "0.25rem",
                }}
              >
                Double Room
              </div>
            </div>
            <div style={{ padding: "1.75rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "1rem",
                }}
              >
                <BedDouble size={20} color="#C9A96E" />
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    color: "#1C1C1C",
                    margin: 0,
                  }}
                >
                  Double Room
                </h3>
              </div>
              <p
                style={{
                  color: "#5a5a5a",
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  marginBottom: "1.25rem",
                }}
              >
                A practical room with two double beds — perfect for families,
                road-trip companions, or budget-conscious travelers needing two
                sleeping spaces.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {["Two double beds", "Private bathroom", "TV & Wi-Fi", "Family-friendly layout"].map(
                  (feat) => (
                    <li
                      key={feat}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.875rem",
                        color: "#3a3a3a",
                      }}
                    >
                      <CheckCircle size={14} color="#C9A96E" />
                      {feat}
                    </li>
                  )
                )}
              </ul>
              <Link
                href="/double-room"
                style={{
                  display: "inline-block",
                  backgroundColor: "#2D4A35",
                  color: "#F5F0E8",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  padding: "0.65rem 1.5rem",
                  borderRadius: "0.25rem",
                  textDecoration: "none",
                  boxShadow: "0 3px 10px rgba(45,74,53,0.3)",
                }}
              >
                View Double Room
              </Link>
            </div>
          </article>
        </div>
      </Section>

      {/* ── WHY BOOK DIRECT ───────────────────────────────────────────── */}
      <section
        style={{ backgroundColor: "#2D4A35" }}
        aria-labelledby="why-book-direct-heading"
      >
        <div
          style={{
            maxWidth: "1152px",
            margin: "0 auto",
            padding: "5rem 1.5rem",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span
              style={{
                display: "inline-block",
                color: "#C9A96E",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Book Direct Advantage
            </span>
            <h2
              id="why-book-direct-heading"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                color: "#F5F0E8",
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                fontWeight: 600,
                margin: "0 0 1rem",
                letterSpacing: "0.02em",
              }}
            >
              Why Book Directly With Us?
            </h2>
            <p
              style={{
                color: "rgba(245,240,232,0.7)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                maxWidth: "520px",
                margin: "0 auto",
              }}
            >
              Booking directly with Jimss Lodging LLC gives you a more
              seamless, personal experience from start to finish.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {[
              {
                icon: <Shield size={28} color="#C9A96E" />,
                title: "Direct Communication",
                desc: "Your reservation details go straight to the property — no third-party intermediary, no confusion.",
              },
              {
                icon: <CreditCard size={28} color="#C9A96E" />,
                title: "No Hidden Fees",
                desc: "Avoid the booking and service fees common on third-party travel platforms when you reserve directly.",
              },
              {
                icon: <CheckCircle size={28} color="#C9A96E" />,
                title: "Confirmed Accuracy",
                desc: "Your room type and dates are confirmed directly with the front desk, ensuring no booking gaps.",
              },
              {
                icon: <Star size={28} color="#C9A96E" />,
                title: "Best Available Rate",
                desc: "Direct bookings allow us to offer the most competitive rate without platform markups.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  backgroundColor: "rgba(245,240,232,0.06)",
                  border: "1px solid rgba(201,169,110,0.2)",
                  borderRadius: "0.25rem",
                  padding: "2rem 1.5rem",
                  textAlign: "center",
                  transition: "background-color 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(201,169,110,0.1)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(201,169,110,0.5)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(245,240,232,0.06)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(201,169,110,0.2)";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#F5F0E8",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    margin: "0 0 0.75rem",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: "rgba(245,240,232,0.65)",
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST INDICATORS ──────────────────────────────────────────── */}
      <Section background="white" paddingSize="lg" maxWidth="xl">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span
            style={{
              display: "inline-block",
              color: "#C9A96E",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Traveler Confidence
          </span>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#2D4A35",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 600,
              margin: "0 0 1rem",
              letterSpacing: "0.02em",
            }}
          >
            Built for I-75 Road Trippers
          </h2>
          <p
            style={{
              color: "#5a5a5a",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            Scottish Inns in Unadilla, Georgia is a dependable overnight stop
            for highway travelers, families, and budget-conscious guests.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
          }}
        >
          {[
            {
              icon: <MapPin size={32} color="#C9A96E" />,
              title: "I-75 Corridor Location",
              desc: "Conveniently located in Unadilla, Georgia — a natural overnight stop for travelers heading north or south on I-75 through middle Georgia.",
            },
            {
              icon: <Wifi size={32} color="#C9A96E" />,
              title: "Essential Amenities",
              desc: "Wi-Fi access, TV, and a clean, functional room to help you rest and recharge before the next leg of your journey.",
            },
            {
              icon: <Car size={32} color="#C9A96E" />,
              title: "Easy Parking Access",
              desc: "Ample on-site parking for cars, trucks, and road-trip vehicles — pull up and check in with ease.",
            },
            {
              icon: <Coffee size={32} color="#C9A96E" />,
              title: "Affordable Value",
              desc: "Straightforward, honest pricing for a clean, comfortable room without the resort fees or unnecessary extras.",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "2rem 1.5rem",
                borderRadius: "0.25rem",
                backgroundColor: "#F5F0E8",
                border: "1px solid rgba(201,169,110,0.15)",
              }}
            >
              <div style={{ marginBottom: "1.25rem" }}>{item.icon}</div>
              <h3
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "1.3rem",
                  fontWeight: 600,
                  color: "#2D4A35",
                  margin: "0 0 0.75rem",
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  color: "#5a5a5a",
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Local Relevance */}
        <div
          style={{
            marginTop: "3rem",
            backgroundColor: "#F5F0E8",
            border: "1px solid rgba(201,169,110,0.3)",
            borderLeft: "4px solid #C9A96E",
            borderRadius: "0.25rem",
            padding: "1.5rem 2rem",
          }}
        >
          <h3
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.3rem",
              fontWeight: 600,
              color: "#2D4A35",
              margin: "0 0 0.5rem",
            }}
          >
            Serving Unadilla, Georgia & the I-75 Service Area
          </h3>
          <p
            style={{
              color: "#5a5a5a",
              fontSize: "0.875rem",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Scottish Inns in Unadilla, Georgia provides a straightforward
            online booking experience for I-75 corridor travelers who need a
            reliable overnight stop in middle Georgia. The book-now page serves
            road-trip guests, families, and budget-conscious travelers passing
            through the Unadilla I-75 service area.
          </p>
          <p
            style={{
              color: "#5a5a5a",
              fontSize: "0.875rem",
              marginTop: "0.5rem",
              marginBottom: 0,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                color: "#2D4A35",
                fontWeight: 600,
              }}
            >
              <MapPin size={14} color="#C9A96E" />
              Unadilla, Georgia
            </span>{" "}
            — I-75 Corridor, Middle Georgia
          </p>
        </div>
      </Section>

      {/* ── POLICIES SUMMARY ──────────────────────────────────────────── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span
            style={{
              display: "inline-block",
              color: "#C9A96E",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Before You Book
          </span>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#2D4A35",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 600,
              margin: "0 0 1rem",
              letterSpacing: "0.02em",
            }}
          >
            Key Policies Summary
          </h2>
          <p
            style={{
              color: "#5a5a5a",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            Everything you need to know before completing your reservation at
            Scottish Inns Unadilla.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {[
            {
              icon: <Clock size={24} color="#C9A96E" />,
              title: "Check-In / Check-Out",
              items: [
                "Check-in: 2:00 PM",
                "Check-out: 11:00 AM",
                "Early check-in subject to availability",
                "Late check-out may incur fees",
              ],
            },
            {
              icon: <CreditCard size={24} color="#C9A96E" />,
              title: "Payment",
              items: [
                "Major credit cards accepted",
                "Cash payment options available",
                "Valid ID required at check-in",
                "Card held for incidentals at check-in",
              ],
            },
            {
              icon: <XCircle size={24} color="#C9A96E" />,
              title: "Cancellation",
              items: [
                "Cancellation policy applies",
                "Contact the property for details",
                "No-show charges may apply",
                "Modifications subject to availability",
              ],
            },
            {
              icon: <Shield size={24} color="#C9A96E" />,
              title: "General Policies",
              items: [
                "Non-smoking rooms available",
                "Pets — contact property",
                "Quiet hours: 10:00 PM – 7:00 AM",
                "Guests must be 18+ to check in",
              ],
            },
          ].map((section) => (
            <div
              key={section.title}
              style={{
                backgroundColor: "#fff",
                borderRadius: "0.25rem",
                padding: "1.75rem",
                boxShadow: "0 4px 16px rgba(28,28,28,0.06)",
                borderTop: "3px solid #C9A96E",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1.25rem",
                }}
              >
                {section.icon}
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    color: "#2D4A35",
                    margin: 0,
                  }}
                >
                  {section.title}
                </h3>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.6rem",
                }}
              >
                {section.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "#4a4a4a",
                      lineHeight: 1.5,
                    }}
                  >
                    <span
                      style={{
                        color: "#C9A96E",
                        fontWeight: 700,
                        flexShrink: 0,
                        marginTop: "1px",
                      }}
                    >
                      ›
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: "1.75rem",
            fontSize: "0.8rem",
            color: "#7a7a7a",
          }}
        >
          For complete policy details, visit our{" "}
          <Link
            href="/policies"
            style={{ color: "#C9A96E", textDecoration: "underline" }}
          >
            Policies page
          </Link>{" "}
          or contact Jimss Lodging LLC directly.
        </p>
      </Section>

      {/* ── FAQ ACCORDION ─────────────────────────────────────────────── */}
      <section
        style={{ backgroundColor: "#2D4A35" }}
        aria-labelledby="faq-heading"
      >
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            padding: "5rem 1.5rem",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span
              style={{
                display: "inline-block",
                color: "#C9A96E",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Common Questions
            </span>
            <h2
              id="faq-heading"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                color: "#F5F0E8",
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                fontWeight: 600,
                margin: "0 0 1rem",
                letterSpacing: "0.02em",
              }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            {faqData.map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "rgba(245,240,232,0.06)",
                  border: "1px solid rgba(201,169,110,0.25)",
                  borderRadius: "0.25rem",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1.25rem 1.5rem",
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
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "#F5F0E8",
                      lineHeight: 1.4,
                    }}
                  >
                    {item.question}
                  </span>
                  <span style={{ flexShrink: 0, color: "#C9A96E" }}>
                    {openFaq === idx ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </span>
                </button>
                {openFaq === idx && (
                  <div
                    style={{
                      padding: "0 1.5rem 1.25rem",
                      borderTop: "1px solid rgba(201,169,110,0.15)",
                    }}
                  >
                    <p
                      style={{
                        color: "rgba(245,240,232,0.75)",
                        fontSize: "0.9rem",
                        lineHeight: 1.7,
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

      {/* ── FINAL CTA ─────────────────────────────────────────────────── */}
      <section
        style={{ position: "relative", overflow: "hidden" }}
        aria-labelledby="final-cta-heading"
      >
        <img
          src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Open I-75 highway at sunset through middle Georgia"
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
              "linear-gradient(135deg, rgba(45,74,53,0.92) 0%, rgba(28,28,28,0.85) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "800px",
            margin: "0 auto",
            padding: "6rem 1.5rem",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              color: "#C9A96E",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Your Stay Awaits
          </span>
          <h2
            id="final-cta-heading"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#F5F0E8",
              fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
              fontWeight: 600,
              margin: "0 0 1.25rem",
              lineHeight: 1.2,
              letterSpacing: "0.02em",
            }}
          >
            Ready to Reserve Your Room?
          </h2>
          <p
            style={{
              color: "rgba(245,240,232,0.78)",
              fontSize: "clamp(0.9rem, 2vw, 1.05rem)",
              lineHeight: 1.7,
              maxWidth: "520px",
              margin: "0 auto 2.5rem",
            }}
          >
            Secure your comfortable overnight stop at Scottish Inns in
            Unadilla, Georgia. King and Double rooms are waiting — check
            availability and confirm your dates today.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              justifyContent: "center",
            }}
          >
            <a
              href="#booking-widget"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "1rem 2.5rem",
                borderRadius: "0.25rem",
                textDecoration: "none",
                boxShadow: "0 6px 20px rgba(201,169,110,0.4)",
                transition: "background-color 0.2s ease",
              }}
            >
              <CheckCircle size={16} />
              Check Availability
            </a>
            <Link
              href="/rooms-and-rates"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "transparent",
                color: "#F5F0E8",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "1rem 2.5rem",
                borderRadius: "0.25rem",
                textDecoration: "none",
                border: "1px solid rgba(245,240,232,0.4)",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
              }}
            >
              View Rooms & Rates
            </Link>
          </div>
          <p
            style={{
              marginTop: "2rem",
              color: "rgba(245,240,232,0.5)",
              fontSize: "0.78rem",
              letterSpacing: "0.05em",
            }}
          >
            Scottish Inns — Jimss Lodging LLC · Unadilla, Georgia · I-75 Corridor
          </p>
        </div>
      </section>
    </main>
  );
}