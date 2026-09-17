"use client";

import Link from "next/link";
import { Star, Quote, ThumbsUp, MapPin, Sparkles } from "lucide-react";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Button from "@/components/Button";

// ─── Data ────────────────────────────────────────────────────────────────────

const featuredReviews = [
  {
    title:
      "We were broken down on the highway about two miles south of the hotel... Alan was such a gentleman, very patient (especially with my 3 rugrats!), very hospitable, and helpful! I am so pleased with the room — the renovations have been turning out beautifully. The beds are so comfortable, the room very clean and tidy, AMAZING AC!!! 10 out of 10 ABSOLUTELY staying here again!",
    author: "Veronica Michael",
    authorRole: "Guest Review",
    rating: 5,
  },
  {
    title:
      "I found this place through Expedia and I'm so glad I did. The room is so clean. The gentleman who runs the place is friendly, professional and accommodating. The room I reserved wasn't available, however I was given a free upgrade and I am very grateful. Definitely worth the stay!",
    author: "Liezl Camacho",
    authorRole: "Guest Review",
    rating: 5,
  },
  {
    title:
      "Booked a room for the Angel City Bike Rally. Great experience — the manager Allen is on top of everything. We were in one of the newly remodeled rooms, everything was clean, and the bed was comfortable for an affordable price.",
    author: "Billy Poindexter",
    authorRole: "Guest Review",
    rating: 5,
  },
];

const guestComments = [
  {
    name: "Doug Martin",
    role: "Guest Review",
    comment:
      "I got in late and rang the doorbell and the Manager instantly opened the door. The room was completely remodeled and very clean. I'm glad and enjoyed the stay. I will definitely stay again.",
    rating: 5,
  },
  {
    name: "Jeffery Street",
    role: "Guest Review",
    comment:
      "It was very nice, I actually enjoyed the hospitality especially for a last minute stay — they really helped me.",
    rating: 5,
  },
  {
    name: "Beverly",
    role: "Guest Review",
    comment:
      "The man that runs the motel was awesome and very cool with awesome tattoos! The room was very nice and comfy and clean.",
    rating: 5,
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

// ─── Main Client Component ────────────────────────────────────────────────────

export default function ReviewsClient() {
  const overallRating = 5.0;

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
              "linear-gradient(to bottom, rgba(34,34,34,0.55) 0%, rgba(34,34,34,0.7) 100%)",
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
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              letterSpacing: "0.02em",
              maxWidth: "780px",
            }}
          >
            What Our Guests Are Saying
          </h1>
          <p
            className="text-base md:text-lg leading-relaxed max-w-2xl"
            style={{ color: "rgba(248,245,240,0.85)", fontFamily: "Jost, sans-serif" }}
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
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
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
              backgroundColor: "#222222",
              minWidth: "200px",
              boxShadow: "0 8px 32px rgba(34,34,34,0.25)",
            }}
          >
            <span
              className="text-7xl font-semibold leading-none"
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                color: "#C9A96E",
              }}
            >
              {overallRating}
            </span>
            <span
              className="text-xs uppercase tracking-widest mt-2 mb-4"
              style={{ color: "rgba(248,245,240,0.7)", fontFamily: "Jost, sans-serif" }}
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
              style={{ color: "rgba(248,245,240,0.6)", fontFamily: "Jost, sans-serif" }}
            >
              Based on guest feedback
            </span>
          </div>

          {/* What guests consistently mention */}
          <div className="flex flex-col gap-4 w-full max-w-md">
            {[
              "Clean, freshly remodeled rooms",
              "Friendly, hands-on management",
              "Great value for the price",
              "Helpful, accommodating staff",
            ].map((point) => (
              <div key={point} className="flex items-center gap-3">
                <Star size={16} fill="#C9A96E" stroke="#C9A96E" strokeWidth={1.5} />
                <span
                  className="text-sm"
                  style={{ color: "#222222", fontFamily: "Jost, sans-serif" }}
                >
                  {point}
                </span>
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
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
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
              fontFamily: "var(--font-gilda-display), serif",
              color: "#222222",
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
          {guestComments.map((guest) => (
            <article
              key={guest.name}
              className="rounded-sm p-6 flex flex-col gap-4"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid rgba(201,169,110,0.15)",
                boxShadow: "0 4px 20px rgba(34,34,34,0.06)",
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
                    backgroundColor: "#222222",
                    color: "#C9A96E",
                    fontFamily: "var(--font-gilda-display), serif",
                    fontSize: "1rem",
                  }}
                  aria-hidden="true"
                >
                  {guest.name.charAt(0)}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold leading-none"
                    style={{ color: "#222222" }}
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
                fontFamily: "var(--font-gilda-display), serif",
                color: "#222222",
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
                color: "#222222",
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
              "linear-gradient(135deg, rgba(34,34,34,0.75) 0%, rgba(34,34,34,0.65) 100%)",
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
              fontFamily: "var(--font-gilda-display), serif",
              color: "#F8F5F0",
              letterSpacing: "0.02em",
              maxWidth: "640px",
            }}
          >
            Book Your Stay at Scottish Inns
          </h2>
          <p
            className="text-sm leading-relaxed max-w-xl mb-8"
            style={{
              color: "rgba(248,245,240,0.8)",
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
              color: "#222222",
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