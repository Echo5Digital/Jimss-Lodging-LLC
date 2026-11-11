"use client";

import { useState, useRef, useEffect, type CSSProperties } from "react";
import Link from "next/link";
import {
  MapPin,
  Car,
  DollarSign,
  BedDouble,
  Heart,
  Wifi,
  ParkingSquare,
  Wind,
  ChevronDown,
  ChevronUp,
  Moon,
  Shield,
  Phone,
  Star,
  Quote,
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
const GREEN = "#222222";
const INK = "#222222";
const CREAM = "#F8F5F0";
const BODY = "#6b6b64";
const BORDER = "#ECE6D9";

const HERO_VIDEOS = ["/hero-video-1.mp4", "/hero-video-2.mp4", "/hero-video-3.mp4"];

// Decorative gold squares scattered behind the room showcase cards.
const ROOM_ACCENTS: CSSProperties[] = [
  { top: "14%", left: "-2.5%" },
  { top: "40%", right: "-3%" },
  { bottom: "16%", left: "46%" },
  { bottom: "2%", right: "8%" },
];

interface ReviewData {
  quote: string;
  author: string;
  role: string;
  rating: number;
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function ReviewCard({ review }: { review: ReviewData }) {
  return (
    <div
      style={{
        background: "rgba(34,34,34,0.6)",
        border: "1px solid rgba(201,169,110,0.28)",
        borderRadius: "0.5rem",
        padding: "1.75rem",
        backdropFilter: "blur(8px)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center rounded-full flex-shrink-0"
            style={{
              width: "2.25rem",
              height: "2.25rem",
              border: `1px solid ${GOLD}`,
              color: GOLD,
              fontFamily: "Jost, sans-serif",
              fontSize: "0.75rem",
              fontWeight: 700,
            }}
          >
            {getInitials(review.author)}
          </div>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={13}
                fill={i < review.rating ? GOLD : "none"}
                color={GOLD}
              />
            ))}
          </div>
        </div>
        <Quote size={22} color={GOLD} style={{ opacity: 0.6, flexShrink: 0 }} aria-hidden="true" />
      </div>
      <p
        className="mb-5"
        style={{
          fontFamily: "Jost, sans-serif",
          color: "rgba(248,245,240,0.82)",
          fontSize: "0.88rem",
          lineHeight: 1.7,
        }}
      >
        {review.quote}
      </p>
      <p
        style={{
          fontFamily: "Jost, sans-serif",
          color: GOLD,
          fontSize: "0.9rem",
          fontWeight: 700,
        }}
      >
        {review.author}
      </p>
      <p
        style={{
          fontFamily: "Jost, sans-serif",
          color: "rgba(248,245,240,0.5)",
          fontSize: "0.75rem",
          marginTop: "0.1rem",
        }}
      >
        {review.role}
      </p>
    </div>
  );
}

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
    {
      icon: ParkingSquare,
      label: "Free Parking",
      desc: "Ample on-site parking at no extra charge — pull up right outside your room.",
    },
    {
      icon: Wifi,
      label: "Free Wi-Fi",
      desc: "Complimentary wireless internet throughout your stay, in every room.",
    },
    {
      icon: BedDouble,
      label: "Fresh Linens",
      desc: "Fresh bed sheets and towels for every guest, refreshed with daily housekeeping.",
    },
    {
      icon: Wind,
      label: "A/C & Heat",
      desc: "Individual in-room climate control, so your room is exactly as warm or cool as you like.",
    },
    {
      icon: Moon,
      label: "24-Hour Front Desk",
      desc: "Our front desk is staffed around the clock for check-in and any questions.",
    },
    {
      icon: Shield,
      label: "Safe & Secure",
      desc: "A well-lit, monitored property along I-75 — rest easy from the moment you arrive.",
    },
  ];

  const reviews = [
    {
      quote:
        "Great experience — the manager is on top of everything. We were in one of the newly remodeled rooms, everything was clean, and the bed was comfortable for an affordable price…",
      author: "Billy Poindexter",
      role: "Guest Review",
      rating: 5,
    },
    {
      quote:
        "I got in late and rang the doorbell — the manager instantly opened the door. The room was completely remodeled and very clean. I will definitely stay again.",
      author: "Doug Martin",
      role: "Guest Review",
      rating: 5,
    },
    {
      quote:
        "I found this place through Expedia and I'm so glad I did. The room is so clean, and the gentleman who runs the place is friendly, professional and accommodating…",
      author: "Liezl Camacho",
      role: "Guest Review",
      rating: 5,
    },
    {
      quote:
        "We were broken down on the highway about two miles south of the hotel and this happened to be the closest place. Alan was such a gentleman, very patient and helpful! I am so pleased with the room — the renovations have been turning out beautifully…",
      author: "Veronica Michael",
      role: "Guest Review",
      rating: 5,
    },
    {
      quote:
        "It was very nice, I actually enjoyed the hospitality especially for a last minute stay — they really helped me.",
      author: "Jeffery Street",
      role: "Guest Review",
      rating: 5,
    },
    {
      quote:
        "The man that runs the motel was awesome! The room was very nice and comfy and clean.",
      author: "Beverly",
      role: "Guest Review",
      rating: 5,
    },
  ];

  const featuredReviews = reviews.slice(0, 3);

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
    fontFamily: "var(--font-gilda-display), serif",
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
                "linear-gradient(180deg, rgba(34,34,34,0.55) 0%, rgba(34,34,34,0.35) 40%, rgba(34,34,34,0.75) 100%)",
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
              color: "#F8F5F0",
              textDecoration: "none",
              fontFamily: "var(--font-gilda-display), serif",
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
              border: "1px solid rgba(248,245,240,0.5)",
              color: "#F8F5F0",
            }}
          >
            <Phone size={16} />
          </a>
        </div>

        {/* Centered content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-28 pointer-events-none">
          <p
            className="uppercase mb-5"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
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
              color: "#F8F5F0",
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
            className="inline-block uppercase transition-all duration-200 pointer-events-auto"
            style={{
              border: "1px solid rgba(248,245,240,0.6)",
              color: "#F8F5F0",
              padding: "1rem 2.5rem",
              fontFamily: "var(--font-gilda-display), serif",
              letterSpacing: "0.28em",
              fontSize: "0.8rem",
              fontWeight: 500,
            }}
          >
            Rooms &amp; Rates
          </Link>
        </div>

        {/* Faint white logo watermark over the bottom-right pavement area */}
        <img
          src="/hotel/exterior/brand-scottish-inns.png"
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute z-10 pointer-events-none select-none"
          style={{
            right: "6%",
            bottom: "8%",
            width: "200px",
            height: "auto",
            filter: "brightness(0) invert(1)",
            opacity: 0.9,
          }}
        />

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
                  style={{ fontFamily: "Jost, sans-serif", color: INK, minHeight: "32px" }}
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
                  style={{ fontFamily: "Jost, sans-serif", color: INK, minHeight: "32px" }}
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
                  style={{ fontFamily: "Jost, sans-serif", color: INK, minHeight: "32px" }}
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
      <Section background="white" paddingSize="lg" maxWidth="xl" id="why-stop-here">
        <div className="mb-10">
          <p
            className="uppercase tracking-widest text-xs font-semibold mb-3"
            style={{ ...eyebrowStyle, letterSpacing: "0.25em" }}
          >
            Our Services
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(2rem, 4vw, 2.75rem)" }}>
            Why Stop at Scottish Inns?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="relative overflow-hidden"
              style={{
                background: "#fff",
                border: `1px solid ${BORDER}`,
                borderRadius: "0.15rem",
                padding: "2.25rem 1.75rem",
              }}
            >
              {/* faint watermark icon */}
              <Icon
                size={110}
                color={GOLD}
                strokeWidth={1}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: "-1.25rem",
                  bottom: "-1.25rem",
                  opacity: 0.06,
                  pointerEvents: "none",
                }}
              />
              <div className="relative">
                <Icon size={26} color={GOLD} strokeWidth={1.25} className="mb-6" />
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: INK,
                    fontSize: "1.4rem",
                    fontWeight: 600,
                    marginBottom: "0.65rem",
                  }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: BODY, fontFamily: "Jost, sans-serif", lineHeight: 1.7 }}
                >
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── ROOM SHOWCASE (tiled-pattern staggered cards) ── */}
      <section
        id="rooms"
        className="relative w-full"
        style={{ backgroundColor: "#FFFFFF", overflow: "hidden" }}
      >
        {/* Faint tiled square texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "url('/square.svg')",
            backgroundRepeat: "repeat",
            backgroundSize: "120px 120px",
            opacity: 0.5,
          }}
        />

        <div className="relative mx-auto w-full max-w-6xl py-16 px-4 md:py-28 md:px-8">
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

          {/* Floating gold accent squares (decorative) */}
          {ROOM_ACCENTS.map((accent, i) => (
            <img
              key={i}
              src="/square-gold.svg"
              alt=""
              aria-hidden="true"
              className="hidden md:block absolute pointer-events-none select-none"
              style={{ ...accent, width: "72px", height: "72px" }}
            />
          ))}

          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {rooms.map((room, i) => (
              <div
                key={room.name}
                className="group relative overflow-hidden"
                style={{
                  height: i % 2 === 0 ? "clamp(340px, 42vw, 470px)" : "clamp(300px, 36vw, 400px)",
                  marginTop: i % 2 === 1 ? "clamp(0px, 6vw, 72px)" : undefined,
                }}
              >
                <img
                  src={room.image}
                  alt={room.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(34,34,34,0.75) 0%, rgba(34,34,34,0.05) 55%, rgba(34,34,34,0) 100%)",
                  }}
                />

                {/* Book tag, top-right */}
                <Link
                  href="/book-now"
                  className="absolute top-0 right-6 flex items-center justify-center uppercase transition-colors duration-200"
                  style={{
                    background: "rgba(34,34,34,0.55)",
                    color: "#F8F5F0",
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
                    <h3 style={{ ...headingStyle, color: "#F8F5F0", fontSize: "1.7rem" }}>{room.name}</h3>
                    <Link
                      href={room.href}
                      className="flex items-center gap-1.5 uppercase whitespace-nowrap pb-1"
                      style={{ color: "#F8F5F0", fontFamily: "Jost, sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", fontWeight: 600, minHeight: "44px" }}
                    >
                      Details <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/rooms-and-rates"
              className="inline-flex items-center uppercase"
              style={{
                color: INK,
                fontFamily: "Jost, sans-serif",
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
                fontWeight: 600,
                borderBottom: `1px solid ${GOLD}`,
                paddingBottom: "0.4rem",
                minHeight: "44px",
              }}
            >
              View More
            </Link>
          </div>
        </div>
      </section>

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
                style={{ background: "linear-gradient(180deg, rgba(34,34,34,0.15) 0%, rgba(34,34,34,0.45) 100%)" }}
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
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="mb-12">
            <p className="uppercase tracking-widest text-xs font-semibold mb-2" style={eyebrowStyle}>
              On-Site Conveniences
            </p>
            <h2 style={{ ...headingStyle, fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)" }}>
              Everything a Traveler Needs
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: BORDER }}>
            {amenities.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="relative overflow-hidden p-8"
                style={{ background: "#fff" }}
              >
                {/* faint watermark icon */}
                <Icon
                  size={128}
                  color={GOLD}
                  strokeWidth={1}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    right: "-1.25rem",
                    bottom: "-1.25rem",
                    opacity: 0.06,
                    pointerEvents: "none",
                  }}
                />
                <div className="relative">
                  <Icon size={26} color={GOLD} strokeWidth={1.5} className="mb-5" />
                  <h3
                    style={{
                      fontFamily: "var(--font-gilda-display), serif",
                      color: GREEN,
                      fontSize: "1.3rem",
                      fontWeight: 600,
                      marginBottom: "0.6rem",
                    }}
                  >
                    {label}
                  </h3>
                  <p
                    className="text-sm"
                    style={{ color: BODY, fontFamily: "Jost, sans-serif", lineHeight: 1.65 }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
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
      <section
        className={`${gildaDisplay.variable} relative overflow-hidden`}
        aria-label="Guest Reviews"
        style={{ minHeight: "100vh" }}
        id="reviews"
      >
        {/* Background photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hotel/exterior/reviewbg.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(20,20,20,0.88) 0%, rgba(20,20,20,0.72) 45%, rgba(20,20,20,0.45) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28">
          {/* Eyebrow + heading */}
          {/* <div className="flex items-center gap-4 mb-6">
            <span
              className="uppercase"
              style={{
                fontFamily: "Jost, sans-serif",
                color: GOLD,
                letterSpacing: "0.25em",
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              Real Guests. Real Experiences.
            </span>
          </div> */}
          <h2
            className="mb-6 max-w-2xl"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontStyle: "italic",
              color: "#F8F5F0",
              fontSize: "clamp(2.4rem, 5.5vw, 3.75rem)",
              lineHeight: 1.1,
              fontWeight: 400,
            }}
          >
            What Travelers
            <br />
            <span style={{ color: GOLD }}>Are Saying</span>
          </h2>
          <p
            className="max-w-xl mb-12"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.8)",
              fontSize: "0.95rem",
              lineHeight: 1.75,
            }}
          >
            Our guests love the clean rooms, friendly staff, and convenient
            location. Here&apos;s what a few of them had to say about their
            stay at Scottish Inns Unadilla.
          </p>

          {/* Review cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.author} review={review} />
            ))}
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap items-center gap-8 md:gap-10 mb-12">
            <div className="flex items-center gap-3">
              <BedDouble size={28} color={GOLD} strokeWidth={1.5} />
            </div>
            <div
              className="hidden sm:block"
              style={{ width: "1px", height: "36px", background: "rgba(248,245,240,0.25)" }}
            />
            <div>
              <p style={{ fontFamily: "var(--font-gilda-display), serif", color: "#F8F5F0", fontSize: "1.9rem", fontWeight: 700, lineHeight: 1 }}>
                5.0 <span style={{ fontFamily: "Jost, sans-serif", color: "rgba(248,245,240,0.5)", fontSize: "1rem", fontWeight: 400 }}>/ 5.0</span>
              </p>
              <p
                className="uppercase"
                style={{ fontFamily: "Jost, sans-serif", color: "rgba(248,245,240,0.6)", fontSize: "0.72rem", letterSpacing: "0.1em", marginTop: "0.3rem" }}
              >
                Average Rating
              </p>
            </div>
            <div
              className="hidden sm:block"
              style={{ width: "1px", height: "36px", background: "rgba(248,245,240,0.25)" }}
            />
            <a
              href="https://maps.app.goo.gl/tLHhrdd3L2PFbFKP7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 no-underline"
              aria-label="Read our reviews on Google (opens in a new tab)"
            >
              <div
                className="flex items-center justify-center rounded-full flex-shrink-0"
                style={{ width: "2rem", height: "2rem", background: GOLD, color: INK, fontFamily: "Jost, sans-serif", fontWeight: 700, fontSize: "1.1rem" }}
              >
                G
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-gilda-display), serif", color: "#F8F5F0", fontSize: "1.9rem", fontWeight: 700, lineHeight: 1 }}>
                  100<span style={{ color: GOLD }}>+</span>
                </p>
                <p
                  className="uppercase"
                  style={{ fontFamily: "Jost, sans-serif", color: "rgba(248,245,240,0.6)", fontSize: "0.72rem", letterSpacing: "0.1em", marginTop: "0.3rem" }}
                >
                  Google Reviews
                </p>
              </div>
            </a>
          </div>

          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 uppercase tracking-widest text-xs font-bold px-8 py-3.5 transition-all duration-200"
            style={{
              backgroundColor: GOLD,
              color: INK,
              borderRadius: "0.25rem",
              fontFamily: "Jost, sans-serif",
              letterSpacing: "0.2em",
            }}
          >
            Read All Reviews <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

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
                      style={{ fontFamily: "var(--font-gilda-display), serif", color: isHere ? GOLD : GREEN, fontSize: "1.15rem" }}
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
          style={{ background: "linear-gradient(135deg, rgba(34,34,34,0.92) 0%, rgba(34,34,34,0.88) 100%)" }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 text-center">
          <p className="uppercase tracking-widest text-xs font-semibold mb-4" style={{ color: GOLD, fontFamily: "Jost, sans-serif" }}>
            Reserve Your Room Tonight
          </p>
          <h2
            className="mb-5"
            style={{ fontFamily: "var(--font-gilda-display), serif", fontSize: "clamp(2.2rem, 5vw, 3.5rem)", color: "#F8F5F0", fontWeight: 600 }}
          >
            Ready to Rest?
            <br />
            <span style={{ color: GOLD }}>Book Your Stay at Scottish Inns</span>
          </h2>
          <p className="text-sm leading-relaxed mb-10 max-w-xl mx-auto" style={{ color: "rgba(248,245,240,0.78)", fontFamily: "Jost, sans-serif" }}>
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
              style={{ border: "1px solid rgba(248,245,240,0.4)", color: "#F8F5F0", borderRadius: "0.25rem", fontFamily: "Jost, sans-serif", letterSpacing: "0.22em" }}
            >
              View Rates
            </Link>
          </div>
        </div>
      </section>

      {/* ── LOCAL RELEVANCE ── */}
      <section style={{ background: "#fff", borderTop: `1px solid ${BORDER}` }} aria-label="Serving the I-75 corridor in Unadilla, Georgia">
        <div className="max-w-4xl mx-auto px-6 py-10 text-center">
          <h2 className="mb-3" style={{ fontFamily: "var(--font-gilda-display), serif", fontSize: "1.6rem", color: GREEN, fontWeight: 600 }}>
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
      <section id="faq" className="relative w-full overflow-hidden">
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
            <p className="uppercase tracking-widest text-xs font-semibold mb-3" style={eyebrowStyle}>
              Common Questions
            </p>
            <h2 style={{ ...headingStyle, fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)" }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {faqData.map((item, idx) => (
              <div
                key={idx}
                style={{
                  border: `1px solid ${BORDER}`,
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 4px 16px rgba(34,34,34,0.08)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200"
                  style={{ background: openFaq === idx ? "rgba(201,169,110,0.1)" : "transparent", cursor: "pointer", border: "none" }}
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
                  <div className="px-6 pb-5" style={{ background: "rgba(201,169,110,0.06)", borderTop: `1px solid ${BORDER}` }}>
                    <p className="text-sm leading-relaxed pt-4" style={{ color: BODY, fontFamily: "Jost, sans-serif" }}>
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
