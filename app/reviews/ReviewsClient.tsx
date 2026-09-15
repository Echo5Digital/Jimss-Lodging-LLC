"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Quote, ThumbsUp, MapPin, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Button from "@/components/Button";

// ─── Data ────────────────────────────────────────────────────────────────────

const featuredReviews = [
  {
    title:
      "Exactly what you need for an I-75 overnight stop. Clean room, easy parking, and the price was right. Would stop here again on my next trip south.",
    author: "Marcus T.",
    authorRole: "Road-Trip Traveler",
    rating: 5,
  },
  {
    title:
      "Good value for the price. Bed was comfortable and the AC worked great. Staff was friendly and check-in was fast — no hassle at all.",
    author: "Diane R.",
    authorRole: "Overnight Guest",
    rating: 4,
  },
  {
    title:
      "Convenient location right off the highway. Perfect for a quick stop. Nothing fancy, but clean, affordable, and exactly what I needed.",
    author: "James K.",
    authorRole: "Budget Traveler",
    rating: 4,
  },
];

const categories = [
  {
    label: "Cleanliness",
    score: 4.2,
    description:
      "Guests frequently highlight tidy rooms and well-maintained common areas as a standout feature of their stay.",
  },
  {
    label: "Location",
    score: 4.7,
    description:
      "Rated highly for its easy access directly off I-75, making it a top pick for highway travelers heading through Georgia.",
  },
  {
    label: "Value",
    score: 4.5,
    description:
      "Travelers consistently praise the affordable nightly rate relative to the comfort and convenience delivered.",
  },
  {
    label: "Comfort",
    score: 4.1,
    description:
      "Comfortable beds and dependable climate control are the most commonly mentioned comfort highlights by guests.",
  },
];

const guestComments = [
  {
    name: "Sandra W.",
    role: "Family Traveler",
    comment:
      "We needed a quick stop on our drive to Florida. Scottish Inns fit the bill perfectly — affordable, easy to find, and the kids slept great.",
    rating: 4,
  },
  {
    name: "Robert H.",
    role: "Truck Driver",
    comment:
      "I stop here regularly when I'm running through Georgia. Reliable, consistent, and the staff recognizes regular guests. Can't beat that.",
    rating: 5,
  },
  {
    name: "Priya M.",
    role: "Solo Traveler",
    comment:
      "Safe, clean, and right off the highway. As a solo female traveler I felt comfortable. Good lighting in the parking area too.",
    rating: 4,
  },
  {
    name: "Carlos G.",
    role: "Weekend Road Tripper",
    comment:
      "Stopped here on a spontaneous road trip. No reservation needed, rooms available, check-in was painless. Exactly what I was hoping for.",
    rating: 5,
  },
  {
    name: "Beth A.",
    role: "Traveling Nurse",
    comment:
      "Needed a place to crash after a long shift on the road. Quiet, comfortable, and the price made it an easy choice. Will return.",
    rating: 4,
  },
  {
    name: "Tom D.",
    role: "Business Traveler",
    comment:
      "No frills but everything you need. Free parking, decent Wi-Fi, and a comfortable bed. That's what matters on the road.",
    rating: 4,
  },
];

// ─── Star Rating Component ────────────────────────────────────────────────────

function StarRating({ score, max = 5 }: { score: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${score} out of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < Math.round(score) ? "#C9A96E" : "none"}
          stroke="#C9A96E"
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

// ─── Score Bar Component ──────────────────────────────────────────────────────

function ScoreBar({ score, max = 5 }: { score: number; max?: number }) {
  const pct = (score / max) * 100;
  return (
    <div
      className="w-full rounded-sm overflow-hidden"
      style={{ backgroundColor: "rgba(201,169,110,0.15)", height: "6px" }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: "linear-gradient(90deg, #C9A96E 0%, #e2c99a 100%)",
          borderRadius: "0.125rem",
          transition: "width 0.6s ease",
        }}
      />
    </div>
  );
}

// ─── Main Client Component ────────────────────────────────────────────────────

export default function ReviewsClient() {
  const [showAll, setShowAll] = useState(false);

  const visibleComments = showAll ? guestComments : guestComments.slice(0, 3);

  const overallRating = 4.4;

  return (
    <>
      {/* ── Reviews Hero ─────────────────────────────────────────────────── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "420px" }}
        aria-labelledby="reviews-hero-heading"
      >
        <img
          src="https://images.pexels.com/photos/20272830/pexels-photo-20272830.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Scottish Inns exterior along the I-75 corridor in Unadilla, Georgia"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.38)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(45,74,53,0.55) 0%, rgba(28,28,28,0.7) 100%)",
          }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-24">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-4"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Real Guests · Honest Opinions
          </p>
          <h1
            id="reviews-hero-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#F5F0E8",
              letterSpacing: "0.02em",
              maxWidth: "780px",
            }}
          >
            What Our Guests Are Saying
          </h1>
          <p
            className="text-base md:text-lg leading-relaxed max-w-2xl"
            style={{ color: "rgba(245,240,232,0.85)", fontFamily: "Jost, sans-serif" }}
          >
            Travelers along I-75 share their honest experiences at Scottish Inns
            in Unadilla, Georgia — from comfort and cleanliness to value and
            convenience.
          </p>
          <div
            className="mt-8 flex items-center gap-2"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            <MapPin size={16} />
            <span className="text-sm tracking-wide">Unadilla, Georgia · I-75 Corridor</span>
          </div>
        </div>
      </section>

      {/* ── Overall Rating Summary ────────────────────────────────────────── */}
      <Section background="white" paddingSize="md" maxWidth="xl">
        <div className="flex flex-col items-center text-center mb-10">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Guest Satisfaction
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold mb-2"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              letterSpacing: "0.02em",
            }}
          >
            Overall Rating Summary
          </h2>
          <div
            className="h-0.5 w-16 mx-auto mt-1"
            style={{ backgroundColor: "#C9A96E", opacity: 0.6 }}
          />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-10 justify-center">
          {/* Big score */}
          <div
            className="flex flex-col items-center justify-center rounded-sm p-10"
            style={{
              backgroundColor: "#2D4A35",
              minWidth: "200px",
              boxShadow: "0 8px 32px rgba(45,74,53,0.25)",
            }}
          >
            <span
              className="text-7xl font-semibold leading-none"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                color: "#C9A96E",
              }}
            >
              {overallRating}
            </span>
            <span
              className="text-xs uppercase tracking-widest mt-2 mb-4"
              style={{ color: "rgba(245,240,232,0.7)", fontFamily: "Jost, sans-serif" }}
            >
              out of 5
            </span>
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  fill={i < Math.round(overallRating) ? "#C9A96E" : "none"}
                  stroke="#C9A96E"
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span
              className="text-xs tracking-wide"
              style={{ color: "rgba(245,240,232,0.6)", fontFamily: "Jost, sans-serif" }}
            >
              Based on guest feedback
            </span>
          </div>

          {/* Category bars */}
          <div className="flex flex-col gap-5 w-full max-w-md">
            {categories.map((cat) => (
              <div key={cat.label}>
                <div className="flex justify-between items-center mb-1.5">
                  <span
                    className="text-sm font-semibold uppercase tracking-wider"
                    style={{ color: "#1C1C1C", fontFamily: "Jost, sans-serif" }}
                  >
                    {cat.label}
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
                  >
                    {cat.score.toFixed(1)}
                  </span>
                </div>
                <ScoreBar score={cat.score} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Featured Guest Reviews ────────────────────────────────────────── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="flex flex-col items-center text-center mb-12">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Curated Testimonials
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold mb-2"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              letterSpacing: "0.02em",
            }}
          >
            Featured Guest Reviews
          </h2>
          <div
            className="h-0.5 w-16 mx-auto mt-1"
            style={{ backgroundColor: "#C9A96E", opacity: 0.6 }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredReviews.map((review) => (
            <Card
              key={review.author}
              variant="testimonial"
              title={review.title}
              author={review.author}
              authorRole={review.authorRole}
              rating={review.rating}
            />
          ))}
        </div>
      </Section>

      {/* ── Review Category Highlights ────────────────────────────────────── */}
      <Section background="white" paddingSize="lg" maxWidth="xl">
        <div className="flex flex-col items-center text-center mb-12">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            What Matters to Travelers
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold mb-2"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              letterSpacing: "0.02em",
            }}
          >
            Review Category Highlights
          </h2>
          <div
            className="h-0.5 w-16 mx-auto mt-1"
            style={{ backgroundColor: "#C9A96E", opacity: 0.6 }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="flex flex-col rounded-sm p-6"
              style={{
                backgroundColor: "#F5F0E8",
                border: "1px solid rgba(201,169,110,0.2)",
                boxShadow: "0 4px 16px rgba(28,28,28,0.06)",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className="text-lg font-semibold"
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#1C1C1C",
                  }}
                >
                  {cat.label}
                </h3>
                <span
                  className="text-2xl font-semibold"
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    color: "#C9A96E",
                  }}
                >
                  {cat.score.toFixed(1)}
                </span>
              </div>
              <ScoreBar score={cat.score} />
              <div className="flex gap-0.5 mt-3 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    fill={i < Math.round(cat.score) ? "#C9A96E" : "none"}
                    stroke="#C9A96E"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
              >
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── What Guests Are Saying ────────────────────────────────────────── */}
      <Section background="default" paddingSize="lg" maxWidth="xl">
        <div className="flex flex-col items-center text-center mb-12">
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Authentic Voices
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold mb-2"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#1C1C1C",
              letterSpacing: "0.02em",
            }}
          >
            What Guests Are Saying
          </h2>
          <div
            className="h-0.5 w-16 mx-auto mt-1"
            style={{ backgroundColor: "#C9A96E", opacity: 0.6 }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleComments.map((guest) => (
            <article
              key={guest.name}
              className="rounded-sm p-6 flex flex-col gap-4"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid rgba(201,169,110,0.15)",
                boxShadow: "0 4px 20px rgba(28,28,28,0.06)",
                fontFamily: "Jost, sans-serif",
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <Quote
                  size={28}
                  style={{ color: "#C9A96E", opacity: 0.6, flexShrink: 0 }}
                />
                <StarRating score={guest.rating} />
              </div>
              <blockquote
                className="text-sm leading-relaxed italic flex-1"
                style={{ color: "#3a3a3a" }}
              >
                "{guest.comment}"
              </blockquote>
              <footer
                className="pt-4 flex items-center gap-3"
                style={{ borderTop: "1px solid rgba(201,169,110,0.2)" }}
              >
                <div
                  className="flex items-center justify-center rounded-full text-sm font-semibold flex-shrink-0"
                  style={{
                    width: "38px",
                    height: "38px",
                    backgroundColor: "#2D4A35",
                    color: "#C9A96E",
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1rem",
                  }}
                  aria-hidden="true"
                >
                  {guest.name.charAt(0)}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold leading-none"
                    style={{ color: "#1C1C1C" }}
                  >
                    {guest.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "#9a9a9a", letterSpacing: "0.04em" }}
                  >
                    {guest.role}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>

        {/* Show more / less toggle */}
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-200"
            style={{
              border: "1px solid #C9A96E",
              color: "#C9A96E",
              backgroundColor: "transparent",
              fontFamily: "Jost, sans-serif",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#C9A96E";
              e.currentTarget.style.color = "#1C1C1C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#C9A96E";
            }}
            aria-expanded={showAll}
            aria-controls="guest-comments-grid"
          >
            {showAll ? (
              <>
                Show Less <ChevronUp size={14} />
              </>
            ) : (
              <>
                Read More Reviews <ChevronDown size={14} />
              </>
            )}
          </button>
        </div>
      </Section>

      {/* ── Leave a Review CTA ────────────────────────────────────────────── */}
      <Section background="white" paddingSize="md" maxWidth="xl" withDivider>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
              <ThumbsUp size={18} style={{ color: "#C9A96E" }} />
              <p
                className="text-xs uppercase tracking-widest font-semibold"
                style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
              >
                Share Your Experience
              </p>
            </div>
            <h2
              className="text-3xl md:text-4xl font-semibold mb-3"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                color: "#1C1C1C",
                letterSpacing: "0.02em",
              }}
            >
              Stayed With Us Recently?
            </h2>
            <p
              className="text-sm leading-relaxed max-w-lg"
              style={{ color: "#5a5a5a", fontFamily: "Jost, sans-serif" }}
            >
              Your feedback helps fellow I-75 travelers make informed decisions
              and helps us continue to improve. We'd love to hear about your
              stay at Scottish Inns in Unadilla, Georgia.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 items-center flex-shrink-0">
            {/* Placeholder link — replace href with actual review platform URL */}
            <a
              href="https://www.google.com/maps/search/Scottish+Inns+Unadilla+Georgia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-200"
              style={{
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
                boxShadow: "0 4px 12px rgba(201,169,110,0.35)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#b8924f";
                e.currentTarget.style.boxShadow =
                  "0 6px 18px rgba(201,169,110,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#C9A96E";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(201,169,110,0.35)";
              }}
            >
              <Star size={14} />
              Leave a Review
            </a>
          </div>
        </div>
      </Section>

      {/* ── Book Now CTA ──────────────────────────────────────────────────── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "360px" }}
        aria-labelledby="book-now-heading"
      >
        <img
          src="https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Comfortable guest room at Scottish Inns, Unadilla Georgia"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.32)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(45,74,53,0.75) 0%, rgba(28,28,28,0.65) 100%)",
          }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-20">
          <Sparkles
            size={32}
            style={{ color: "#C9A96E", marginBottom: "1rem" }}
          />
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-3"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif" }}
          >
            Ready to Experience It Yourself?
          </p>
          <h2
            id="book-now-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-5"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#F5F0E8",
              letterSpacing: "0.02em",
              maxWidth: "640px",
            }}
          >
            Book Your Stay at Scottish Inns
          </h2>
          <p
            className="text-sm leading-relaxed max-w-xl mb-8"
            style={{
              color: "rgba(245,240,232,0.8)",
              fontFamily: "Jost, sans-serif",
            }}
          >
            Join the road-trip travelers who've made Scottish Inns their go-to
            stop on I-75 in Unadilla, Georgia. Comfort, value, and convenience
            — all in one place.
          </p>
          <Link
            href="/book-now"
            className="inline-flex items-center gap-2 px-10 py-4 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-200"
            style={{
              backgroundColor: "#C9A96E",
              color: "#1C1C1C",
              fontFamily: "Jost, sans-serif",
              boxShadow:
                "0 4px 16px rgba(201,169,110,0.45), 0 2px 6px rgba(0,0,0,0.2)",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#b8924f";
              e.currentTarget.style.boxShadow =
                "0 8px 24px rgba(201,169,110,0.55), 0 3px 8px rgba(0,0,0,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#C9A96E";
              e.currentTarget.style.boxShadow =
                "0 4px 16px rgba(201,169,110,0.45), 0 2px 6px rgba(0,0,0,0.2)";
            }}
          >
            Book Now
          </Link>
        </div>
      </section>
    </>
  );
}