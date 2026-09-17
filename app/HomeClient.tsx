"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Car,
  DollarSign,
  BedDouble,
  Heart,
  Wifi,
  Coffee,
  ParkingSquare,
  Wind,
  Star,
  ChevronDown,
  ChevronUp,
  Moon,
  Zap,
  Shield,
  Phone,
} from "lucide-react";
import Section from "@/components/Section";
import Card from "@/components/Card";
import { gildaDisplay, barlowCondensed } from "./homeFonts";

interface FaqItem {
  question: string;
  answer: string;
}

interface HomeClientProps {
  faqData: FaqItem[];
}

const GOLD = "#C9A96E";
const GREEN = "#2D4A35";
const INK = "#1C1C1C";
const CREAM = "#FAF8F4";
const BODY = "#6b6b64";
const BORDER = "#ECE6D9";

const HERO_VIDEOS = ["/hero-video-1.mp4", "/hero-video-2.mp4", "/hero-video-3.mp4"];

export default function HomeClient({ faqData }: HomeClientProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeVideo) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeVideo]);

  const handleCheckAvailability = () => {
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: String(guests),
    });
    window.location.href = `/book-now?${params.toString()}`;
  };

  const trustItems = [
    {
      icon: Car,
      title: "Easy I-75 Access",
      desc: "Step right off the interstate. No winding detours — just fast, effortless access to your room from I-75.",
    },
    {
      icon: DollarSign,
      title: "Affordable Rates",
      desc: "Budget-friendly pricing without sacrificing comfort. Great value for road-trippers, families, and business travelers alike.",
    },
    {
      icon: BedDouble,
      title: "Comfortable Rooms",
      desc: "Rest easy in well-appointed King and Double rooms designed to recharge you for the miles ahead.",
    },
    {
      icon: Heart,
      title: "Southern Hospitality",
      desc: "A warm welcome awaits every guest. We know what travelers need and make sure you feel at home.",
    },
  ];

  const rooms = [
    {
      name: "Luxury Room, 1 King Bed",
      image: "/hotel/luxury-room/luxury-room-1.jpg",
      alt: "Renovated Luxury Room at Scottish Inns Unadilla with a king bed and clean furnishings",
      desc: "A renovated king room for solo travelers or couples who want extra space to stretch out after a long day on the road.",
      href: "/luxury-room",
    },
    {
      name: "Deluxe Room",
      image: "/hotel/deluxe-room/deluxe-room-1.jpg",
      alt: "Renovated Deluxe Room at Scottish Inns Unadilla with two double beds ideal for families or groups",
      desc: "A renovated room for families and groups traveling together, with two double beds for a comfortable night's rest.",
      href: "/deluxe-room",
    },
    {
      name: "Basic Single Room",
      image: "/hotel/basic-single-room/basic-single-room-1.jpg",
      alt: "Basic Single Room at Scottish Inns Unadilla with 1 king bed",
      desc: "Our most budget-friendly room with 1 king bed — a simple, practical choice for solo travelers or couples.",
      href: "/basic-single-room",
    },
    {
      name: "Basic Double Room",
      image: "/hotel/basic-double-room/basic-double-room-1.jpg",
      alt: "Basic Double Room at Scottish Inns Unadilla with two double beds",
      desc: "Two double beds at our most budget-friendly rate — a practical option for travel companions.",
      href: "/basic-double-room",
    },
  ];

  const amenities = [
    { icon: Wifi, label: "Free Wi-Fi" },
    { icon: ParkingSquare, label: "Free Parking" },
    { icon: Coffee, label: "Morning Coffee" },
    { icon: Wind, label: "A/C & Heat" },
    { icon: Moon, label: "24-Hr Front Desk" },
    { icon: Zap, label: "Fast Check-In" },
    { icon: Shield, label: "Safe & Secure" },
    { icon: BedDouble, label: "Fresh Linens" },
  ];

  const reviews = [
    {
      quote:
        "Exactly what we needed after a long drive down I-75. Clean room, friendly staff, and great price. We'll definitely stop here again on our next trip.",
      author: "Michael T.",
      role: "Road Trip Traveler",
      rating: 5,
    },
    {
      quote:
        "Super convenient location right off the highway. Checked in quick, slept great, and was back on the road by 7am. Can't ask for more at this price.",
      author: "Sandra R.",
      role: "Family Vacationer",
      rating: 5,
    },
    {
      quote:
        "Comfortable beds and a really helpful front desk team. This is a hidden gem on the I-75 stretch through Georgia. Solid value for the money.",
      author: "James K.",
      role: "Business Traveler",
      rating: 4,
    },
  ];

  const cities = [
    { name: "Atlanta", direction: "North", miles: "~115 mi", note: "Via I-75 N" },
    { name: "Macon", direction: "North", miles: "~38 mi", note: "Via I-75 N" },
    { name: "Unadilla", direction: "Here", miles: "You Are Here", note: "Scottish Inns" },
    { name: "Cordele", direction: "South", miles: "~22 mi", note: "Via I-75 S" },
    { name: "Valdosta", direction: "South", miles: "~110 mi", note: "Via I-75 S" },
    { name: "Florida Border", direction: "South", miles: "~165 mi", note: "Via I-75 S" },
  ];

  const eyebrowStyle: React.CSSProperties = {
    color: GOLD,
    fontFamily: "Jost, sans-serif",
    letterSpacing: "0.22em",
  };

  const headingStyle: React.CSSProperties = {
    fontFamily: "Cormorant Garamond, serif",
    color: GREEN,
    fontWeight: 600,
  };

  return (
    <>
      {/* ── HERO: 100vh full-bleed banner ── */}
      <section
        className={`${gildaDisplay.variable} ${barlowCondensed.variable} relative flex flex-col justify-end`}
        aria-label="Hero"
        style={{ height: "100vh", minHeight: "680px", background: INK }}
      >
        <div className="absolute inset-0 z-0">
          {HERO_VIDEOS.map((src, idx) => (
            <video
              key={src}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={src}
              muted
              playsInline
              preload="auto"
              onEnded={() => setActiveVideo((idx + 1) % HERO_VIDEOS.length)}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
              style={{ opacity: activeVideo === idx ? 1 : 0 }}
            />
          ))}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(28,28,28,0.55) 0%, rgba(28,28,28,0.35) 40%, rgba(28,28,28,0.75) 100%)",
            }}
          />
        </div>

        {/* Vertical reservation number, left edge */}
        <div
          className="hidden md:flex absolute left-6 top-1/2 z-10 flex-col items-center gap-4"
          style={{ transform: "translateY(-50%)" }}
        >
          <a
            href="tel:+14787830000"
            className="flex items-center gap-3"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              color: "#F5F0E8",
              textDecoration: "none",
              fontFamily: "var(--font-barlow-condensed), sans-serif",
            }}
          >
            <span
              className="uppercase"
              style={{ letterSpacing: "0.3em", fontSize: "0.7rem", color: GOLD, fontWeight: 500 }}
            >
              Reservation
            </span>
            <span style={{ fontFamily: "var(--font-gilda-display), serif", fontSize: "1.4rem", letterSpacing: "0.04em" }}>
              +1 (478) 783-0000
            </span>
          </a>
          <a
            href="tel:+14787830000"
            aria-label="Call Scottish Inns"
            className="flex items-center justify-center rounded-full transition-colors duration-200"
            style={{
              width: "3rem",
              height: "3rem",
              border: "1px solid rgba(245,240,232,0.5)",
              color: "#F5F0E8",
            }}
          >
            <Phone size={16} />
          </a>
        </div>

        {/* Centered content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-28">
          <p
            className="uppercase mb-5"
            style={{
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              color: GOLD,
              letterSpacing: "0.3em",
              fontSize: "0.85rem",
              fontWeight: 500,
            }}
          >
            Unadilla, Georgia &nbsp;·&nbsp; I-75 Corridor
          </p>
          <h1
            className="leading-tight mb-8 max-w-4xl uppercase"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F5F0E8",
              fontSize: "clamp(2.4rem, 6vw, 3.8rem)",
              letterSpacing: "0.04em",
              fontWeight: 400,
            }}
          >
            Your Ideal Stop
            <br />
            Along I-75
          </h1>
          <Link
            href="/rooms-and-rates"
            className="inline-block uppercase transition-all duration-200"
            style={{
              border: "1px solid rgba(245,240,232,0.6)",
              color: "#F5F0E8",
              padding: "1rem 2.5rem",
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              letterSpacing: "0.28em",
              fontSize: "0.8rem",
              fontWeight: 500,
            }}
          >
            Rooms &amp; Rates
          </Link>
        </div>

        {/* Booking bar docked at the bottom edge of the 100vh hero */}
        <div className="relative z-10 w-full flex justify-center px-4 pb-6 md:px-6">
          <div
            className="w-full max-w-4xl flex flex-col sm:flex-row items-stretch"
            style={{
              background: "#fff",
              boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
            }}
          >
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3">
              <div className="px-5 py-3 border-b sm:border-b-0 sm:border-r" style={{ borderColor: BORDER }}>
                <label
                  htmlFor="check-in"
                  className="block text-xs mb-1"
                  style={{ color: "#8a8a80", fontFamily: "Jost, sans-serif" }}
                >
                  Check in
                </label>
                <input
                  id="check-in"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full border-0 p-0 text-sm outline-none bg-transparent"
                  style={{ fontFamily: "Jost, sans-serif", color: INK }}
                />
              </div>
              <div className="px-5 py-3 border-b sm:border-b-0 sm:border-r" style={{ borderColor: BORDER }}>
                <label
                  htmlFor="check-out"
                  className="block text-xs mb-1"
                  style={{ color: "#8a8a80", fontFamily: "Jost, sans-serif" }}
                >
                  Check out
                </label>
                <input
                  id="check-out"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border-0 p-0 text-sm outline-none bg-transparent"
                  style={{ fontFamily: "Jost, sans-serif", color: INK }}
                />
              </div>
              <div className="px-5 py-3">
                <label
                  htmlFor="guests"
                  className="block text-xs mb-1"
                  style={{ color: "#8a8a80", fontFamily: "Jost, sans-serif" }}
                >
                  Guests
                </label>
                <select
                  id="guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full border-0 p-0 text-sm outline-none bg-transparent"
                  style={{ fontFamily: "Jost, sans-serif", color: INK }}
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} Guest{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              onClick={handleCheckAvailability}
              className="uppercase tracking-widest text-xs font-bold px-8 py-4 sm:py-0 transition-all duration-200"
              style={{
                backgroundColor: GOLD,
                color: INK,
                fontFamily: "Jost, sans-serif",
                letterSpacing: "0.15em",
                minWidth: "180px",
              }}
            >
              Check Now
            </button>
          </div>
        </div>
      </section>

      {/* ── WHY STOP HERE ── */}
      <Section background="custom" customBackground={CREAM} paddingSize="lg" maxWidth="xl" id="why-stop-here">
        <div className="text-center mb-12">
          <p className="uppercase tracking-widest text-xs font-semibold mb-3" style={eyebrowStyle}>
            Why Travelers Choose Us
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Why Stop at Scottish Inns?
          </h2>
          <div className="mx-auto mt-4" style={{ height: "2px", width: "60px", background: GOLD, borderRadius: "1px" }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => (
            <Card key={item.title} variant="service" icon={item.icon} title={item.title} description={item.desc} />
          ))}
        </div>
      </Section>

      {/* ── ROOM SHOWCASE (Cappa-style cards) ── */}
      <Section background="white" paddingSize="lg" maxWidth="xl" id="rooms">
        <div className="mb-12">
          <p
            className="uppercase mb-3"
            style={{
              color: "#9a9a90",
              fontFamily: "Jost, sans-serif",
              letterSpacing: "0.3em",
              fontSize: "0.7rem",
              fontWeight: 600,
            }}
          >
            Scottish Inns Unadilla
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(2rem, 4vw, 3rem)" }}>Rooms &amp; Rates</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {rooms.map((room) => (
            <div key={room.name} className="group relative overflow-hidden" style={{ height: "420px" }}>
              <img
                src={room.image}
                alt={room.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(0deg, rgba(28,28,28,0.75) 0%, rgba(28,28,28,0.05) 55%, rgba(28,28,28,0) 100%)",
                }}
              />

              {/* Book tag, top-right */}
              <Link
                href="/book-now"
                className="absolute top-0 right-6 flex items-center justify-center uppercase transition-colors duration-200"
                style={{
                  background: "rgba(28,28,28,0.55)",
                  color: "#F5F0E8",
                  writingMode: "vertical-rl",
                  padding: "1rem 0.65rem",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.25em",
                  fontWeight: 600,
                }}
              >
                Book
              </Link>

              {/* Name + details, bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p
                  className="uppercase mb-1"
                  style={{ color: GOLD, fontFamily: "Jost, sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", fontWeight: 600 }}
                >
                  Check Availability for Rate
                </p>
                <div className="flex items-end justify-between gap-4">
                  <h3 style={{ ...headingStyle, color: "#F5F0E8", fontSize: "1.7rem" }}>{room.name}</h3>
                  <Link
                    href={room.href}
                    className="flex items-center gap-1.5 uppercase whitespace-nowrap pb-1"
                    style={{ color: "#F5F0E8", fontFamily: "Jost, sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", fontWeight: 600 }}
                  >
                    Details <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── I-75 LOCATION SECTION ── */}
      <Section background="custom" customBackground={CREAM} paddingSize="lg" maxWidth="xl" id="location">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 w-full">
            <div
              className="relative rounded overflow-hidden"
              style={{ border: `1px solid ${BORDER}`, minHeight: "380px", borderRadius: "0.5rem" }}
            >
              <img
                src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Map showing Scottish Inns location along the I-75 corridor in Georgia between Macon and Valdosta"
                className="w-full h-full object-cover"
                style={{ minHeight: "380px" }}
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, rgba(28,28,28,0.15) 0%, rgba(28,28,28,0.45) 100%)" }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-0">
                <div
                  className="absolute left-1/2 top-0 bottom-0"
                  style={{
                    width: "3px",
                    background:
                      "linear-gradient(180deg, rgba(201,169,110,0.3) 0%, #C9A96E 40%, #C9A96E 60%, rgba(201,169,110,0.3) 100%)",
                    transform: "translateX(-50%)",
                  }}
                />
                <div className="absolute top-6 flex items-center gap-2" style={{ left: "50%", transform: "translateX(-50%)" }}>
                  <div className="w-3 h-3 rounded-full border-2" style={{ background: "#fff", borderColor: GOLD }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#fff", fontFamily: "Jost, sans-serif", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
                  >
                    Macon (~38 mi N)
                  </span>
                </div>
                <div
                  className="absolute flex flex-col items-center gap-1"
                  style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: GOLD, boxShadow: "0 0 0 6px rgba(201,169,110,0.3)" }}
                  >
                    <MapPin size={14} color={INK} />
                  </div>
                  <span
                    className="text-xs font-bold uppercase tracking-wider px-2 py-0.5"
                    style={{ background: GOLD, color: INK, borderRadius: "0.15rem", fontFamily: "Jost, sans-serif", whiteSpace: "nowrap" }}
                  >
                    Scottish Inns · Unadilla, GA
                  </span>
                </div>
                <div className="absolute bottom-6 flex items-center gap-2" style={{ left: "50%", transform: "translateX(-50%)" }}>
                  <div className="w-3 h-3 rounded-full border-2" style={{ background: "#fff", borderColor: GOLD }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#fff", fontFamily: "Jost, sans-serif", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
                  >
                    Valdosta (~110 mi S)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <p className="uppercase tracking-widest text-xs font-semibold mb-3" style={eyebrowStyle}>
              Serving the I-75 Corridor
            </p>
            <h2 className="mb-5" style={{ ...headingStyle, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}>
              Perfectly Placed on Your Georgia Drive
            </h2>
            <p className="mb-6 text-sm leading-relaxed" style={{ color: BODY, fontFamily: "Jost, sans-serif" }}>
              Located in Unadilla, Georgia along the I-75 corridor, Scottish Inns serves travelers
              driving through middle Georgia who need a convenient, affordable place to rest. Its
              position between Macon and Valdosta makes it an accessible stop for anyone traveling
              the length of the I-75 service area in Georgia.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {[
                "Direct I-75 access — quick exit, quick return",
                "Midpoint between Macon & Valdosta",
                "Ideal overnight stop for Florida-bound travelers",
                "Easy to find, easy to love",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 flex-shrink-0 flex items-center justify-center mt-0.5"
                    style={{ background: "rgba(201,169,110,0.15)", borderRadius: "0.15rem" }}
                  >
                    <MapPin size={12} color={GOLD} />
                  </div>
                  <span className="text-sm" style={{ color: BODY, fontFamily: "Jost, sans-serif" }}>
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact-and-location"
              className="inline-block uppercase tracking-widest text-xs font-bold px-8 py-3.5 transition-all duration-200"
              style={{
                backgroundColor: GREEN,
                color: "#fff",
                borderRadius: "0.25rem",
                fontFamily: "Jost, sans-serif",
                letterSpacing: "0.2em",
              }}
            >
              Get Directions
            </Link>
          </div>
        </div>
      </Section>

      {/* ── AMENITIES STRIP ── */}
      <section style={{ background: "#fff" }} aria-label="Amenities Highlight">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <p className="uppercase tracking-widest text-xs font-semibold mb-2" style={eyebrowStyle}>
              On-Site Conveniences
            </p>
            <h2 style={{ ...headingStyle, fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)" }}>
              Everything a Traveler Needs
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5">
            {amenities.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                <div
                  className="w-14 h-14 flex items-center justify-center"
                  style={{ background: CREAM, borderRadius: "0.4rem", border: `1px solid ${BORDER}` }}
                >
                  <Icon size={22} color={GOLD} strokeWidth={1.5} />
                </div>
                <span
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: GREEN, fontFamily: "Jost, sans-serif" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/amenities"
              className="inline-block uppercase tracking-widest text-xs font-bold px-8 py-3.5 transition-all duration-200"
              style={{ border: `1px solid ${GREEN}`, color: GREEN, borderRadius: "0.25rem", fontFamily: "Jost, sans-serif", letterSpacing: "0.2em" }}
            >
              See All Amenities
            </Link>
          </div>
        </div>
      </section>

      {/* ── GUEST REVIEWS ── */}
      <Section background="custom" customBackground={CREAM} paddingSize="lg" maxWidth="xl" id="reviews">
        <div className="text-center mb-12">
          <p className="uppercase tracking-widest text-xs font-semibold mb-3" style={eyebrowStyle}>
            Guest Reviews
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(2rem, 4vw, 3rem)" }}>What Travelers Are Saying</h2>
          <div className="mx-auto mt-4 mb-3" style={{ height: "2px", width: "60px", background: GOLD, borderRadius: "1px" }} />
          <div className="flex items-center justify-center gap-2 mt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={20} fill={GOLD} color={GOLD} />
            ))}
            <span className="ml-2 text-sm font-semibold" style={{ color: GREEN, fontFamily: "Jost, sans-serif" }}>
              4.7 / 5.0 Average Rating
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card
              key={review.author}
              variant="testimonial"
              title={review.quote}
              author={review.author}
              authorRole={review.role}
              rating={review.rating}
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/reviews"
            className="inline-block uppercase tracking-widest text-xs font-bold px-8 py-3.5 transition-all duration-200"
            style={{ backgroundColor: GREEN, color: "#fff", borderRadius: "0.25rem", fontFamily: "Jost, sans-serif", letterSpacing: "0.2em" }}
          >
            Read All Reviews
          </Link>
        </div>
      </Section>

      {/* ── NEARBY CITIES JOURNEY TIMELINE ── */}
      <Section background="white" paddingSize="lg" maxWidth="lg" id="nearby-cities" centered>
        <div className="text-center mb-12">
          <p className="uppercase tracking-widest text-xs font-semibold mb-3" style={eyebrowStyle}>
            Your I-75 Journey
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(2rem, 4vw, 3rem)" }}>Georgia Cities Along Your Route</h2>
          <div className="mx-auto mt-4 mb-3" style={{ height: "2px", width: "60px", background: GOLD, borderRadius: "1px" }} />
          <p className="text-sm mt-4 max-w-xl mx-auto" style={{ color: BODY, fontFamily: "Jost, sans-serif" }}>
            Use Scottish Inns in Unadilla as your base or rest stop. See how close you are to key
            Georgia destinations along I-75.
          </p>
        </div>

        <div className="relative flex flex-col items-center">
          <div
            className="absolute top-0 bottom-0 left-1/2 w-0.5 hidden md:block"
            style={{
              background: "linear-gradient(180deg, rgba(201,169,110,0.15) 0%, #C9A96E 20%, #C9A96E 80%, rgba(201,169,110,0.15) 100%)",
              transform: "translateX(-50%)",
            }}
          />

          <div className="w-full flex flex-col gap-4 relative z-10">
            {cities.map((city, idx) => {
              const isHere = city.direction === "Here";
              const isLeft = idx % 2 === 0;
              return (
                <div key={city.name} className={`flex items-center gap-4 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}>
                  <div
                    className={`flex-1 py-3 px-5 ${isLeft ? "md:text-right" : "md:text-left"} text-left`}
                    style={{
                      background: isHere ? "rgba(201,169,110,0.1)" : CREAM,
                      border: isHere ? `1px solid ${GOLD}` : `1px solid ${BORDER}`,
                      borderRadius: "0.25rem",
                    }}
                  >
                    <p
                      className="font-semibold text-base"
                      style={{ fontFamily: "Cormorant Garamond, serif", color: isHere ? GOLD : GREEN, fontSize: "1.15rem" }}
                    >
                      {city.name}
                      {isHere && (
                        <span
                          className="ml-2 text-xs uppercase tracking-wider font-bold px-2 py-0.5"
                          style={{ background: GOLD, color: INK, borderRadius: "0.15rem", fontFamily: "Jost, sans-serif" }}
                        >
                          You Are Here
                        </span>
                      )}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "#9a9a90", fontFamily: "Jost, sans-serif" }}>
                      {city.note}
                    </p>
                  </div>

                  <div
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{
                      background: isHere ? GOLD : "#fff",
                      border: `2px solid ${isHere ? GOLD : "rgba(201,169,110,0.5)"}`,
                      boxShadow: isHere ? "0 0 0 5px rgba(201,169,110,0.2)" : "none",
                      zIndex: 1,
                    }}
                  >
                    {isHere && <div className="w-2 h-2 rounded-full" style={{ background: INK }} />}
                  </div>

                  <div className={`flex-1 py-2 px-4 ${isLeft ? "md:text-left" : "md:text-right"} text-right`}>
                    <span
                      className="text-xs font-semibold uppercase tracking-wide"
                      style={{ color: isHere ? GOLD : "#9a9a90", fontFamily: "Jost, sans-serif" }}
                    >
                      {city.miles}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            href="/nearby-cities"
            className="inline-block uppercase tracking-widest text-xs font-bold px-8 py-3.5 transition-all duration-200"
            style={{ border: `1px solid ${GREEN}`, color: GREEN, borderRadius: "0.25rem", fontFamily: "Jost, sans-serif", letterSpacing: "0.2em" }}
          >
            Explore Nearby Cities
          </Link>
        </div>
      </Section>

      {/* ── FINAL BOOKING CTA ── */}
      <section className="relative overflow-hidden" aria-label="Book Your Stay" style={{ background: GREEN }}>
        <img
          src="https://images.pexels.com/photos/26840825/pexels-photo-26840825.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Warm and inviting hotel room at Scottish Inns Unadilla, Georgia"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.18 }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(45,74,53,0.92) 0%, rgba(28,28,28,0.88) 100%)" }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 text-center">
          <p className="uppercase tracking-widest text-xs font-semibold mb-4" style={{ color: GOLD, fontFamily: "Jost, sans-serif" }}>
            Reserve Your Room Tonight
          </p>
          <h2
            className="mb-5"
            style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.2rem, 5vw, 3.5rem)", color: "#F5F0E8", fontWeight: 600 }}
          >
            Ready to Rest?
            <br />
            <span style={{ color: GOLD }}>Book Your Stay at Scottish Inns</span>
          </h2>
          <p className="text-sm leading-relaxed mb-10 max-w-xl mx-auto" style={{ color: "rgba(245,240,232,0.78)", fontFamily: "Jost, sans-serif" }}>
            Don&apos;t let another exit pass you by. Affordable rooms, I-75 convenience, and Southern
            hospitality are waiting for you in Unadilla, Georgia. Your most comfortable stop on
            I-75 is just a click away.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/book-now"
              className="inline-block uppercase tracking-widest text-xs font-bold px-10 py-4 transition-all duration-200"
              style={{ backgroundColor: GOLD, color: INK, borderRadius: "0.25rem", fontFamily: "Jost, sans-serif", letterSpacing: "0.22em", boxShadow: "0 6px 20px rgba(201,169,110,0.45)" }}
            >
              Book Now
            </Link>
            <Link
              href="/rooms-and-rates"
              className="inline-block uppercase tracking-widest text-xs font-semibold px-10 py-4 transition-all duration-200"
              style={{ border: "1px solid rgba(245,240,232,0.4)", color: "#F5F0E8", borderRadius: "0.25rem", fontFamily: "Jost, sans-serif", letterSpacing: "0.22em" }}
            >
              View Rates
            </Link>
          </div>
        </div>
      </section>

      {/* ── LOCAL RELEVANCE ── */}
      <section style={{ background: "#fff", borderTop: `1px solid ${BORDER}` }} aria-label="Serving the I-75 corridor in Unadilla, Georgia">
        <div className="max-w-4xl mx-auto px-6 py-10 text-center">
          <h2 className="mb-3" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.6rem", color: GREEN, fontWeight: 600 }}>
            Serving the I-75 Corridor in Unadilla, Georgia
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: BODY, fontFamily: "Jost, sans-serif" }}>
            Located in <strong>Unadilla, Georgia</strong> along the I-75 corridor, Scottish Inns
            serves travelers driving through middle Georgia who need a convenient, affordable place
            to rest. Its position between Macon and Valdosta makes it an accessible stop for anyone
            traveling the length of the I-75 service area in Georgia.
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <Section background="custom" customBackground={CREAM} paddingSize="md" maxWidth="lg" id="faq">
        <div className="text-center mb-10">
          <p className="uppercase tracking-widest text-xs font-semibold mb-3" style={eyebrowStyle}>
            Common Questions
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)" }}>Frequently Asked Questions</h2>
          <div className="mx-auto mt-4" style={{ height: "2px", width: "60px", background: GOLD, borderRadius: "1px" }} />
        </div>

        <div className="flex flex-col gap-3">
          {faqData.map((item, idx) => (
            <div key={idx} style={{ border: `1px solid ${BORDER}`, borderRadius: "0.25rem", overflow: "hidden", background: "#fff" }}>
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200"
                style={{ background: openFaq === idx ? "rgba(201,169,110,0.06)" : "#fff", cursor: "pointer", border: "none" }}
                aria-expanded={openFaq === idx}
              >
                <span className="font-semibold text-sm" style={{ color: GREEN, fontFamily: "Jost, sans-serif" }}>
                  {item.question}
                </span>
                {openFaq === idx ? (
                  <ChevronUp size={18} color={GOLD} className="flex-shrink-0 ml-4" />
                ) : (
                  <ChevronDown size={18} color={GOLD} className="flex-shrink-0 ml-4" />
                )}
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5" style={{ background: "rgba(201,169,110,0.04)", borderTop: `1px solid ${BORDER}` }}>
                  <p className="text-sm leading-relaxed pt-4" style={{ color: BODY, fontFamily: "Jost, sans-serif" }}>
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
