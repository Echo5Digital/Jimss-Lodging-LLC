"use client";

import { MapPin, Phone, Mail, ArrowUpRight, Clock3 } from "lucide-react";

const GOLD = "#C9A96E";
const INK = "#222222";

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3374.32870869137!2d-83.7409744!3d32.249237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f3d260809d5865%3A0x7093116a580df6e7!2sScottish%20Inns%20Unadilla%2C%20GA!5e0!3m2!1sen!2sin!4v1789620873146!5m2!1sen!2sin";

// Verified Google short-link to the actual Scottish Inns Unadilla listing,
// provided directly by the client — do not replace with a derived/guessed URL.
const PLACE_URL = "https://maps.app.goo.gl/tLHhrdd3L2PFbFKP7";

export default function VisitUs() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: INK, minHeight: "clamp(560px, 78vh, 720px)" }}
      aria-labelledby="visit-us-heading"
    >
      {/* Map fills the entire canvas, desaturated behind a dark scrim */}
      <div className="absolute inset-0" aria-hidden="true">
        <iframe
          title="Scottish Inns Unadilla GA location map"
          src={MAP_EMBED_SRC}
          width="100%"
          height="100%"
          style={{
            border: 0,
            display: "block",
            filter: "grayscale(0.65) brightness(0.55) contrast(1.05)",
            pointerEvents: "none",
          }}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(34,34,34,0.92) 0%, rgba(34,34,34,0.78) 32%, rgba(34,34,34,0.25) 58%, rgba(34,34,34,0.55) 100%)",
          }}
        />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto px-6 py-16 md:py-24 h-full flex items-center pointer-events-none">
        <div
          className="w-full max-w-md pointer-events-auto"
          style={{
            background: "rgba(20,24,20,0.72)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(201,169,110,0.3)",
            borderRadius: "0.25rem",
            padding: "2.5rem",
            boxShadow: "0 30px 70px rgba(0,0,0,0.5)",
          }}
        >
          <p
            className="text-xs uppercase font-semibold mb-3"
            style={{ color: GOLD, fontFamily: "Jost, sans-serif", letterSpacing: "0.28em" }}
          >
            On the I-75 Corridor
          </p>
          <h2
            id="visit-us-heading"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontStyle: "italic",
              color: "#F8F5F0",
              fontSize: "clamp(1.9rem, 3.6vw, 2.5rem)",
              fontWeight: 500,
              lineHeight: 1.15,
              margin: "0 0 1.75rem",
            }}
          >
            Find your way to Scottish Inns
          </h2>

          <ul className="flex flex-col" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li
              className="flex items-start gap-3 py-3"
              style={{ borderTop: "1px solid rgba(201,169,110,0.18)" }}
            >
              <MapPin size={15} color={GOLD} style={{ marginTop: "3px", flexShrink: 0 }} />
              <span
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(248,245,240,0.88)",
                  fontSize: "0.88rem",
                  lineHeight: 1.55,
                }}
              >
                1062 Pine St, Unadilla, GA 31091
              </span>
            </li>
            <li
              className="flex items-start gap-3 py-3"
              style={{ borderTop: "1px solid rgba(201,169,110,0.18)" }}
            >
              <Phone size={15} color={GOLD} style={{ marginTop: "3px", flexShrink: 0 }} />
              <a
                href="tel:+14787830000"
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(248,245,240,0.88)",
                  fontSize: "0.88rem",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                }}
              >
                +1 (478) 783-0000
              </a>
            </li>
            <li
              className="flex items-start gap-3 py-3"
              style={{ borderTop: "1px solid rgba(201,169,110,0.18)" }}
            >
              <Mail size={15} color={GOLD} style={{ marginTop: "3px", flexShrink: 0 }} />
              <a
                href="mailto:jimsslodging@gmail.com"
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(248,245,240,0.88)",
                  fontSize: "0.88rem",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                }}
              >
                jimsslodging@gmail.com
              </a>
            </li>
            <li
              className="flex items-start gap-3 py-3"
              style={{
                borderTop: "1px solid rgba(201,169,110,0.18)",
                borderBottom: "1px solid rgba(201,169,110,0.18)",
              }}
            >
              <Clock3 size={15} color={GOLD} style={{ marginTop: "3px", flexShrink: 0 }} />
              <span
                style={{
                  fontFamily: "Jost, sans-serif",
                  color: "rgba(248,245,240,0.88)",
                  fontSize: "0.88rem",
                  lineHeight: 1.55,
                }}
              >
                Check-in 3:00 PM · Check-out 11:00 AM · 24-hour front desk
              </span>
            </li>
          </ul>

          <div className="flex items-center justify-between mt-7 pt-1">
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                color: "rgba(248,245,240,0.5)",
                fontSize: "0.72rem",
                letterSpacing: "0.05em",
              }}
            >
              Right off I-75 · Unadilla, GA
            </span>
            <a
              href={PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
              style={{
                fontFamily: "Jost, sans-serif",
                color: GOLD,
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                textDecoration: "none",
                minHeight: "44px",
              }}
              aria-label="Open Scottish Inns Unadilla GA on Google Maps (opens in new tab)"
            >
              Get Directions
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
