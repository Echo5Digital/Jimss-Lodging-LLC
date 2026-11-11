"use client";

import Link from "next/link";
import {
  BedDouble,
  Users,
  Wifi,
  Tv,
  Wind,
  Coffee,
  Car,
  ShieldCheck,
  MapPin,
  Star,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import Section from "@/components/Section";

interface FAQItem {
  question: string;
  answer: string;
}

interface Props {
  faqData: FAQItem[];
}

const rooms = [
  {
    id: "luxury",
    type: "Luxury Room, 1 King Bed",
    tagline: "Renovated comfort for solo travelers & couples",
    image: "/hotel/luxury-room/luxury-room-1.jpg",
    imageAlt: "Luxury Room, 1 King Bed at Scottish Inns Unadilla with sage green bedding and modern décor",
    occupancy: "Sleeps Up to 3",
    beds: "1 King Bed",
    features: [
      "King bed with fresh bed sheets",
      "Private bathroom with shower/tub combo",
      "36-inch TV with cable channels",
      "Free Wi-Fi access",
      "Air conditioning & heating",
      "Daily housekeeping",
    ],
    rate: "Check availability for rate",
    rateNote: "Best rate guaranteed direct",
    ctaHref: "/book-now",
    detailHref: "/luxury-room",
    highlight: true,
  },
  {
    id: "deluxe",
    type: "Deluxe Room",
    tagline: "Renovated, ideal for families & groups traveling together",
    image: "/hotel/deluxe-room/deluxe-room-1.jpg",
    imageAlt: "Deluxe Room at Scottish Inns Unadilla with two double beds and modern décor",
    occupancy: "Sleeps Up to 4",
    beds: "2 Double Beds",
    features: [
      "Two double beds with fresh bed sheets",
      "Private bathroom with shower/tub combo",
      "36-inch TV with cable channels",
      "Free Wi-Fi access",
      "Air conditioning & heating",
      "Daily housekeeping",
    ],
    rate: "Check availability for rate",
    rateNote: "Best rate guaranteed direct",
    ctaHref: "/book-now",
    detailHref: "/deluxe-room",
    highlight: false,
  },
  {
    id: "basic-single",
    type: "Basic Single Room",
    tagline: "Our most budget-friendly room for solo travelers & couples",
    image: "/hotel/basic-single-room/basic-single-room-1.jpg",
    imageAlt: "Basic Single Room at Scottish Inns Unadilla with 1 king bed",
    occupancy: "Sleeps Up to 2",
    beds: "1 King Bed",
    features: [
      "230 sq. ft. room",
      "King bed with fresh bed sheets",
      "Private bathroom with shower/tub combo",
      "36-inch TV with cable channels",
      "Free Wi-Fi & coffee/tea maker",
      "Daily housekeeping",
    ],
    rate: "Check availability for rate",
    rateNote: "Best rate guaranteed direct",
    ctaHref: "/book-now",
    detailHref: "/basic-single-room",
    highlight: false,
  },
  {
    id: "basic-double",
    type: "Basic Double Room",
    tagline: "Budget-friendly option for travel companions",
    image: "/hotel/basic-double-room/basic-double-room-1.jpg",
    imageAlt: "Basic Double Room at Scottish Inns Unadilla with two double beds",
    occupancy: "Sleeps Up to 2",
    beds: "2 Double Beds",
    features: [
      "230 sq. ft. room",
      "Two double beds with fresh bed sheets",
      "Private bathroom with shower/tub combo",
      "36-inch TV with cable channels",
      "Free Wi-Fi & coffee/tea maker",
      "Daily housekeeping",
    ],
    rate: "Check availability for rate",
    rateNote: "Best rate guaranteed direct",
    ctaHref: "/book-now",
    detailHref: "/basic-double-room",
    highlight: false,
  },
];

const amenities = [
  { icon: Wifi, label: "Free Wi-Fi", note: "In all rooms" },
  { icon: Tv, label: "HD Television", note: "Cable included" },
  { icon: Wind, label: "Climate Control", note: "A/C & Heat" },
  { icon: Coffee, label: "Coffee Maker", note: "In every room" },
  { icon: Car, label: "Free Parking", note: "On-site lot" },
  { icon: ShieldCheck, label: "24-hr Front Desk", note: "Always available" },
  { icon: MapPin, label: "I-75 Access", note: "Easy on/off ramp" },
  { icon: Star, label: "No Hidden Fees", note: "Transparent pricing" },
];

export default function RoomsAndRatesClient({ faqData }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#222222" }}
        aria-labelledby="rooms-hero-heading"
      >
        <img
          src="/hotel/exterior/exterior-entrance.jpg"
          alt="Scottish Inns exterior in Unadilla, Georgia — welcoming travelers along I-75"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.18 }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(34,34,34,0.5) 0%, rgba(34,34,34,0.92) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 md:py-28 text-center">
          <p
            className="text-xs uppercase tracking-widest mb-4 font-medium"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Accommodations
          </p>
          <h1
            id="rooms-hero-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6"
            style={{ fontFamily: "var(--font-gilda-display), serif", color: "#F8F5F0" }}
          >
            Rooms &amp; Rates
          </h1>
          <div
            className="w-16 h-px mx-auto mb-6"
            style={{ backgroundColor: "#C9A96E" }}
            aria-hidden="true"
          />
          <p
            className="text-sm md:text-base leading-relaxed max-w-2xl mx-auto"
            style={{
              color: "rgba(248,245,240,0.82)",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Whether you're passing through on I-75 or settling in for a longer stay in middle Georgia, Scottish Inns offers clean, comfortable rooms at honest prices — no surprises, just solid value and Southern hospitality.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book-now"
              className="inline-block px-10 py-4 text-xs uppercase tracking-widest font-bold rounded-[0.25rem] transition-all duration-200"
              style={{
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                boxShadow: "0 4px 16px rgba(201,169,110,0.4)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#b8905a";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#C9A96E";
              }}
            >
              Book Now
            </Link>
            <a
              href="#room-showcase"
              className="inline-block px-10 py-4 text-xs uppercase tracking-widest font-bold rounded-[0.25rem] border transition-all duration-200"
              style={{
                backgroundColor: "transparent",
                color: "#C9A96E",
                borderColor: "#C9A96E",
                fontFamily: "Jost, sans-serif",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "rgba(201,169,110,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "transparent";
              }}
            >
              View Rooms
            </a>
          </div>
        </div>
      </section>

      {/* ── Room Comparison Showcase ──────────────────────────────── */}
      <Section
        id="room-showcase"
        background="default"
        paddingSize="lg"
        maxWidth="xl"
      >
        <div className="text-center mb-12">
          <p
            className="text-xs uppercase tracking-widest mb-3 font-medium"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Choose Your Room
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold mb-4"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
            }}
          >
            Four Room Types, Built for Every Traveler
          </h2>
          <p
            className="text-sm leading-relaxed max-w-xl mx-auto"
            style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
          >
            From our renovated Luxury and Deluxe rooms to our budget-friendly Basic rooms — whether you're traveling alone, as a couple, or with the whole family.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {rooms.map((room, idx) => (
            <article
              key={room.id}
              className={`flex flex-col ${idx % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-0 rounded-[0.25rem] overflow-hidden`}
              style={{
                boxShadow:
                  "0 8px 40px rgba(34,34,34,0.10), 0 2px 8px rgba(34,34,34,0.06)",
                backgroundColor: "#fff",
              }}
              aria-label={`${room.type} details`}
            >
              {/* Image */}
              <div className="relative lg:w-1/2 min-h-[260px] md:min-h-[340px] overflow-hidden">
                <img
                  src={room.image}
                  alt={room.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
                {room.highlight && (
                  <div
                    className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold uppercase tracking-widest rounded-[0.25rem]"
                    style={{
                      backgroundColor: "#C9A96E",
                      color: "#222222",
                      fontFamily: "Jost, sans-serif",
                    }}
                    aria-label="Most Popular room type"
                  >
                    Most Popular
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="lg:w-1/2 flex flex-col justify-between p-8 md:p-10">
                {/* Top */}
                <div>
                  <p
                    className="text-xs uppercase tracking-widest mb-2 font-medium"
                    style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
                  >
                    {room.beds}
                  </p>
                  <h3
                    className="text-2xl md:text-3xl font-semibold mb-2"
                    style={{
                      fontFamily: "var(--font-gilda-display), serif",
                      color: "#222222",
                    }}
                  >
                    {room.type}
                  </h3>
                  <p
                    className="text-sm mb-5"
                    style={{ color: "#7a7a7a", fontFamily: "Jost, sans-serif" }}
                  >
                    {room.tagline}
                  </p>

                  {/* Occupancy */}
                  <div className="flex items-center gap-2 mb-6">
                    <Users
                      size={15}
                      style={{ color: "#C9A96E" }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-xs uppercase tracking-wider font-medium"
                      style={{ color: "#222222", fontFamily: "Jost, sans-serif" }}
                    >
                      {room.occupancy}
                    </span>
                    <span className="mx-2 text-gray-300">|</span>
                    <BedDouble
                      size={15}
                      style={{ color: "#C9A96E" }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-xs uppercase tracking-wider font-medium"
                      style={{ color: "#222222", fontFamily: "Jost, sans-serif" }}
                    >
                      {room.beds}
                    </span>
                  </div>

                  {/* Features */}
                  <ul
                    className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-8"
                    aria-label={`${room.type} features`}
                  >
                    {room.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm"
                        style={{
                          color: "#4a4a4a",
                          fontFamily: "Jost, sans-serif",
                        }}
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: "#C9A96E" }}
                          aria-hidden="true"
                        />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Rate + CTA */}
                <div
                  className="border-t pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  style={{ borderColor: "#e8e0d0" }}
                >
                  <div>
                    <p
                      className="text-xs uppercase tracking-widest mb-1 font-medium"
                      style={{ color: "#7a7a7a", fontFamily: "Jost, sans-serif" }}
                    >
                      Rate
                    </p>
                    <p
                      className="text-xl font-semibold"
                      style={{
                        fontFamily: "var(--font-gilda-display), serif",
                        color: "#222222",
                      }}
                    >
                      {room.rate}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "#9a9a9a", fontFamily: "Jost, sans-serif" }}
                    >
                      {room.rateNote}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href={room.detailHref}
                      className="inline-block px-6 py-3 text-xs uppercase tracking-widest font-bold rounded-[0.25rem] border transition-all duration-200 text-center"
                      style={{
                        backgroundColor: "transparent",
                        color: "#222222",
                        borderColor: "#222222",
                        fontFamily: "Jost, sans-serif",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.backgroundColor = "rgba(34,34,34,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.backgroundColor = "transparent";
                      }}
                    >
                      View Details
                    </Link>
                    <Link
                      href={room.ctaHref}
                      className="inline-block px-6 py-3 text-xs uppercase tracking-widest font-bold rounded-[0.25rem] transition-all duration-200 text-center"
                      style={{
                        backgroundColor: "#C9A96E",
                        color: "#222222",
                        fontFamily: "Jost, sans-serif",
                        boxShadow: "0 3px 12px rgba(201,169,110,0.35)",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.backgroundColor = "#b8905a";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.backgroundColor = "#C9A96E";
                      }}
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ── Rate Transparency Note ────────────────────────────────── */}
      <Section background="white" paddingSize="md" maxWidth="xl" withDivider>
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="lg:w-1/2">
            <p
              className="text-xs uppercase tracking-widest mb-3 font-medium"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Our Pricing Philosophy
            </p>
            <h2
              className="text-2xl md:text-3xl font-semibold mb-4 leading-snug"
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
              }}
            >
              Straightforward Rates, No Surprises
            </h2>
            <div
              className="w-12 h-px mb-6"
              style={{ backgroundColor: "#C9A96E" }}
              aria-hidden="true"
            />
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
            >
              At Scottish Inns, we believe in honest, transparent pricing. The rate you see is the rate you pay — straightforward and budget-conscious, designed specifically for travelers passing through the I-75 corridor in middle Georgia.
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
            >
              Rates may vary by season and availability. We recommend calling ahead or using our booking widget to confirm current availability and pricing before your stay.
            </p>
          </div>

          <div className="lg:w-1/2">
            <h3
              className="text-lg font-semibold mb-4"
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
              }}
            >
              What's Included in Your Rate
            </h3>
            <ul className="space-y-3 mb-6">
              {[
                "Clean, well-maintained room with quality bedding",
                "Free high-speed Wi-Fi throughout your stay",
                "Access to on-site parking at no extra charge",
                "In-room climate control — A/C & heat",
                "HD cable television",
                "Complimentary in-room coffee maker",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm"
                  style={{ color: "#4a4a4a", fontFamily: "Jost, sans-serif" }}
                >
                  <CheckCircle2
                    size={15}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "#C9A96E" }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div
              className="rounded-[0.25rem] p-5 border-l-4"
              style={{
                backgroundColor: "#F8F5F0",
                borderLeftColor: "#C9A96E",
              }}
            >
              <h4
                className="text-sm font-semibold mb-2 uppercase tracking-wider"
                style={{ color: "#222222", fontFamily: "Jost, sans-serif" }}
              >
                Essential Policies
              </h4>
              <ul className="space-y-1.5">
                {[
                  "Check-in: 3:00 PM · Check-out: 11:00 AM",
                  "Government-issued photo ID required at check-in",
                  "Payment accepted: major credit & debit cards",
                  "Pet policy: please inquire directly before booking",
                  "Cancellations: subject to front-desk policy at time of booking",
                ].map((policy) => (
                  <li
                    key={policy}
                    className="text-xs leading-relaxed"
                    style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
                  >
                    · {policy}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Amenities Summary ─────────────────────────────────────── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="text-center mb-10">
          <p
            className="text-xs uppercase tracking-widest mb-3 font-medium"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Included with Every Room
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold mb-3"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
            }}
          >
            Property &amp; Room Amenities
          </h2>
          <p
            className="text-sm leading-relaxed max-w-xl mx-auto"
            style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
          >
            Every guest at Scottish Inns enjoys the same core amenities — built to make your overnight stay effortless.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {amenities.map(({ icon: Icon, label, note }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center p-6 rounded-[0.25rem] transition-all duration-200"
              style={{
                backgroundColor: "#fff",
                boxShadow:
                  "0 4px 20px rgba(34,34,34,0.07), 0 1px 4px rgba(34,34,34,0.04)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 8px 32px rgba(34,34,34,0.12), 0 2px 6px rgba(34,34,34,0.06)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 4px 20px rgba(34,34,34,0.07), 0 1px 4px rgba(34,34,34,0.04)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
              }}
            >
              <div
                className="w-12 h-12 rounded-[0.25rem] flex items-center justify-center mb-3"
                style={{ backgroundColor: "rgba(201,169,110,0.12)" }}
                aria-hidden="true"
              >
                <Icon size={22} style={{ color: "#C9A96E" }} strokeWidth={1.5} />
              </div>
              <p
                className="text-sm font-semibold mb-1"
                style={{ color: "#222222", fontFamily: "Jost, sans-serif" }}
              >
                {label}
              </p>
              <p
                className="text-xs"
                style={{ color: "#9a9a9a", fontFamily: "Jost, sans-serif" }}
              >
                {note}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── FAQ Section ──────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hotel/exterior/qndabg.png" alt="" aria-hidden="true" className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(248,245,240,0.96) 0%, rgba(248,245,240,0.88) 45%, rgba(248,245,240,0.55) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-16 md:py-24">
          <div className="text-center mb-10">
            <p
              className="text-xs uppercase tracking-widest mb-3 font-medium"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Common Questions
            </p>
            <h2
              className="text-3xl md:text-4xl font-semibold"
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
              }}
            >
              Rooms &amp; Rates FAQ
            </h2>
          </div>

          <div className="space-y-3" role="list">
            {faqData.map((item, idx) => (
              <div
                key={idx}
                role="listitem"
                className="rounded-lg border overflow-hidden"
                style={{
                  borderColor: "#e8e0d0",
                  backgroundColor: "rgba(255,255,255,0.92)",
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 4px 16px rgba(34,34,34,0.08)",
                }}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200"
                  aria-expanded={openFaq === idx}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-question-${idx}`}
                  style={{
                    backgroundColor:
                      openFaq === idx ? "rgba(201,169,110,0.1)" : "transparent",
                  }}
                >
                  <span
                    className="text-sm font-semibold pr-4 leading-snug"
                    style={{
                      color: "#222222",
                      fontFamily: "Jost, sans-serif",
                    }}
                  >
                    {item.question}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp
                      size={18}
                      style={{ color: "#C9A96E", flexShrink: 0 }}
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronDown
                      size={18}
                      style={{ color: "#C9A96E", flexShrink: 0 }}
                      aria-hidden="true"
                    />
                  )}
                </button>
                {openFaq === idx && (
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    className="px-6 pb-5"
                  >
                    <div
                      className="w-full h-px mb-4"
                      style={{ backgroundColor: "#e8e0d0" }}
                      aria-hidden="true"
                    />
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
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

      {/* ── Booking CTA Banner ────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        aria-labelledby="cta-heading"
        style={{ backgroundColor: "#222222" }}
      >
        <img
          src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="I-75 highway through Georgia at dusk — Scottish Inns serves road-trip travelers"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.15 }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(34,34,34,0.88) 0%, rgba(34,34,34,0.7) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 md:py-28 text-center">
          <p
            className="text-xs uppercase tracking-widest mb-4 font-medium"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Ready to Stay?
          </p>
          <h2
            id="cta-heading"
            className="text-3xl md:text-5xl font-semibold mb-5 leading-tight"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
            }}
          >
            Check Availability &amp; Book Your Room
          </h2>
          <div
            className="w-16 h-px mx-auto mb-6"
            style={{ backgroundColor: "#C9A96E" }}
            aria-hidden="true"
          />
          <p
            className="text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10"
            style={{
              color: "rgba(248,245,240,0.78)",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Use our secure booking tool to check real-time availability and reserve your Luxury, Deluxe, or Basic Room. Budget-friendly rates along I-75 in Unadilla, Georgia — book direct for the best rate guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book-now"
              className="inline-block px-12 py-4 text-xs uppercase tracking-widest font-bold rounded-[0.25rem] transition-all duration-200"
              style={{
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                boxShadow: "0 6px 20px rgba(201,169,110,0.45)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "#b8905a";
                el.style.boxShadow = "0 8px 28px rgba(201,169,110,0.55)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "#C9A96E";
                el.style.boxShadow = "0 6px 20px rgba(201,169,110,0.45)";
              }}
            >
              Book Now
            </Link>
            <Link
              href="/contact-and-location"
              className="inline-block px-12 py-4 text-xs uppercase tracking-widest font-bold rounded-[0.25rem] border transition-all duration-200"
              style={{
                backgroundColor: "transparent",
                color: "#F8F5F0",
                borderColor: "rgba(248,245,240,0.5)",
                fontFamily: "Jost, sans-serif",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "#C9A96E";
                el.style.color = "#C9A96E";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(248,245,240,0.5)";
                el.style.color = "#F8F5F0";
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>

      </section>
    </>
  );
}