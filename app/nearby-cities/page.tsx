import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import {
  MapPin,
  Navigation,
  Clock,
  Star,
  ChevronRight,
  Route,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Cities Near Unadilla GA on I-75 | Scottish Inns",
  description:
    "Unadilla, GA sits between Macon, Perry, Cordele, and Valdosta on I-75. Stay at Scottish Inns — your affordable midpoint hotel on Georgia's I-75 corridor.",
  alternates: {
    canonical: "/nearby-cities",
  },
};

const faqData = [
  {
    question: "What cities are near Unadilla, Georgia on I-75?",
    answer:
      "Unadilla, Georgia is located on the I-75 corridor near Perry, Cordele, Macon, and Valdosta. These cities are all accessible via I-75 within a reasonable driving distance from Unadilla.",
  },
  {
    question:
      "Is Scottish Inns Unadilla a good base for visiting nearby Georgia cities?",
    answer:
      "Yes, Scottish Inns in Unadilla, GA is well positioned along I-75 for travelers visiting or passing through nearby Georgia cities including Macon, Perry, Cordele, and Valdosta.",
  },
  {
    question: "How close is Scottish Inns Unadilla to Cordele, GA?",
    answer:
      "Cordele, Georgia is one of the nearest cities to Unadilla along the I-75 corridor. Driving distances are shown in the journey timeline on this page.",
  },
  {
    question: "Why stay in Unadilla instead of Macon or Valdosta?",
    answer:
      "Scottish Inns in Unadilla, GA offers budget-friendly rates and direct I-75 access, making it a cost-effective alternative to larger city hotels for travelers who simply need a comfortable overnight stop between destinations.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const cities = [
  {
    name: "Perry, GA",
    direction: "North",
    approxMiles: "~20 miles",
    approxTime: "~22 min",
    description:
      "Perry is a well-known I-75 waypoint in Houston County, famous for the Georgia National Fairgrounds. A frequent stop for road-trip travelers navigating middle Georgia.",
    highlight: "Georgia National Fairgrounds & Agricenter",
    color: "#2D4A35",
    imageSrc: "https://images.pexels.com/photos/35464084/pexels-photo-35464084.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt: "Downtown Perry, Georgia near I-75 highway",
  },
  {
    name: "Cordele, GA",
    direction: "South",
    approxMiles: "~20 miles",
    approxTime: "~22 min",
    description:
      "Cordele sits just south of Unadilla on I-75 and is known as the Watermelon Capital of the World. A neighboring city easily reachable from Scottish Inns.",
    highlight: "Watermelon Capital of the World",
    color: "#2D4A35",
    imageSrc: "https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt: "Cordele, Georgia along the I-75 corridor",
  },
  {
    name: "Macon, GA",
    direction: "North",
    approxMiles: "~55 miles",
    approxTime: "~50 min",
    description:
      "Macon is a major Georgia city north of Unadilla on I-75, known for its rich music history, cherry blossoms, and Allman Brothers Band heritage. A vibrant destination for cultural travelers.",
    highlight: "Music Heritage & Cherry Blossom Festival",
    color: "#2D4A35",
    imageSrc: "https://images.pexels.com/photos/37191083/pexels-photo-37191083.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt: "Macon, Georgia downtown skyline along I-75 north corridor",
  },
  {
    name: "Valdosta, GA",
    direction: "South",
    approxMiles: "~130 miles",
    approxTime: "~2 hrs",
    description:
      "Valdosta anchors the southern end of Georgia's I-75 corridor and serves as a major hub near the Florida state line. Unadilla provides an ideal midpoint rest stop for travelers heading to or from Valdosta.",
    highlight: "Southern Gateway Near Florida Border",
    color: "#2D4A35",
    imageSrc:
      "https://images.pexels.com/photos/33133753/pexels-photo-33133753.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    imageAlt:
      "Valdosta, Georgia — southern I-75 anchor city near Florida border",
  },
];

const timelineCities = [
  { name: "Macon, GA", miles: "~55 mi N", position: "top" },
  { name: "Perry, GA", miles: "~20 mi N", position: "top" },
  { name: "Unadilla, GA", miles: "YOU ARE HERE", position: "center" },
  { name: "Cordele, GA", miles: "~20 mi S", position: "bottom" },
  { name: "Valdosta, GA", miles: "~130 mi S", position: "bottom" },
];

const whyStayReasons = [
  {
    icon: Star,
    title: "Budget-Friendly Rates",
    body: "Skip the inflated hotel prices in larger cities. Scottish Inns offers comfortable, affordable lodging at a fraction of big-city costs.",
  },
  {
    icon: Route,
    title: "Direct I-75 Access",
    body: "Our Unadilla location puts you right on I-75 — no detours, no extra miles. Simply exit, rest, and re-enter the highway refreshed.",
  },
  {
    icon: Navigation,
    title: "True Midpoint Location",
    body: "Perfectly positioned between Macon and Valdosta, Unadilla lets you break a long drive into manageable legs without going out of your way.",
  },
  {
    icon: MapPin,
    title: "Convenient to All Nearby Cities",
    body: "Perry, Cordele, Macon, and Valdosta are all accessible within a short drive from our front door — ideal for day trips or planned stopovers.",
  },
];

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/nearby-cities",
  telephone: "+1-478-783-0000",
  email: "jimsslodging@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1062 Pine St",
    addressLocality: "Unadilla",
    addressRegion: "GA",
    postalCode: "31091",
    addressCountry: "US",
  },
  areaServed: "I-75 corridor, Unadilla, Georgia",
};

export default function NearbyCitiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Nearby Cities", href: "/nearby-cities" },
        ]}
      />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#2D4A35", minHeight: "520px" }}
        aria-label="Nearby Cities Hero"
      >
        <img
          src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="I-75 highway stretching through Georgia — Unadilla sits at the heart of the corridor"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.18 }}
        />
        {/* Gold gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(201,169,110,0.08) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-24 md:py-36 text-center">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span
              className="block h-px w-10"
              style={{ backgroundColor: "#C9A96E", opacity: 0.7 }}
            />
            <span
              className="uppercase text-xs tracking-widest font-semibold"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              I-75 Corridor · Georgia
            </span>
            <span
              className="block h-px w-10"
              style={{ backgroundColor: "#C9A96E", opacity: 0.7 }}
            />
          </div>

          <h1
            className="mb-6 leading-tight"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
              fontWeight: 600,
              color: "#F5F0E8",
              letterSpacing: "0.02em",
            }}
          >
            Unadilla, GA — Your Gateway to <br className="hidden md:block" />
            <span style={{ color: "#C9A96E" }}>Middle Georgia</span>
          </h1>

          <p
            className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed mb-10"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(245,240,232,0.82)",
            }}
          >
            Positioned at the heart of Georgia's I-75 corridor, Unadilla is
            within easy reach of Macon, Perry, Cordele, and Valdosta. Scottish
            Inns is your ideal home base for exploring middle and south Georgia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book-now"
              className="inline-block uppercase tracking-widest font-bold text-xs px-10 py-4 transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                borderRadius: "0.25rem",
                fontFamily: "Jost, sans-serif",
                boxShadow: "0 4px 18px rgba(201,169,110,0.4)",
              }}
            >
              Book Your Room
            </Link>
            <a
              href="#journey-timeline"
              className="inline-block uppercase tracking-widest font-semibold text-xs px-10 py-4 transition-all duration-200"
              style={{
                border: "1px solid rgba(201,169,110,0.6)",
                color: "#C9A96E",
                borderRadius: "0.25rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              See Nearby Cities
            </a>
          </div>
        </div>

        {/* Bottom decorative rule */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)",
            opacity: 0.5,
          }}
        />
      </section>

      {/* ── Quick Answer ── */}
      <section
        aria-label="Quick Answer"
        style={{ backgroundColor: "#F5F0E8" }}
        className="border-b"
      >
        <div
          className="mx-auto max-w-6xl px-4 py-8 md:py-10"
          style={{ borderColor: "rgba(201,169,110,0.3)" }}
        >
          <div
            className="flex gap-4 items-start p-6 md:p-8"
            style={{
              backgroundColor: "#fff",
              borderLeft: "4px solid #C9A96E",
              borderRadius: "0.25rem",
              boxShadow: "0 2px 12px rgba(28,28,28,0.06)",
            }}
          >
            <MapPin
              size={22}
              className="flex-shrink-0 mt-0.5"
              style={{ color: "#C9A96E" }}
            />
            <div>
              <p
                className="text-xs uppercase tracking-widest font-semibold mb-2"
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "#C9A96E",
                }}
              >
                Quick Answer
              </p>
              <p
                className="text-sm md:text-base leading-relaxed"
                style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
              >
                Unadilla, Georgia is centrally positioned on the I-75 corridor
                between major Georgia cities including Macon, Perry, Cordele,
                and Valdosta, making it an ideal midpoint stop for highway
                travelers. Scottish Inns — Jimss Lodging LLC offers affordable
                lodging in Unadilla, GA for guests driving I-75 who want a
                convenient base near these surrounding Georgia cities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── I-75 Corridor Overview ── */}
      <Section background="white" paddingSize="lg" maxWidth="xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-3"
              style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
            >
              The Corridor
            </p>
            <h2
              className="mb-5 leading-tight"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 600,
                color: "#2D4A35",
              }}
            >
              Georgia's I-75: A Road-Tripper's Highway
            </h2>
            <p
              className="text-sm md:text-base leading-relaxed mb-4"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Interstate 75 is one of the most traveled highways in the American
              South, slicing through the heart of Georgia from the Tennessee
              border all the way to the Florida state line. Along the way, it
              connects cities of all sizes — from the urban energy of Atlanta in
              the north to the sun-soaked communities near Valdosta in the
              south.
            </p>
            <p
              className="text-sm md:text-base leading-relaxed mb-4"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Unadilla sits at a strategically central position on this corridor
              — roughly equidistant between several key middle Georgia cities.
              For road-trip travelers who need to break their journey, refuel,
              or simply rest for the night, Unadilla offers genuine convenience
              without the congestion of larger cities.
            </p>
            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Scottish Inns — Jimss Lodging LLC is positioned to serve exactly
              these travelers: those moving through middle Georgia on I-75 who
              value comfort, value, and easy access to the highway.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Georgia I-75 highway road signs showing distances to nearby cities"
              className="w-full rounded object-cover"
              style={{
                borderRadius: "0.25rem",
                boxShadow: "0 8px 32px rgba(28,28,28,0.12)",
                maxHeight: "380px",
              }}
            />
            <div
              className="absolute -bottom-4 -left-4 px-5 py-4 hidden md:block"
              style={{
                backgroundColor: "#2D4A35",
                borderRadius: "0.25rem",
                boxShadow: "0 4px 16px rgba(28,28,28,0.18)",
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-1"
                style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
              >
                Unadilla, GA
              </p>
              <p
                className="font-semibold text-base"
                style={{
                  color: "#F5F0E8",
                  fontFamily: "Cormorant Garamond, serif",
                }}
              >
                Heart of the Corridor
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Journey Timeline ── */}
      <Section
        background="default"
        paddingSize="lg"
        maxWidth="xl"
        id="journey-timeline"
        withDivider
      >
        <div className="text-center mb-12">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-3"
            style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
          >
            Trip Planning
          </p>
          <h2
            className="mb-4"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              color: "#2D4A35",
            }}
          >
            Nearby Cities Journey Timeline
          </h2>
          <p
            className="mx-auto max-w-xl text-sm leading-relaxed"
            style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
          >
            Approximate driving distances from Unadilla, GA to key cities along
            the I-75 corridor to help you plan your Georgia road trip.
          </p>
        </div>

        {/* Timeline visual */}
        <div className="relative mx-auto max-w-lg">
          {/* Vertical line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 hidden md:block"
            style={{ backgroundColor: "#C9A96E", opacity: 0.4 }}
          />

          <div className="flex flex-col gap-0">
            {timelineCities.map((city, idx) => {
              const isCenter = city.name === "Unadilla, GA";
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={city.name}
                  className={`relative flex items-center gap-4 py-5 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-row`}
                >
                  {/* Label side */}
                  <div
                    className={`flex-1 ${
                      isLeft ? "md:text-right" : "md:text-left"
                    } text-left`}
                  >
                    <p
                      className="font-semibold text-base md:text-lg"
                      style={{
                        fontFamily: "Cormorant Garamond, serif",
                        color: isCenter ? "#C9A96E" : "#2D4A35",
                      }}
                    >
                      {city.name}
                    </p>
                    <p
                      className="text-xs tracking-wide"
                      style={{
                        fontFamily: "Jost, sans-serif",
                        color: isCenter ? "#C9A96E" : "#5a5a5a",
                        fontWeight: isCenter ? 600 : 400,
                      }}
                    >
                      {city.miles}
                    </p>
                  </div>

                  {/* Dot */}
                  <div
                    className="flex-shrink-0 flex items-center justify-center z-10"
                    style={{
                      width: isCenter ? "2.5rem" : "1.6rem",
                      height: isCenter ? "2.5rem" : "1.6rem",
                      borderRadius: "50%",
                      backgroundColor: isCenter ? "#C9A96E" : "#2D4A35",
                      border: isCenter
                        ? "3px solid #F5F0E8"
                        : "2px solid #C9A96E",
                      boxShadow: isCenter
                        ? "0 0 0 3px rgba(201,169,110,0.4)"
                        : "none",
                    }}
                  >
                    {isCenter ? (
                      <MapPin size={14} color="#1C1C1C" />
                    ) : (
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "#C9A96E",
                          display: "block",
                        }}
                      />
                    )}
                  </div>

                  {/* Spacer side */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>

        <p
          className="text-center text-xs mt-8"
          style={{
            fontFamily: "Jost, sans-serif",
            color: "#9a9a9a",
          }}
        >
          * Distances are approximate and may vary based on route and traffic
          conditions.
        </p>
      </Section>

      {/* ── City Spotlight: Macon ── */}
      <Section background="white" paddingSize="lg" maxWidth="xl">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="relative order-2 md:order-1">
            <img
              src="https://images.pexels.com/photos/32227332/pexels-photo-32227332.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Macon, Georgia downtown with cherry blossoms — a major I-75 city north of Unadilla"
              className="w-full object-cover"
              style={{
                borderRadius: "0.25rem",
                maxHeight: "360px",
                boxShadow: "0 6px 28px rgba(28,28,28,0.12)",
              }}
            />
            <div
              className="absolute top-4 left-4 px-3 py-1.5"
              style={{
                backgroundColor: "#C9A96E",
                borderRadius: "0.25rem",
              }}
            >
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
              >
                ~55 mi North
              </span>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-2"
              style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
            >
              City Spotlight
            </p>
            <h2
              className="mb-4"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 600,
                color: "#2D4A35",
              }}
            >
              Macon, Georgia
            </h2>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Macon is one of Georgia's most culturally rich cities, located
              approximately 55 miles north of Unadilla via I-75. Known as the
              home of the Allman Brothers Band and famous for its spectacular
              cherry blossom displays each spring, Macon draws visitors from
              across the South.
            </p>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              For I-75 travelers departing from Macon heading south, Unadilla
              is a natural first stop. Likewise, northbound travelers can use
              Scottish Inns as a launch point for a Macon day trip before
              continuing their journey.
            </p>
            <div
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: "#2D4A35", fontFamily: "Jost, sans-serif" }}
            >
              <Clock size={15} style={{ color: "#C9A96E" }} />
              <span>Approx. 50 min drive via I-75 N</span>
            </div>
          </div>
        </div>
      </Section>

      {/* ── City Spotlight: Perry ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl" withDivider>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-2"
              style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
            >
              City Spotlight
            </p>
            <h2
              className="mb-4"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 600,
                color: "#2D4A35",
              }}
            >
              Perry, Georgia
            </h2>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Perry, Georgia is one of the most recognizable names on the I-75
              corridor in middle Georgia, located approximately 20 miles north
              of Unadilla in Houston County. Familiar to countless road-trip
              travelers, Perry is best known as the home of the Georgia National
              Fairgrounds & Agricenter.
            </p>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Many travelers stopping in Perry use the city as a reference point
              when navigating middle Georgia. Unadilla is just a short hop south
              on I-75, making Scottish Inns a convenient overflow or
              budget-friendly alternative for those seeking lodging near the
              Perry area without city-center pricing.
            </p>
            <div
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: "#2D4A35", fontFamily: "Jost, sans-serif" }}
            >
              <Clock size={15} style={{ color: "#C9A96E" }} />
              <span>Approx. 22 min drive via I-75 N</span>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/35464084/pexels-photo-35464084.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Georgia National Fairgrounds in Perry, Georgia — a key I-75 landmark near Unadilla"
              className="w-full object-cover"
              style={{
                borderRadius: "0.25rem",
                maxHeight: "360px",
                boxShadow: "0 6px 28px rgba(28,28,28,0.12)",
              }}
            />
            <div
              className="absolute top-4 left-4 px-3 py-1.5"
              style={{
                backgroundColor: "#C9A96E",
                borderRadius: "0.25rem",
              }}
            >
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
              >
                ~20 mi North
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* ── City Spotlight: Cordele ── */}
      <Section background="white" paddingSize="lg" maxWidth="xl">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="relative order-2 md:order-1">
            <img
              src="https://images.pexels.com/photos/32014642/pexels-photo-32014642.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Cordele, Georgia — the Watermelon Capital of the World, just south of Unadilla on I-75"
              className="w-full object-cover"
              style={{
                borderRadius: "0.25rem",
                maxHeight: "360px",
                boxShadow: "0 6px 28px rgba(28,28,28,0.12)",
              }}
            />
            <div
              className="absolute top-4 left-4 px-3 py-1.5"
              style={{
                backgroundColor: "#C9A96E",
                borderRadius: "0.25rem",
              }}
            >
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
              >
                ~20 mi South
              </span>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-2"
              style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
            >
              City Spotlight
            </p>
            <h2
              className="mb-4"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 600,
                color: "#2D4A35",
              }}
            >
              Cordele, Georgia
            </h2>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Cordele is Unadilla's closest major neighbor to the south on I-75,
              located approximately 20 miles away. Dubbed the Watermelon Capital
              of the World, Cordele sits in Crisp County and serves as a
              regional hub for south-central Georgia.
            </p>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Travelers moving between Cordele and cities to the north regularly
              pass through Unadilla on I-75. Scottish Inns is an excellent
              lodging option for anyone conducting business or leisure travel
              between these two neighboring Georgia communities.
            </p>
            <div
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: "#2D4A35", fontFamily: "Jost, sans-serif" }}
            >
              <Clock size={15} style={{ color: "#C9A96E" }} />
              <span>Approx. 22 min drive via I-75 S</span>
            </div>
          </div>
        </div>
      </Section>

      {/* ── City Spotlight: Valdosta ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl" withDivider>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-2"
              style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
            >
              City Spotlight
            </p>
            <h2
              className="mb-4"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 600,
                color: "#2D4A35",
              }}
            >
              Valdosta, Georgia
            </h2>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              Valdosta anchors the southern end of Georgia's I-75 highway and
              is one of the state's most significant cities for travelers
              heading toward Florida. Located approximately 130 miles south of
              Unadilla, Valdosta is a major urban center in Lowndes County
              serving as a gateway between Georgia and the Sunshine State.
            </p>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
            >
              For travelers making the full run down I-75 from Atlanta or
              northern Georgia toward Valdosta and beyond, Unadilla represents
              a natural and strategic midpoint. Rather than driving the full
              distance in one push, many travelers find that stopping at
              Scottish Inns in Unadilla provides the ideal rest break before
              completing the final leg of their journey south.
            </p>
            <div
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: "#2D4A35", fontFamily: "Jost, sans-serif" }}
            >
              <Clock size={15} style={{ color: "#C9A96E" }} />
              <span>Approx. 2 hrs drive via I-75 S</span>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/31546896/pexels-photo-31546896.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Valdosta, Georgia — southern I-75 anchor city near the Florida border"
              className="w-full object-cover"
              style={{
                borderRadius: "0.25rem",
                maxHeight: "360px",
                boxShadow: "0 6px 28px rgba(28,28,28,0.12)",
              }}
            />
            <div
              className="absolute top-4 left-4 px-3 py-1.5"
              style={{
                backgroundColor: "#C9A96E",
                borderRadius: "0.25rem",
              }}
            >
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
              >
                ~130 mi South
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Route Line Graphics & Location Markers ── */}
      <Section
        background="custom"
        customBackground="#2D4A35"
        paddingSize="lg"
        maxWidth="2xl"
      >
        <div className="text-center mb-10">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-3"
            style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
          >
            I-75 Corridor Map
          </p>
          <h2
            className="mb-3"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 600,
              color: "#F5F0E8",
            }}
          >
            Unadilla's Position on the I-75 Highway
          </h2>
          <p
            className="mx-auto max-w-xl text-sm leading-relaxed"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(245,240,232,0.72)",
            }}
          >
            A visual reference showing Scottish Inns' central location relative
            to nearby Georgia cities along Interstate 75.
          </p>
        </div>

        {/* Highway graphic */}
        <div
          className="relative mx-auto"
          style={{ maxWidth: "680px" }}
          role="img"
          aria-label="Highway route graphic showing Unadilla centrally positioned between Macon to the north and Valdosta to the south on I-75"
        >
          {/* North label */}
          <div className="flex justify-center mb-2">
            <span
              className="text-xs tracking-widest uppercase font-semibold flex items-center gap-1"
              style={{ color: "rgba(201,169,110,0.7)", fontFamily: "Jost, sans-serif" }}
            >
              ↑ North — Atlanta / Tennessee
            </span>
          </div>

          {/* Road container */}
          <div className="relative flex flex-col items-center">
            {/* Highway line */}
            <div
              className="relative w-24 flex flex-col items-center"
              style={{ gap: 0 }}
            >
              {/* City markers stacked vertically */}
              {[
                { name: "Macon, GA", miles: "~55 mi", color: "#F5F0E8", bg: "rgba(245,240,232,0.1)", isMain: false },
                { name: "Perry, GA", miles: "~20 mi", color: "#F5F0E8", bg: "rgba(245,240,232,0.1)", isMain: false },
                { name: "Unadilla, GA", miles: "Scottish Inns", color: "#1C1C1C", bg: "#C9A96E", isMain: true },
                { name: "Cordele, GA", miles: "~20 mi", color: "#F5F0E8", bg: "rgba(245,240,232,0.1)", isMain: false },
                { name: "Valdosta, GA", miles: "~130 mi", color: "#F5F0E8", bg: "rgba(245,240,232,0.1)", isMain: false },
              ].map((marker, idx, arr) => (
                <div key={marker.name} className="flex items-center w-full" style={{ width: "640px" }}>
                  {/* Left label (even indices) */}
                  <div className="flex-1 flex justify-end pr-6">
                    {idx % 2 === 0 && !marker.isMain && (
                      <div className="text-right">
                        <p
                          className="font-semibold text-sm"
                          style={{
                            fontFamily: "Cormorant Garamond, serif",
                            color: "#F5F0E8",
                          }}
                        >
                          {marker.name}
                        </p>
                        <p
                          className="text-xs"
                          style={{
                            fontFamily: "Jost, sans-serif",
                            color: "rgba(201,169,110,0.8)",
                          }}
                        >
                          {marker.miles}
                        </p>
                      </div>
                    )}
                    {marker.isMain && (
                      <div className="text-right">
                        <p
                          className="font-bold text-base"
                          style={{
                            fontFamily: "Cormorant Garamond, serif",
                            color: "#C9A96E",
                          }}
                        >
                          {marker.name}
                        </p>
                        <p
                          className="text-xs font-semibold"
                          style={{
                            fontFamily: "Jost, sans-serif",
                            color: "#C9A96E",
                          }}
                        >
                          {marker.miles}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Highway & dot */}
                  <div className="flex flex-col items-center" style={{ width: "48px" }}>
                    {idx > 0 && (
                      <div
                        style={{
                          width: "4px",
                          height: "32px",
                          backgroundColor: "#C9A96E",
                          opacity: 0.5,
                        }}
                      />
                    )}
                    <div
                      style={{
                        width: marker.isMain ? "2rem" : "1.2rem",
                        height: marker.isMain ? "2rem" : "1.2rem",
                        borderRadius: "50%",
                        backgroundColor: marker.isMain ? "#C9A96E" : "rgba(201,169,110,0.3)",
                        border: `2px solid ${marker.isMain ? "#F5F0E8" : "#C9A96E"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        boxShadow: marker.isMain ? "0 0 0 4px rgba(201,169,110,0.25)" : "none",
                        zIndex: 2,
                      }}
                    >
                      {marker.isMain && <MapPin size={12} color="#1C1C1C" />}
                    </div>
                    {idx < arr.length - 1 && (
                      <div
                        style={{
                          width: "4px",
                          height: "32px",
                          backgroundColor: "#C9A96E",
                          opacity: 0.5,
                        }}
                      />
                    )}
                  </div>

                  {/* Right label (odd indices) */}
                  <div className="flex-1 pl-6">
                    {idx % 2 !== 0 && !marker.isMain && (
                      <div>
                        <p
                          className="font-semibold text-sm"
                          style={{
                            fontFamily: "Cormorant Garamond, serif",
                            color: "#F5F0E8",
                          }}
                        >
                          {marker.name}
                        </p>
                        <p
                          className="text-xs"
                          style={{
                            fontFamily: "Jost, sans-serif",
                            color: "rgba(201,169,110,0.8)",
                          }}
                        >
                          {marker.miles}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* South label */}
          <div className="flex justify-center mt-2">
            <span
              className="text-xs tracking-widest uppercase font-semibold flex items-center gap-1"
              style={{ color: "rgba(201,169,110,0.7)", fontFamily: "Jost, sans-serif" }}
            >
              ↓ South — Florida Border
            </span>
          </div>
        </div>

        {/* I-75 shield graphic */}
        <div className="flex justify-center mt-10">
          <div
            className="inline-flex items-center gap-3 px-6 py-3"
            style={{
              border: "1px solid rgba(201,169,110,0.3)",
              borderRadius: "0.25rem",
              backgroundColor: "rgba(201,169,110,0.07)",
            }}
          >
            <div
              className="flex items-center justify-center font-bold text-sm"
              style={{
                width: "2.5rem",
                height: "2.5rem",
                backgroundColor: "#C9A96E",
                borderRadius: "0.25rem",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
              }}
            >
              I-75
            </div>
            <p
              className="text-sm"
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(245,240,232,0.8)",
              }}
            >
              Interstate 75 · Middle Georgia Corridor
            </p>
          </div>
        </div>
      </Section>

      {/* ── Why Stay in Unadilla ── */}
      <Section background="white" paddingSize="lg" maxWidth="xl">
        <div className="text-center mb-12">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-3"
            style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
          >
            The Smart Choice
          </p>
          <h2
            className="mb-4"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 600,
              color: "#2D4A35",
            }}
          >
            Why Stay in Unadilla Instead?
          </h2>
          <p
            className="mx-auto max-w-2xl text-sm leading-relaxed"
            style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
          >
            Larger cities like Macon and Valdosta offer plenty — but for
            highway travelers who simply need a quality overnight stop, Scottish
            Inns in Unadilla offers compelling advantages that bigger city
            hotels can't match.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyStayReasons.map((reason) => {
            const IconComp = reason.icon;
            return (
              <div
                key={reason.title}
                className="flex flex-col p-6"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderRadius: "0.25rem",
                  borderTop: "3px solid #C9A96E",
                  boxShadow: "0 2px 12px rgba(28,28,28,0.06)",
                }}
              >
                <div
                  className="flex items-center justify-center mb-4"
                  style={{
                    width: "3rem",
                    height: "3rem",
                    backgroundColor: "#2D4A35",
                    borderRadius: "0.25rem",
                  }}
                >
                  <IconComp size={20} color="#C9A96E" strokeWidth={1.5} />
                </div>
                <h3
                  className="mb-3 text-lg"
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#2D4A35",
                    fontWeight: 600,
                  }}
                >
                  {reason.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
                >
                  {reason.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Local Relevance */}
        <div
          className="mt-12 p-6 md:p-8"
          style={{
            backgroundColor: "#F5F0E8",
            borderRadius: "0.25rem",
            borderLeft: "4px solid #2D4A35",
          }}
        >
          <h3
            className="mb-3 text-xl"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#2D4A35",
              fontWeight: 600,
            }}
          >
            Serving the I-75 Corridor Through Middle Georgia
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
          >
            Scottish Inns serves I-75 corridor travelers whose trips connect
            cities across middle and south Georgia, including Macon, Perry,
            Cordele, and Valdosta. The property's Unadilla, Georgia location
            places it within easy reach of all these cities, making it the
            logical lodging choice for road-trip guests traveling the I-75
            service area through middle Georgia.
          </p>
          <p
            className="text-xs mt-3"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "#9a9a9a",
            }}
          >
            Service area: I-75 corridor, Unadilla, Georgia
          </p>
        </div>
      </Section>

      {/* ── FAQ Section ── */}
      <Section background="default" paddingSize="lg" maxWidth="xl" withDivider>
        <div className="text-center mb-10">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-3"
            style={{ fontFamily: "Jost, sans-serif", color: "#C9A96E" }}
          >
            Frequently Asked Questions
          </p>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 600,
              color: "#2D4A35",
            }}
          >
            Cities Near Unadilla on I-75 — FAQ
          </h2>
        </div>

        <div className="mx-auto max-w-3xl flex flex-col gap-4">
          {faqData.map((item, idx) => (
            <div
              key={idx}
              className="p-6"
              style={{
                backgroundColor: "#fff",
                borderRadius: "0.25rem",
                boxShadow: "0 2px 10px rgba(28,28,28,0.06)",
                borderLeft: "3px solid #C9A96E",
              }}
            >
              <h3
                className="mb-3 text-lg font-semibold"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  color: "#2D4A35",
                }}
              >
                {item.question}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "Jost, sans-serif", color: "#1C1C1C" }}
              >
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Book Now CTA ── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#2D4A35" }}
        aria-label="Book Now Call to Action"
      >
        <img
          src="https://images.pexels.com/photos/32418084/pexels-photo-32418084.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Comfortable hotel room at Scottish Inns Unadilla — affordable lodging on I-75"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.12 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(201,169,110,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 md:py-28 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span
              className="block h-px w-10"
              style={{ backgroundColor: "#C9A96E", opacity: 0.6 }}
            />
            <span
              className="uppercase text-xs tracking-widest font-semibold"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
            >
              Your I-75 Rest Stop
            </span>
            <span
              className="block h-px w-10"
              style={{ backgroundColor: "#C9A96E", opacity: 0.6 }}
            />
          </div>

          <h2
            className="mb-5 leading-tight"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2rem, 5vw, 3.4rem)",
              fontWeight: 600,
              color: "#F5F0E8",
            }}
          >
            Ready to Plan Your Georgia Road Trip?
          </h2>

          <p
            className="mx-auto max-w-xl text-base leading-relaxed mb-10"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(245,240,232,0.80)",
            }}
          >
            Secure your room at Scottish Inns in Unadilla, GA before you hit
            I-75. Affordable rates, direct highway access, and a central
            location between Macon, Perry, Cordele, and Valdosta.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book-now"
              className="inline-block uppercase tracking-widest font-bold text-xs px-12 py-4 transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                borderRadius: "0.25rem",
                fontFamily: "Jost, sans-serif",
                boxShadow: "0 4px 20px rgba(201,169,110,0.45)",
              }}
            >
              Book Your Room Now
            </Link>
            <Link
              href="/rooms-and-rates"
              className="inline-flex items-center gap-2 uppercase tracking-widest font-semibold text-xs px-10 py-4 transition-all duration-200"
              style={{
                border: "1px solid rgba(201,169,110,0.55)",
                color: "#C9A96E",
                borderRadius: "0.25rem",
                fontFamily: "Jost, sans-serif",
              }}
            >
              View Rooms & Rates
              <ChevronRight size={14} />
            </Link>
          </div>

          <p
            className="mt-8 text-xs"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(245,240,232,0.45)",
            }}
          >
            Scottish Inns — Jimss Lodging LLC · Unadilla, Georgia · I-75
            Corridor
          </p>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)",
            opacity: 0.5,
          }}
        />
      </section>

      <Footer />
    </>
  );
}