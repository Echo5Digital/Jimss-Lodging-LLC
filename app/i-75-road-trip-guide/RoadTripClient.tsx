"use client";

import { useState } from "react";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";
import {
  MapPin,
  Clock,
  Navigation,
  ChevronDown,
  ChevronUp,
  Star,
  Fuel,
  PackageOpen,
  Coffee,
  Moon,
  Sun,
  Car,
  BedDouble,
  CheckCircle,
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface Props {
  faqData: FaqItem[];
}

const corridorCities = [
  {
    name: "Atlanta",
    distance: "~130 mi north of Unadilla",
    time: "~2 hrs",
    note: "Georgia's capital and I-75 starting point heading south — a hub of culture, traffic, and urban energy.",
    icon: "🏙️",
  },
  {
    name: "Macon",
    distance: "~50 mi north of Unadilla",
    time: "~45 min",
    note: "The Heart of Georgia — known for its cherry blossoms, music history, and connection to I-75 southbound.",
    icon: "🌸",
  },
  {
    name: "Perry",
    distance: "~20 mi north of Unadilla",
    time: "~20 min",
    note: "Home of the Georgia National Fairgrounds — a quaint Georgia corridor town with classic Southern charm.",
    icon: "🎡",
  },
  {
    name: "Unadilla",
    distance: "Your rest stop",
    time: "You're here",
    note: "The ideal midpoint on I-75 through Middle Georgia. Scottish Inns is your anchor for a restful overnight.",
    icon: "⭐",
    highlight: true,
  },
  {
    name: "Cordele",
    distance: "~30 mi south of Unadilla",
    time: "~30 min",
    note: "Watermelon Capital of the World — a classic Georgia town and I-75 waypoint heading toward Valdosta.",
    icon: "🍉",
  },
  {
    name: "Valdosta",
    distance: "~130 mi south of Unadilla",
    time: "~2 hrs",
    note: "The Azalea City — Georgia's gateway to Florida, just an hour from the state line.",
    icon: "🌺",
  },
];

const roadTripTips = [
  {
    icon: Sun,
    title: "Best Times to Drive I-75",
    tip: "Early morning departures (before 7 AM) and post-lunch windows (2–4 PM) offer the lightest traffic, especially near Atlanta and Macon. Avoid Friday evenings and Sunday afternoons if possible.",
  },
  {
    icon: Fuel,
    title: "Fuel Stops Along the Way",
    tip: "Major fuel plazas are clustered near every I-75 exit in Middle Georgia. Unadilla, Perry, and Cordele all offer convenient options just off the interstate — never go more than 30 miles without topping off.",
  },
  {
    icon: PackageOpen,
    title: "What to Pack for I-75",
    tip: "Essentials include a car charger, paper atlas backup, reusable water bottles, snacks for the road, and a small first-aid kit. Georgia summers mean AC is non-negotiable — check your coolant before you leave.",
  },
  {
    icon: Coffee,
    title: "Breaking Up Long Drives",
    tip: "Plan a stop every 2–2.5 hours. Stretch, hydrate, and refuel. Unadilla is a perfect natural break between Atlanta/Macon and Valdosta/Florida, making it an intuitive overnight anchor.",
  },
  {
    icon: Moon,
    title: "Overnight Strategy",
    tip: "Rather than pushing through late-night driving, experienced road-trippers book a night in Unadilla, reset, and hit the road refreshed. Scottish Inns keeps rates budget-friendly for exactly this kind of stay.",
  },
  {
    icon: Car,
    title: "I-75 Road Conditions",
    tip: "Georgia DOT provides real-time traffic updates at 511ga.org. Heavy rain is common in summer afternoons — reduce speed and increase following distance through Middle Georgia's weather-prone stretches.",
  },
];

export default function RoadTripClient({ faqData }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main>
      {/* ── Hero ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "92vh", display: "flex", flexDirection: "column" }}
        aria-label="I-75 Georgia Road Trip Guide hero"
      >
        <img
          src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="I-75 highway stretching through Georgia's landscape at sunrise"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ zIndex: 0 }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(34,34,34,0.78) 0%, rgba(34,34,34,0.65) 55%, rgba(34,34,34,0.82) 100%)",
            zIndex: 1,
          }}
        />
        {/* Highway stripe decorations */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{ zIndex: 2, display: "flex", flexDirection: "column", gap: "12px", paddingBottom: "2.5rem", opacity: 0.25 }}
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ width: "6px", height: "40px", backgroundColor: "#C9A96E", borderRadius: "2px" }} />
          ))}
        </div>

        <div
          className="relative flex flex-col items-center justify-center text-center px-6 py-24 md:py-36 flex-1"
          style={{ zIndex: 3 }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span style={{ height: "1px", width: "40px", backgroundColor: "#C9A96E", display: "block", opacity: 0.8 }} />
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#C9A96E",
                fontSize: "0.68rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              The Definitive Guide
            </span>
            <span style={{ height: "1px", width: "40px", backgroundColor: "#C9A96E", display: "block", opacity: 0.8 }} />
          </div>

          <h1
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
              maxWidth: "900px",
              marginBottom: "1.5rem",
            }}
          >
            Your I-75 Georgia
            <br />
            <span style={{ color: "#C9A96E" }}>Road Trip Guide</span>
          </h1>

          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.88)",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              maxWidth: "660px",
              lineHeight: 1.75,
              marginBottom: "2.5rem",
              fontWeight: 300,
            }}
          >
            Key stops, driving distances, travel tips, and the best overnight stay
            along one of the Southeast's most-traveled corridors — from Atlanta to the Florida line.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Link
              href="/book-now"
              style={{
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                padding: "0.9rem 2.25rem",
                borderRadius: "0.25rem",
                textDecoration: "none",
                boxShadow: "0 6px 24px rgba(201,169,110,0.45)",
                display: "inline-block",
              }}
            >
              Book Your Stop
            </Link>
            <a
              href="#guide-intro"
              style={{
                color: "#F8F5F0",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "1px solid rgba(248,245,240,0.45)",
                padding: "0.9rem 2.25rem",
                borderRadius: "0.25rem",
                display: "inline-block",
              }}
            >
              Read the Guide
            </a>
          </div>

          {/* Distance badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {[
              { label: "Atlanta", dist: "~130 mi" },
              { label: "Macon", dist: "~50 mi" },
              { label: "Unadilla", dist: "Rest Stop" },
              { label: "Valdosta", dist: "~130 mi" },
            ].map((city) => (
              <div
                key={city.label}
                style={{
                  backgroundColor: "rgba(248,245,240,0.1)",
                  border: "1px solid rgba(201,169,110,0.35)",
                  borderRadius: "0.25rem",
                  padding: "0.6rem 1.2rem",
                  textAlign: "center",
                  backdropFilter: "blur(4px)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-gilda-display), serif",
                    color: "#C9A96E",
                    fontSize: "1rem",
                    fontWeight: 600,
                  }}
                >
                  {city.dist}
                </div>
                <div
                  style={{
                    fontFamily: "Jost, sans-serif",
                    color: "rgba(248,245,240,0.75)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                  }}
                >
                  {city.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Answer ── */}
      <Section id="guide-intro" background="secondary" paddingSize="md" maxWidth="xl">
        <div
          style={{
            border: "1px solid rgba(201,169,110,0.4)",
            borderLeft: "4px solid #C9A96E",
            borderRadius: "0.25rem",
            backgroundColor: "rgba(201,169,110,0.08)",
            padding: "2rem 2.5rem",
          }}
        >
          <div className="flex items-start gap-4">
            <Navigation size={28} color="#C9A96E" strokeWidth={1.5} className="shrink-0 mt-1" />
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  color: "#C9A96E",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  marginBottom: "0.75rem",
                }}
              >
                Quick Answer: What Is This Guide?
              </h2>
              <p
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(248,245,240,0.88)",
                  fontSize: "0.97rem",
                  lineHeight: 1.85,
                  margin: 0,
                }}
              >
                This I-75 Georgia road trip guide helps travelers navigate one of the Southeast's busiest highway corridors, covering key stops, nearby cities, and driving distances between Atlanta, Macon, Unadilla, Cordele, and Valdosta. It is designed for road-trip travelers seeking practical planning tips and a convenient overnight stop along the I-75 corridor. Scottish Inns in Unadilla, Georgia — operated by Jimss Lodging LLC — is featured as an affordable, centrally located rest point on the route. Whether you're passing through or stopping for the night, this guide makes your I-75 journey smoother.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Guide Introduction ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
              <span
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "#C9A96E",
                  fontSize: "0.65rem",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Editorial Overview
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: "1.25rem",
              }}
            >
              Your Complete I-75 Georgia Companion
            </h2>
            <div
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#222222",
                fontSize: "0.97rem",
                lineHeight: 1.85,
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <p>
                Interstate 75 is one of the most heavily traveled highways in the United States — and in Georgia alone, it stretches from the Tennessee border near Chattanooga all the way down through Atlanta, Middle Georgia, and into Valdosta before crossing into Florida. For road-trip travelers, it's a corridor of possibilities.
              </p>
              <p>
                This guide covers everything you need to know: key city stops, how long it takes to drive between them, where to refuel, when to stop for the night, and why Unadilla sits at the geographic sweet spot for a mid-journey rest. Whether you're heading south to Florida or north back home, this is your editorial roadmap.
              </p>
              <p>
                At the heart of it all, Scottish Inns in Unadilla — operated by Jimss Lodging LLC — stands ready to offer road-trip travelers a comfortable, affordable overnight stop in the middle of Georgia's most important highway corridor.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/9867724/pexels-photo-9867724.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Open Georgia highway stretching south through lush landscape"
              className="w-full object-cover"
              style={{ borderRadius: "0.25rem", height: "420px", boxShadow: "0 12px 40px rgba(0,0,0,0.15)" }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-1.5rem",
                left: "-1.5rem",
                backgroundColor: "#222222",
                borderRadius: "0.25rem",
                padding: "1.25rem 1.75rem",
                boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  color: "#C9A96E",
                  fontSize: "2.5rem",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                I-75
              </div>
              <div
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(248,245,240,0.8)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginTop: "0.25rem",
                }}
              >
                Georgia Corridor
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Route Overview / Map Section ── */}
      <Section background="secondary" paddingSize="lg" maxWidth="2xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block", opacity: 0.7 }} />
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#C9A96E",
                fontSize: "0.65rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Georgia Route Overview
            </span>
            <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block", opacity: 0.7 }} />
          </div>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: "0.75rem",
            }}
          >
            The I-75 Georgia Corridor
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.75)",
              fontSize: "0.97rem",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.75,
            }}
          >
            From Atlanta's skyline to Valdosta's azaleas, I-75 connects Georgia's most iconic destinations — with Unadilla at the heart of it all.
          </p>
        </div>

        {/* Visual route line */}
        <div className="flex flex-col md:flex-row items-stretch gap-0 relative max-w-4xl mx-auto">
          {/* Vertical connector line (desktop: horizontal) */}
          <div
            className="hidden md:block absolute top-1/2 left-0 right-0"
            style={{ height: "2px", backgroundColor: "rgba(201,169,110,0.3)", transform: "translateY(-50%)", zIndex: 0 }}
          />

          {[
            { city: "Atlanta", state: "GA", note: "I-75 North Start", color: "#C9A96E" },
            { city: "Macon", state: "GA", note: "~50 mi south", color: "#C9A96E" },
            { city: "Perry", state: "GA", note: "~70 mi south", color: "#C9A96E" },
            { city: "Unadilla", state: "GA", note: "★ Your Rest Stop", color: "#222222", highlight: true },
            { city: "Cordele", state: "GA", note: "~160 mi south", color: "#C9A96E" },
            { city: "Valdosta", state: "GA", note: "~260 mi south", color: "#C9A96E" },
          ].map((stop, idx) => (
            <div
              key={stop.city}
              className="relative flex flex-col items-center text-center flex-1 py-4 md:py-8"
              style={{ zIndex: 1 }}
            >
              <div
                style={{
                  width: stop.highlight ? "52px" : "36px",
                  height: stop.highlight ? "52px" : "36px",
                  borderRadius: "50%",
                  backgroundColor: stop.highlight ? "#C9A96E" : "rgba(201,169,110,0.15)",
                  border: `2px solid ${stop.highlight ? "#C9A96E" : "rgba(201,169,110,0.5)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "0.75rem",
                  boxShadow: stop.highlight ? "0 0 0 6px rgba(201,169,110,0.2)" : "none",
                  flexShrink: 0,
                }}
              >
                <MapPin
                  size={stop.highlight ? 22 : 16}
                  color={stop.highlight ? "#222222" : "#C9A96E"}
                  strokeWidth={2}
                />
              </div>
              <div
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  color: stop.highlight ? "#C9A96E" : "#F8F5F0",
                  fontSize: stop.highlight ? "1.15rem" : "1rem",
                  fontWeight: 700,
                  lineHeight: 1.1,
                }}
              >
                {stop.city}
              </div>
              <div
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(248,245,240,0.55)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginTop: "0.25rem",
                }}
              >
                {stop.note}
              </div>
              {/* Mobile connector */}
              {idx < 5 && (
                <div
                  className="md:hidden"
                  style={{ width: "2px", height: "24px", backgroundColor: "rgba(201,169,110,0.3)", marginTop: "0.5rem" }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Map image placeholder */}
        <div className="mt-12 relative overflow-hidden" style={{ borderRadius: "0.25rem", maxHeight: "360px" }}>
          <img
            src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Map showing the I-75 corridor through Georgia, highlighting cities from Atlanta to Valdosta"
            className="w-full object-cover object-center"
            style={{ maxHeight: "360px", filter: "saturate(0.85)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, transparent 50%, rgba(34,34,34,0.7) 100%)" }}
          />
          <div
            className="absolute bottom-4 left-4 right-4 text-center"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#C9A96E",
              fontSize: "0.72rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            I-75 Corridor — Georgia · Unadilla at Midpoint
          </div>
        </div>
      </Section>

      {/* ── Why Unadilla ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <img
              src="https://images.pexels.com/photos/32014642/pexels-photo-32014642.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Welcoming roadside hotel in small-town Georgia at dusk along I-75"
              className="w-full object-cover"
              style={{ borderRadius: "0.25rem", height: "400px", boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
            />
            {/* Stats overlay */}
            <div
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "-1.25rem",
                backgroundColor: "#222222",
                borderRadius: "0.25rem",
                padding: "1.25rem 1.5rem",
                boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              }}
              className="hidden md:block"
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  { val: "~50 mi", label: "to Macon" },
                  { val: "~30 mi", label: "to Cordele" },
                  { val: "~130 mi", label: "to Atlanta" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div style={{ fontFamily: "var(--font-gilda-display), serif", color: "#C9A96E", fontSize: "1.4rem", fontWeight: 700 }}>
                      {stat.val}
                    </div>
                    <div style={{ fontFamily: "Jost, sans-serif", color: "rgba(248,245,240,0.65)", fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="flex items-center gap-3 mb-5">
              <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
              <span
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "#C9A96E",
                  fontSize: "0.65rem",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Strategic Stop Spotlight
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(2rem, 4vw, 2.9rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: "1.25rem",
              }}
            >
              Why Unadilla?
            </h2>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#222222",
                fontSize: "0.97rem",
                lineHeight: 1.85,
                marginBottom: "1rem",
              }}
            >
              Unadilla, Georgia sits along the I-75 corridor in Middle Georgia — one of the most-traveled interstate highways in the southeastern United States. What makes it special isn't its size; it's its <em>position</em>.
            </p>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#222222",
                fontSize: "0.97rem",
                lineHeight: 1.85,
                marginBottom: "1.5rem",
              }}
            >
              Sitting roughly equidistant between Macon to the north and Cordele to the south — and within two hours of both Atlanta and Valdosta — Unadilla is a natural breaking point for any long-haul I-75 driver. Rather than white-knuckling through Middle Georgia in the dark, smart travelers pull off here, rest, and continue refreshed in the morning.
            </p>
            {/* Distance grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { city: "Macon, GA", dist: "~50 miles", time: "~45 minutes" },
                { city: "Cordele, GA", dist: "~30 miles", time: "~30 minutes" },
                { city: "Atlanta, GA", dist: "~130 miles", time: "~2 hours" },
                { city: "Valdosta, GA", dist: "~130 miles", time: "~2 hours" },
              ].map((item) => (
                <div
                  key={item.city}
                  style={{
                    backgroundColor: "white",
                    border: "1px solid rgba(201,169,110,0.25)",
                    borderRadius: "0.25rem",
                    padding: "1rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                >
                  <div style={{ fontFamily: "Jost, sans-serif", color: "#222222", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.35rem" }}>
                    {item.city}
                  </div>
                  <div style={{ fontFamily: "var(--font-gilda-display), serif", color: "#C9A96E", fontSize: "1.25rem", fontWeight: 700 }}>
                    {item.dist}
                  </div>
                  <div style={{ fontFamily: "Jost, sans-serif", color: "rgba(34,34,34,0.55)", fontSize: "0.72rem", marginTop: "0.2rem" }}>
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── Nearby Cities Journey Timeline ── */}
      <Section background="white" paddingSize="lg" maxWidth="xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#C9A96E",
                fontSize: "0.65rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Journey Timeline
            </span>
            <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
          </div>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
              fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Cities Along the I-75 Corridor
          </h2>
        </div>

        <div className="relative">
          {/* Center line */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0"
            style={{ width: "2px", backgroundColor: "rgba(201,169,110,0.25)", transform: "translateX(-50%)" }}
          />

          <div className="flex flex-col gap-8">
            {corridorCities.map((city, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={city.name}
                  className={`relative flex flex-col md:flex-row items-center gap-6 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                    <div
                      style={{
                        backgroundColor: city.highlight ? "#222222" : "white",
                        border: city.highlight ? "none" : "1px solid rgba(201,169,110,0.2)",
                        borderRadius: "0.25rem",
                        padding: "1.5rem 2rem",
                        boxShadow: city.highlight
                          ? "0 8px 32px rgba(34,34,34,0.25)"
                          : "0 4px 16px rgba(0,0,0,0.06)",
                      }}
                    >
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span style={{ fontSize: "1.5rem" }} role="img" aria-hidden="true">{city.icon}</span>
                        <h3
                          style={{
                            fontFamily: "var(--font-gilda-display), serif",
                            color: city.highlight ? "#C9A96E" : "#222222",
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            margin: 0,
                          }}
                        >
                          {city.name}, GA
                        </h3>
                      </div>
                      <div className="flex gap-4 mb-3 flex-wrap">
                        <span
                          style={{
                            fontFamily: "Jost, sans-serif",
                            color: city.highlight ? "rgba(201,169,110,0.9)" : "#C9A96E",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                          }}
                        >
                          {city.distance}
                        </span>
                        <span style={{ fontFamily: "Jost, sans-serif", color: city.highlight ? "rgba(248,245,240,0.55)" : "rgba(34,34,34,0.45)", fontSize: "0.8rem" }}>
                          {city.time}
                        </span>
                      </div>
                      <p style={{ fontFamily: "Jost, sans-serif", color: city.highlight ? "rgba(248,245,240,0.82)" : "rgba(34,34,34,0.7)", fontSize: "0.9rem", lineHeight: 1.75, margin: 0 }}>
                        {city.note}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div
                    className="hidden md:flex items-center justify-center shrink-0"
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      backgroundColor: city.highlight ? "#C9A96E" : "#F8F5F0",
                      border: `3px solid ${city.highlight ? "#C9A96E" : "rgba(201,169,110,0.4)"}`,
                      zIndex: 1,
                      boxShadow: city.highlight ? "0 0 0 6px rgba(201,169,110,0.15)" : "none",
                    }}
                  >
                    <MapPin size={18} color={city.highlight ? "#222222" : "#C9A96E"} strokeWidth={2} />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── Road Trip Tips ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#C9A96E",
                fontSize: "0.65rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Editorial Listicle
            </span>
            <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
          </div>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
              fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: "0.75rem",
            }}
          >
            Road Trip Planning Tips for I-75 Georgia
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(34,34,34,0.65)",
              fontSize: "0.97rem",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.75,
            }}
          >
            Practical, editorial-grade advice for anyone driving the I-75 Georgia corridor — from Atlanta to the Florida line.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {roadTripTips.map((tip, idx) => {
            const Icon = tip.icon;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: "white",
                  borderRadius: "0.25rem",
                  padding: "2rem",
                  border: "1px solid rgba(201,169,110,0.18)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "0.25rem",
                    backgroundColor: "#F8F5F0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.25rem",
                  }}
                >
                  <Icon size={22} color="#C9A96E" strokeWidth={1.5} />
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-gilda-display), serif",
                    color: "#222222",
                    fontSize: "1.3rem",
                    fontWeight: 700,
                    marginBottom: "0.75rem",
                    lineHeight: 1.2,
                  }}
                >
                  {tip.title}
                </h3>
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    color: "rgba(34,34,34,0.72)",
                    fontSize: "0.9rem",
                    lineHeight: 1.78,
                    margin: 0,
                  }}
                >
                  {tip.tip}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── Overnight Stop Feature ── */}
      <Section background="secondary" paddingSize="lg" maxWidth="2xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block", opacity: 0.7 }} />
              <span
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "#C9A96E",
                  fontSize: "0.65rem",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Overnight Feature
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#F8F5F0",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: "1.25rem",
              }}
            >
              Scottish Inns Unadilla — Your I-75 Rest Stop
            </h2>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(248,245,240,0.82)",
                fontSize: "0.97rem",
                lineHeight: 1.85,
                marginBottom: "1rem",
              }}
            >
              Operated by Jimss Lodging LLC in Unadilla, Georgia, Scottish Inns is built for exactly the kind of traveler I-75 produces: someone who's been on the road for hours, wants a clean, comfortable room at a fair price, and needs to be back behind the wheel the next morning.
            </p>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(248,245,240,0.82)",
                fontSize: "0.97rem",
                lineHeight: 1.85,
                marginBottom: "2rem",
              }}
            >
              Just off the I-75 corridor in Middle Georgia, Scottish Inns offers budget-conscious accommodations without sacrificing comfort. It's the road tripper's answer to "where do I stop for the night?" — practical, convenient, and centrally located between Macon and Valdosta.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {[
                "Budget-friendly rates designed for I-75 road trippers",
                "Conveniently located off the I-75 corridor in Unadilla, GA",
                "Ideal midpoint between Macon (~50 mi) and Valdosta (~130 mi)",
                "Operated by Jimss Lodging LLC — local hospitality",
                "Comfortable rooms for families, solo travelers, and couples",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle size={18} color="#C9A96E" strokeWidth={2} className="shrink-0 mt-0.5" />
                  <span
                    style={{
                      fontFamily: "Jost, sans-serif",
                      color: "rgba(248,245,240,0.85)",
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/book-now"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                padding: "0.9rem 2.25rem",
                borderRadius: "0.25rem",
                textDecoration: "none",
                boxShadow: "0 6px 24px rgba(201,169,110,0.35)",
              }}
            >
              Reserve Your Room
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/9408443/pexels-photo-9408443.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Scottish Inns Unadilla exterior, a welcoming overnight stop on I-75 in Georgia"
              className="w-full object-cover"
              style={{ borderRadius: "0.25rem", height: "460px", boxShadow: "0 16px 48px rgba(0,0,0,0.3)" }}
            />
            {/* Badge */}
            <div
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                backgroundColor: "#C9A96E",
                borderRadius: "0.25rem",
                padding: "0.875rem 1.25rem",
                textAlign: "center",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              }}
            >
              <BedDouble size={22} color="#222222" strokeWidth={1.5} />
              <div
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "#222222",
                  fontSize: "0.65rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  marginTop: "0.4rem",
                }}
              >
                Overnight
                <br />Stop
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Local Relevance ── */}
      <Section background="white" paddingSize="md" maxWidth="xl">
        <div
          style={{
            backgroundColor: "#F8F5F0",
            borderRadius: "0.25rem",
            padding: "2.5rem 3rem",
            borderLeft: "4px solid #222222",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
              fontSize: "1.75rem",
              fontWeight: 700,
              marginBottom: "1rem",
            }}
          >
            Serving the I-75 Corridor — Unadilla, Georgia
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(34,34,34,0.8)",
              fontSize: "0.97rem",
              lineHeight: 1.85,
              margin: 0,
            }}
          >
            Unadilla, Georgia sits along the I-75 corridor — one of the most-traveled interstate highways in the southeastern United States — making it a natural and strategic overnight stop for road trippers driving between Atlanta and South Georgia or Florida. Scottish Inns, operated by Jimss Lodging LLC and located in <strong>Unadilla, GA</strong>, serves the I-75 corridor by providing budget-friendly accommodations at a geographically convenient midpoint between Macon and Valdosta. Travelers on I-75 looking for a reliable rest stop in the heart of Middle Georgia will find Unadilla an ideal place to break their journey.
          </p>
        </div>
      </Section>

      {/* ── FAQ Accordion ── */}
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
            <div className="flex items-center justify-center gap-3 mb-5">
              <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
              <span
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "#C9A96E",
                  fontSize: "0.65rem",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Frequently Asked Questions
              </span>
              <span style={{ height: "1px", width: "32px", backgroundColor: "#C9A96E", display: "block" }} />
            </div>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              Road Trip & Stay Questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {faqData.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(6px)",
                  borderRadius: "0.5rem",
                  border: "1px solid rgba(201,169,110,0.2)",
                  overflow: "hidden",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                }}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={openFaq === idx}
                  className="w-full text-left flex items-center justify-between gap-4 p-6"
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--font-gilda-display), serif",
                    color: "#222222",
                    fontSize: "1.15rem",
                    fontWeight: 600,
                    lineHeight: 1.3,
                  }}
                >
                  <span>{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp size={20} color="#C9A96E" strokeWidth={2} className="shrink-0" />
                  ) : (
                    <ChevronDown size={20} color="#C9A96E" strokeWidth={2} className="shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div
                    style={{
                      padding: "0 1.5rem 1.5rem",
                      fontFamily: "Jost, sans-serif",
                      color: "rgba(34,34,34,0.78)",
                      fontSize: "0.93rem",
                      lineHeight: 1.8,
                      borderTop: "1px solid rgba(201,169,110,0.15)",
                      paddingTop: "1.25rem",
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final Booking CTA ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "480px", display: "flex", alignItems: "center" }}
        aria-label="Book your room at Scottish Inns Unadilla"
      >
        <img
          src="https://images.pexels.com/photos/31234103/pexels-photo-31234103.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="I-75 Georgia highway at night, inviting road trippers to stop and rest"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ zIndex: 0 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(34,34,34,0.92) 0%, rgba(34,34,34,0.88) 100%)",
            zIndex: 1,
          }}
        />
        <div
          className="relative w-full text-center px-6 py-20"
          style={{ zIndex: 2, maxWidth: "760px", margin: "0 auto" }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span style={{ height: "1px", width: "40px", backgroundColor: "#C9A96E", display: "block", opacity: 0.7 }} />
            <Star size={18} color="#C9A96E" strokeWidth={1.5} />
            <span style={{ height: "1px", width: "40px", backgroundColor: "#C9A96E", display: "block", opacity: 0.7 }} />
          </div>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: "1.25rem",
            }}
          >
            Don't Drive Through Exhausted.
            <br />
            <span style={{ color: "#C9A96E" }}>Stop in Unadilla Tonight.</span>
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.8)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
              maxWidth: "560px",
              margin: "0 auto 2.5rem",
            }}
          >
            Scottish Inns Unadilla — operated by Jimss Lodging LLC — offers affordable, comfortable rooms right off I-75 in Middle Georgia. Reserve your room now and wake up refreshed for the next leg of your journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book-now"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                padding: "1rem 2.75rem",
                borderRadius: "0.25rem",
                textDecoration: "none",
                boxShadow: "0 8px 32px rgba(201,169,110,0.45)",
              }}
            >
              Book Your Room Now
            </Link>
            <Link
              href="/rooms-and-rates"
              style={{
                display: "inline-block",
                backgroundColor: "transparent",
                color: "#F8F5F0",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "1rem 2.75rem",
                borderRadius: "0.25rem",
                textDecoration: "none",
                border: "1px solid rgba(248,245,240,0.4)",
              }}
            >
              View Rooms & Rates
            </Link>
          </div>
          {/* Location note */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <MapPin size={14} color="#C9A96E" strokeWidth={2} />
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(248,245,240,0.55)",
                fontSize: "0.78rem",
                letterSpacing: "0.1em",
              }}
            >
              Scottish Inns · Unadilla, Georgia · I-75 Corridor
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}