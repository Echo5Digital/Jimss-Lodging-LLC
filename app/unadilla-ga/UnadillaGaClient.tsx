"use client";

import Link from "next/link";
import {
  MapPin,
  Navigation,
  Clock,
  Coffee,
  Fuel,
  Star,
  ChevronDown,
  ChevronUp,
  Route,
  Wallet,
  TrafficCone,
  Handshake,
} from "lucide-react";
import { useState } from "react";
import Section from "@/components/Section";
import Card from "@/components/Card";

interface FaqItem {
  question: string;
  answer: string;
}

interface Props {
  faqData: FaqItem[];
}

const nearbyCity = [
  {
    city: "Macon, GA",
    direction: "North",
    distance: "~47 miles",
    driveTime: "~45 min",
    via: "I-75 N",
    color: "#222222",
  },
  {
    city: "Perry, GA",
    direction: "North",
    distance: "~18 miles",
    driveTime: "~20 min",
    via: "I-75 N",
    color: "#3a5f44",
  },
  {
    city: "Cordele, GA",
    direction: "South",
    distance: "~26 miles",
    driveTime: "~25 min",
    via: "I-75 S",
    color: "#4a7055",
  },
  {
    city: "Valdosta, GA",
    direction: "South",
    distance: "~115 miles",
    driveTime: "~1 hr 50 min",
    via: "I-75 S",
    color: "#C9A96E",
  },
];

const amenityItems = [
  {
    icon: Coffee,
    title: "Dining Options",
    description:
      "Unadilla and the immediate I-75 exit area offer fast-food and casual dining options convenient for road-trip travelers. Stock up before heading back on the highway.",
  },
  {
    icon: Fuel,
    title: "Fuel & Convenience",
    description:
      "Gas stations and convenience stores are readily accessible near the I-75 exit in Unadilla, making it easy to refuel your vehicle and restock road-trip essentials.",
  },
  {
    icon: MapPin,
    title: "Central Georgia Hub",
    description:
      "Unadilla's central position in middle Georgia makes it a natural waypoint for travelers covering long stretches of I-75 through the state.",
  },
  {
    icon: Star,
    title: "Budget-Friendly Stop",
    description:
      "Overnight lodging in Unadilla is among the most affordable along the I-75 corridor — ideal for families and solo travelers watching their travel budget.",
  },
];

export default function UnadillaGaClient({ faqData }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* HERO SECTION */}
      <section
        style={{ position: "relative", overflow: "hidden", minHeight: "520px" }}
        className="flex items-center"
        aria-label="Unadilla Location Hero"
      >
        <img
          src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="I-75 highway through middle Georgia at sunset, the route through Unadilla"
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
              "linear-gradient(135deg, rgba(34,34,34,0.88) 0%, rgba(34,34,34,0.70) 60%, rgba(34,34,34,0.55) 100%)",
          }}
        />
        <div
          className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-20"
          style={{ fontFamily: "Jost, sans-serif" }}
        >
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.68rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "1rem",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Middle Georgia · I-75 Corridor
          </p>
          <h1
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
              marginBottom: "1.25rem",
              maxWidth: "760px",
            }}
          >
            Your I-75 Rest Stop in{" "}
            <span style={{ color: "#C9A96E" }}>Unadilla, Georgia</span>
          </h1>
          <p
            style={{
              color: "rgba(248,245,240,0.85)",
              fontSize: "1.05rem",
              lineHeight: 1.75,
              maxWidth: "600px",
              marginBottom: "2rem",
            }}
          >
            Halfway between Macon and the Florida state line, Unadilla is
            where road-weary travelers exhale. Pull off the highway and rest
            easy at Scottish Inns — comfort, value, and Southern hospitality.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/book-now"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.9rem 2rem",
                borderRadius: "0.25rem",
                boxShadow: "0 4px 18px rgba(201,169,110,0.45)",
              }}
            >
              Book Your Room
            </Link>
            <Link
              href="/rooms-and-rates"
              style={{
                display: "inline-block",
                backgroundColor: "transparent",
                color: "#F8F5F0",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.9rem 2rem",
                borderRadius: "0.25rem",
                border: "1px solid rgba(248,245,240,0.55)",
              }}
            >
              View Rooms & Rates
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT UNADILLA */}
      <Section background="default" paddingSize="lg" id="about-unadilla">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p
              style={{
                color: "#C9A96E",
                fontSize: "0.68rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "0.75rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              About the Town
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 600,
                lineHeight: 1.15,
                marginBottom: "1.25rem",
              }}
            >
              Unadilla, Georgia — Middle Georgia's Mile Marker
            </h2>
            <div
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#222222",
                fontSize: "0.95rem",
                lineHeight: 1.8,
              }}
              className="space-y-4"
            >
              <p>
                Unadilla is a small city in Dooly County, Georgia, situated
                along the I-75 corridor in the heart of middle Georgia. With a
                tight-knit community and a strategic position on one of the
                Southeast's busiest highways, Unadilla has long served as a
                vital waypoint for travelers moving through the state.
              </p>
              <p>
                The town carries the quiet charm of rural Georgia — surrounded
                by farmland and Georgia pine, yet just minutes off the
                interstate. For road-trippers making long hauls between Atlanta
                and Florida, Unadilla offers a natural and convenient place to
                pause, refuel, and rest before continuing the journey.
              </p>
              <p>
                Located in a transitional zone between the Piedmont and the
                Coastal Plain, Unadilla sits at the geographic midpoint of
                Georgia's I-75 stretch — making it both practical and
                strategically sensible as an overnight destination.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/hotel/exterior/images.jpg"
              alt="Map of Georgia showing the location of Unadilla along the I-75 corridor"
              className="w-full rounded-sm shadow-xl"
              style={{
                aspectRatio: "4/3",
                objectFit: "contain",
                backgroundColor: "#FFFFFF",
                padding: "1.5rem",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-1rem",
                left: "-1rem",
                backgroundColor: "#222222",
                color: "#F8F5F0",
                fontFamily: "Jost, sans-serif",
                padding: "1.25rem 1.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
              }}
            >
              <p
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  marginBottom: "0.25rem",
                  fontWeight: 600,
                }}
              >
                Location
              </p>
              <p
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  fontSize: "1.3rem",
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                Dooly County, GA
              </p>
              <p style={{ fontSize: "0.8rem", opacity: 0.75, margin: "0.25rem 0 0" }}>
                Middle Georgia · I-75 Corridor
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* WHY STOP IN UNADILLA */}
      <Section background="secondary" paddingSize="lg" id="why-unadilla">
        <div className="text-center mb-12">
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.68rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
              fontFamily: "Jost, sans-serif",
            }}
          >
            The Case for Unadilla
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              marginBottom: "1rem",
            }}
          >
            Why Stop in Unadilla?
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.78)",
              fontSize: "0.95rem",
              lineHeight: 1.75,
              maxWidth: "620px",
              margin: "0 auto",
            }}
          >
            Not every overnight stop needs to be a big city. Sometimes the
            smartest move on a long drive is finding the right small town at
            the right mile marker.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Direct I-75 Access",
              body: "Unadilla sits right on the I-75 corridor — exit, check in, sleep, and re-enter the highway with minimal detour. No winding local roads, no navigation headaches.",
              Icon: Route,
            },
            {
              title: "Midpoint Between Major Cities",
              body: "Perfectly positioned between Macon to the north and Valdosta to the south, Unadilla breaks a long drive into manageable segments — ideal for families and solo road-trippers alike.",
              Icon: MapPin,
            },
            {
              title: "Budget-Friendly Rates",
              body: "Lodging in Unadilla costs significantly less than in larger Georgia metro areas. Keep more money in your pocket for the destination — not the drive.",
              Icon: Wallet,
            },
            {
              title: "Avoid Big-City Traffic",
              body: "Skip the congestion of Atlanta or Macon by stopping in Unadilla. A quieter exit, easier parking, and a stress-free check-in experience.",
              Icon: TrafficCone,
            },
            {
              title: "Fuel & Food Nearby",
              body: "Gas stations, convenience stores, and fast-food options are readily available near the Unadilla I-75 exit — everything a road-tripper needs to refuel.",
              Icon: Fuel,
            },
            {
              title: "Southern Hospitality",
              body: "Small-town Georgia means friendly faces and genuine service. Scottish Inns prides itself on welcoming every guest like a neighbor — not a room number.",
              Icon: Handshake,
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                backgroundColor: "rgba(248,245,240,0.08)",
                border: "1px solid rgba(201,169,110,0.25)",
                borderRadius: "0.25rem",
                padding: "1.75rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              <item.Icon
                size={28}
                color="#C9A96E"
                strokeWidth={1.6}
                aria-hidden="true"
                style={{ marginBottom: "0.9rem" }}
              />
              <h3
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  color: "#C9A96E",
                  fontSize: "1.35rem",
                  fontWeight: 600,
                  marginBottom: "0.6rem",
                }}
              >
                {item.title}
              </h3>
              <p style={{ color: "rgba(248,245,240,0.78)", fontSize: "0.9rem", lineHeight: 1.75, margin: 0 }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* SCOTTISH INNS AS YOUR BASE */}
      <Section background="default" paddingSize="lg" id="scottish-inns-base">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <img
              src="/hotel/deluxe-room/deluxe-room-1.jpg"
              alt="Clean and comfortable hotel room at Scottish Inns in Unadilla, Georgia"
              className="w-full rounded-sm shadow-xl"
              style={{ aspectRatio: "4/3", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                top: "-1rem",
                right: "-1rem",
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                padding: "1rem 1.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 6px 20px rgba(201,169,110,0.4)",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  marginBottom: "0.25rem",
                }}
              >
                Now Available
              </p>
              <p
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  margin: 0,
                }}
              >
                4 Room Types Available
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p
              style={{
                color: "#C9A96E",
                fontSize: "0.68rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "0.75rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              Your Unadilla Accommodation
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 600,
                lineHeight: 1.15,
                marginBottom: "1.25rem",
              }}
            >
              Scottish Inns — Your Home Base in Unadilla
            </h2>
            <div
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#222222",
                fontSize: "0.95rem",
                lineHeight: 1.8,
              }}
              className="space-y-4"
            >
              <p>
                When you're making the long haul on I-75 through Georgia,
                Scottish Inns — Jimss Lodging LLC is the natural choice for
                your overnight stop in Unadilla. Located directly accessible
                from the interstate, our property offers a straightforward
                check-in and the rest you need to finish your trip refreshed.
              </p>
              <p>
                Whether you're a family on a Florida-bound vacation, a solo
                traveler putting miles behind you, or a commercial driver
                logging road hours — Scottish Inns delivers clean, comfortable
                rooms at rates that make sense for the road.
              </p>
              <p>
                Choose from our renovated Luxury and Deluxe rooms, or our
                budget-friendly Basic Single and Basic Double rooms — with
                options ideal for couples, solo travelers, and families alike.
                Every room offers the essentials you need and nothing you don't.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/book-now"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#222222",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.85rem 1.75rem",
                  borderRadius: "0.25rem",
                  boxShadow: "0 4px 14px rgba(201,169,110,0.4)",
                }}
              >
                Book Now
              </Link>
              <Link
                href="/rooms-and-rates"
                style={{
                  display: "inline-block",
                  backgroundColor: "transparent",
                  color: "#222222",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.85rem 1.75rem",
                  borderRadius: "0.25rem",
                  border: "1px solid #222222",
                }}
              >
                See Rooms & Rates
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* I-75 INTERACTIVE LOCATION SECTION */}
      <Section background="custom" customBackground="#222222" paddingSize="lg" id="i75-location">
        <div className="text-center mb-12">
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.68rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Visual Route Map
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              marginBottom: "1rem",
            }}
          >
            Unadilla on the I-75 Corridor
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.65)",
              fontSize: "0.9rem",
              lineHeight: 1.75,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            See how Unadilla fits between Georgia's key I-75 cities — a
            strategic midpoint that makes it the ideal overnight stop.
          </p>
        </div>

        {/* Visual corridor map */}
        <div className="max-w-2xl mx-auto">
          {/* North label */}
          <div className="text-center mb-4">
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(248,245,240,0.4)",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              ↑ North — Atlanta
            </span>
          </div>

          {/* City nodes */}
          {[
            { name: "Macon, GA", note: "~47 mi north", highlight: false },
            { name: "Perry, GA", note: "~18 mi north", highlight: false },
            { name: "Unadilla, GA", note: "Scottish Inns", highlight: true },
            { name: "Cordele, GA", note: "~26 mi south", highlight: false },
            { name: "Valdosta, GA", note: "~115 mi south", highlight: false },
          ].map((city, idx, arr) => (
            <div key={city.name} className="flex flex-col items-center">
              <div
                style={{
                  width: city.highlight ? "200px" : "160px",
                  backgroundColor: city.highlight ? "#C9A96E" : "rgba(248,245,240,0.08)",
                  border: city.highlight
                    ? "2px solid #C9A96E"
                    : "1px solid rgba(248,245,240,0.2)",
                  borderRadius: "0.25rem",
                  padding: city.highlight ? "1rem 1.5rem" : "0.75rem 1.25rem",
                  textAlign: "center",
                  boxShadow: city.highlight
                    ? "0 0 32px rgba(201,169,110,0.35)"
                    : "none",
                  transition: "all 0.2s ease",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-gilda-display), serif",
                    color: city.highlight ? "#222222" : "#F8F5F0",
                    fontSize: city.highlight ? "1.25rem" : "1rem",
                    fontWeight: 600,
                    margin: 0,
                  }}
                >
                  {city.name}
                </p>
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    color: city.highlight ? "rgba(34,34,34,0.75)" : "rgba(248,245,240,0.55)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    margin: "0.2rem 0 0",
                  }}
                >
                  {city.note}
                </p>
              </div>
              {idx < arr.length - 1 && (
                <div
                  style={{
                    width: "2px",
                    height: "2.5rem",
                    background:
                      "linear-gradient(to bottom, rgba(201,169,110,0.6), rgba(201,169,110,0.2))",
                    margin: "0.25rem 0",
                  }}
                />
              )}
            </div>
          ))}

          {/* South label */}
          <div className="text-center mt-4">
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(248,245,240,0.4)",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              ↓ South — Florida State Line
            </span>
          </div>

          {/* Highway badge */}
          <div className="flex justify-center mt-8">
            <div
              style={{
                backgroundColor: "#1B5AA6",
                color: "#fff",
                fontFamily: "Jost, sans-serif",
                fontWeight: 700,
                fontSize: "0.9rem",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                border: "3px solid #c8102e",
              }}
              aria-label="Interstate 75"
            >
              <span style={{ fontSize: "0.6rem", lineHeight: 1.1 }}>INTER</span>
              <span style={{ fontSize: "1.1rem", lineHeight: 1 }}>75</span>
              <span style={{ fontSize: "0.55rem", lineHeight: 1.1 }}>STATE</span>
            </div>
          </div>
        </div>
      </Section>

      {/* THINGS TO KNOW ABOUT THE AREA */}
      <Section background="white" paddingSize="lg" id="area-info">
        <div className="text-center mb-12">
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.68rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Traveler's Guide
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              marginBottom: "1rem",
            }}
          >
            Things to Know About the Unadilla Area
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#5a5a5a",
              fontSize: "0.95rem",
              lineHeight: 1.75,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Practical information for overnight road-trip guests stopping in
            Unadilla, Georgia.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenityItems.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
              variant="service"
            />
          ))}
        </div>

        {/* Additional practical info strip */}
        <div
          className="mt-10 p-6 md:p-8 rounded-sm"
          style={{
            backgroundColor: "#F8F5F0",
            borderLeft: "4px solid #C9A96E",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
              fontSize: "1.5rem",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Points of Interest & Practical Notes
          </h3>
          <ul
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#222222",
              fontSize: "0.92rem",
              lineHeight: 1.8,
              paddingLeft: "1.25rem",
              margin: 0,
            }}
            className="space-y-2"
          >
            <li>
              <strong>Wildlife Management Areas:</strong> Middle Georgia's
              Dooly County area includes natural outdoor spaces that attract
              hunters and outdoor enthusiasts passing through the region.
            </li>
            <li>
              <strong>Georgia State Farmers Market (Perry):</strong> A short
              drive north, Perry's state market is a classic Georgia roadside
              attraction for southbound travelers starting their trip.
            </li>
            <li>
              <strong>Cordele, the "Watermelon Capital":</strong> Just ~26
              miles south on I-75, Cordele is famous for its Georgia
              watermelons and is worth a brief stop in summer months.
            </li>
            <li>
              <strong>Highway Services:</strong> The Unadilla exit area
              provides standard I-75 services — fuel, food, and lodging —
              without requiring navigation off the main highway.
            </li>
          </ul>
        </div>
      </Section>

      {/* NEARBY CITIES JOURNEY TIMELINE */}
      <Section background="default" paddingSize="lg" id="nearby-cities">
        <div className="text-center mb-12">
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.68rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Trip Planning
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              letterSpacing: "0.02em",
              marginBottom: "1rem",
            }}
          >
            Nearby Cities Journey Timeline
          </h2>
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#5a5a5a",
              fontSize: "0.95rem",
              lineHeight: 1.75,
              maxWidth: "580px",
              margin: "0 auto",
            }}
          >
            Driving distances and estimated travel times from Unadilla, GA
            to key cities along the I-75 corridor.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
              style={{ backgroundColor: "rgba(201,169,110,0.3)" }}
            />

            <div className="space-y-6">
              {nearbyCity.map((item, idx) => (
                <div key={item.city} className="flex items-start gap-6">
                  {/* Node */}
                  <div
                    className="hidden sm:flex flex-col items-center flex-shrink-0"
                    style={{ width: "48px" }}
                  >
                    <div
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: "#C9A96E",
                        border: "2px solid #F8F5F0",
                        boxShadow: "0 0 0 3px rgba(201,169,110,0.3)",
                        marginTop: "1.25rem",
                        flexShrink: 0,
                      }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className="flex-1 p-5 rounded-sm"
                    style={{
                      backgroundColor: "#fff",
                      boxShadow: "0 2px 12px rgba(34,34,34,0.07)",
                      border: "1px solid rgba(201,169,110,0.15)",
                      fontFamily: "Jost, sans-serif",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3
                          style={{
                            fontFamily: "var(--font-gilda-display), serif",
                            color: "#222222",
                            fontSize: "1.4rem",
                            fontWeight: 600,
                            marginBottom: "0.3rem",
                          }}
                        >
                          {item.city}
                        </h3>
                        <p
                          style={{
                            color: "#5a5a5a",
                            fontSize: "0.82rem",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                          }}
                        >
                          Via {item.via} · {item.direction}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <div
                          style={{
                            backgroundColor: "#F8F5F0",
                            borderRadius: "0.25rem",
                            padding: "0.6rem 1rem",
                            textAlign: "center",
                          }}
                        >
                          <div className="flex items-center gap-1.5 justify-center mb-1">
                            <Navigation size={12} color="#C9A96E" />
                            <span
                              style={{
                                fontSize: "0.6rem",
                                color: "#C9A96E",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                fontWeight: 600,
                              }}
                            >
                              Distance
                            </span>
                          </div>
                          <p
                            style={{
                              fontFamily: "var(--font-gilda-display), serif",
                              color: "#222222",
                              fontSize: "1.1rem",
                              fontWeight: 700,
                              margin: 0,
                            }}
                          >
                            {item.distance}
                          </p>
                        </div>
                        <div
                          style={{
                            backgroundColor: "#F8F5F0",
                            borderRadius: "0.25rem",
                            padding: "0.6rem 1rem",
                            textAlign: "center",
                          }}
                        >
                          <div className="flex items-center gap-1.5 justify-center mb-1">
                            <Clock size={12} color="#C9A96E" />
                            <span
                              style={{
                                fontSize: "0.6rem",
                                color: "#C9A96E",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                fontWeight: 600,
                              }}
                            >
                              Drive Time
                            </span>
                          </div>
                          <p
                            style={{
                              fontFamily: "var(--font-gilda-display), serif",
                              color: "#222222",
                              fontSize: "1.1rem",
                              fontWeight: 700,
                              margin: 0,
                            }}
                          >
                            {item.driveTime}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#9a9a9a",
              fontSize: "0.78rem",
              marginTop: "1.5rem",
              textAlign: "center",
            }}
          >
            * Distances and drive times are approximate and may vary with traffic conditions.
          </p>
        </div>
      </Section>

      {/* FAQ SECTION */}
      <section id="faq" className="relative w-full overflow-hidden">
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
                color: "#C9A96E",
                fontSize: "0.68rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "0.75rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              Common Questions
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqData.map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(6px)",
                  border: "1px solid rgba(201,169,110,0.25)",
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                  boxShadow: "0 4px 16px rgba(34,34,34,0.08)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  className="w-full text-left flex items-center justify-between gap-4 px-6 py-5"
                  style={{
                    fontFamily: "Jost, sans-serif",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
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
                      borderTop: "1px solid rgba(201,169,110,0.15)",
                      padding: "1.25rem 1.5rem",
                      backgroundColor: "rgba(253,252,250,0.6)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "Jost, sans-serif",
                        color: "#5a5a5a",
                        fontSize: "0.92rem",
                        lineHeight: 1.8,
                        margin: 0,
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

      {/* BOOK NOW CTA */}
      <section
        style={{ position: "relative", overflow: "hidden" }}
        id="book-now"
        aria-label="Book Now Call to Action"
      >
        <img
          src="https://images.pexels.com/photos/20272830/pexels-photo-20272830.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Scottish Inns hotel sign welcoming I-75 road trip travelers to Unadilla, Georgia"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(34,34,34,0.91)",
          }}
        />
        <div
          className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 py-24 text-center"
          style={{ fontFamily: "Jost, sans-serif" }}
        >
          <p
            style={{
              color: "#C9A96E",
              fontSize: "0.68rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            Reserve Your Room Tonight
          </p>
          <h2
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
              marginBottom: "1.25rem",
            }}
          >
            Your Unadilla Overnight Stop Awaits
          </h2>
          <p
            style={{
              color: "rgba(248,245,240,0.82)",
              fontSize: "1rem",
              lineHeight: 1.75,
              maxWidth: "580px",
              margin: "0 auto 2.5rem",
            }}
          >
            Don't push through a long stretch of I-75 on empty. Pull off in
            Unadilla, Georgia and let Scottish Inns — Jimss Lodging LLC give
            you the rest you need. Affordable rates. Clean rooms. Southern
            welcome.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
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
                textDecoration: "none",
                padding: "1rem 2.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 6px 24px rgba(201,169,110,0.5)",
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
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "1rem 2.5rem",
                borderRadius: "0.25rem",
                border: "1px solid rgba(248,245,240,0.5)",
              }}
            >
              View Rooms & Rates
            </Link>
          </div>

          {/* Address text — real crawlable NAP */}
          <p
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.5)",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              marginTop: "2.5rem",
            }}
          >
            <MapPin
              size={13}
              style={{ display: "inline", verticalAlign: "middle", marginRight: "0.4rem", color: "#C9A96E" }}
            />
            Scottish Inns — Jimss Lodging LLC &nbsp;·&nbsp; Unadilla, Georgia &nbsp;·&nbsp; I-75 Corridor
          </p>
        </div>
      </section>
    </>
  );
}