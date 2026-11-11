"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";

interface FooterLink {
  label: string;
  route: string;
}

interface FooterProps {
  businessName?: string;
  tagline?: string;
  address?: string;
  phone?: string;
  email?: string;
  logoSrc?: string;
  footerLinks?: FooterLink[];
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  copyrightYear?: number;
}

const defaultLinks: FooterLink[] = [
  { label: "Home", route: "/" },
  { label: "Luxury Room", route: "/luxury-room" },
  { label: "Deluxe Room", route: "/deluxe-room" },
  { label: "Basic Single Room", route: "/basic-single-room" },
  { label: "Basic Double Room", route: "/basic-double-room" },
  { label: "Rooms & Rates", route: "/rooms-and-rates" },
  { label: "Amenities", route: "/amenities" },
  { label: "Gallery", route: "/gallery" },
  { label: "Policies", route: "/policies" },
  { label: "Reviews", route: "/reviews" },
  { label: "Contact & Location", route: "/contact-and-location" },
  { label: "Book Now", route: "/book-now" },
  { label: "Unadilla, GA", route: "/unadilla-ga" },
  { label: "Nearby Cities", route: "/nearby-cities" },
  { label: "I-75 Road Trip Guide", route: "/i-75-road-trip-guide" },
];

const Footer: React.FC<FooterProps> = ({
  businessName = "Scottish Inns — Jimss Lodging LLC",
  tagline = "Comfort, value, and Southern hospitality along I-75.",
  address = "1062 Pine St, Unadilla, GA 31091",
  phone = "+1 (478) 783-0000",
  email = "jimsslodging@gmail.com",
  logoSrc = "/hotel/exterior/brand-scottish-inns.png",
  footerLinks = defaultLinks,
  socialLinks = {},
  copyrightYear = new Date().getFullYear(),
}) => {
  const quickLinks = footerLinks.slice(0, 6);
  const exploreLinks = footerLinks.slice(6, 12);
  const localLinks = footerLinks.slice(12);

  return (
    <footer
      style={{
        backgroundColor: "#222222",
        color: "#F8F5F0",
        fontFamily: "Jost, sans-serif",
      }}
    >
      {/* Hero strip with background image */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "3rem 1.5rem",
          textAlign: "center",
        }}
      >
        <img
          src="https://images.pexels.com/photos/13304716/pexels-photo-13304716.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Scottish Inns exterior at night, welcoming travelers in Unadilla, Georgia"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.12,
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={`${businessName} logo`}
              style={{
                height: "72px",
                width: "auto",
                objectFit: "contain",
                margin: "0 auto 0.75rem",
                display: "block",
              }}
            />
          ) : (
            <>
              <p
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  margin: "0 0 0.5rem 0",
                  color: "#F8F5F0",
                }}
              >
                {businessName}
              </p>
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "#C9A96E",
                  letterSpacing: "0.08em",
                  margin: 0,
                }}
              >
                {tagline}
              </p>
            </>
          )}
        </div>
      </div>

      {/* Main content */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "2.5rem 1.5rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2.5rem",
        }}
      >
        {/* Contact Column */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "1.25rem",
              fontWeight: 600,
              color: "#C9A96E",
              letterSpacing: "0.06em",
              margin: "0 0 1.25rem 0",
              paddingBottom: "0.5rem",
              borderBottom: "1px solid rgba(201,169,110,0.3)",
            }}
          >
            Find Us
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <li style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
              <MapPin size={16} style={{ color: "#C9A96E", marginTop: "3px", flexShrink: 0 }} />
              <span style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#e8e0d0" }}>{address}</span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <Phone size={16} style={{ color: "#C9A96E", flexShrink: 0 }} />
              <a
                href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                style={{
                  fontSize: "0.88rem",
                  color: "#e8e0d0",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#e8e0d0")}
              >
                {phone}
              </a>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <Mail size={16} style={{ color: "#C9A96E", flexShrink: 0 }} />
              <a
                href={`mailto:${email}`}
                style={{
                  fontSize: "0.88rem",
                  color: "#e8e0d0",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#e8e0d0")}
              >
                {email}
              </a>
            </li>
          </ul>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
            {socialLinks.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                style={socialIconStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
              >
                <Facebook size={16} />
              </a>
            )}
            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={socialIconStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
              >
                <Instagram size={16} />
              </a>
            )}
            {socialLinks.twitter && (
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                style={socialIconStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
              >
                <Twitter size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 style={columnHeadingStyle}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {quickLinks.map((link) => (
              <li key={link.route}>
                <Link href={link.route} style={navLinkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#e8e0d0")}
                >
                  <span style={{ color: "#C9A96E", marginRight: "0.5rem" }}>›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore Column */}
        <div>
          <h4 style={columnHeadingStyle}>Explore</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {exploreLinks.map((link) => (
              <li key={link.route}>
                <Link href={link.route} style={navLinkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#e8e0d0")}
                >
                  <span style={{ color: "#C9A96E", marginRight: "0.5rem" }}>›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Local Area Column */}
        <div>
          <h4 style={columnHeadingStyle}>Local Area</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {localLinks.map((link) => (
              <li key={link.route}>
                <Link href={link.route} style={navLinkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#e8e0d0")}
                >
                  <span style={{ color: "#C9A96E", marginRight: "0.5rem" }}>›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div style={{ marginTop: "1.75rem" }}>
            <Link
              href="/book-now"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.75rem 1.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
                transition: "background-color 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#e2c99a";
                e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#C9A96E";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.35)";
              }}
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        <div style={{ height: "1px", backgroundColor: "rgba(201,169,110,0.2)" }} />
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "1.25rem 1.5rem",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.78rem",
            color: "rgba(248,245,240,0.5)",
            letterSpacing: "0.04em",
          }}
        >
          © {copyrightYear} {businessName}. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
          {[{ label: "Policies", route: "/policies" }, { label: "Contact", route: "/contact-and-location" }].map((item) => (
            <Link
              key={item.route}
              href={item.route}
              style={{
                fontSize: "0.78rem",
                color: "rgba(248,245,240,0.5)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "color 0.2s ease",
                display: "inline-flex",
                alignItems: "center",
                minHeight: "40px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(248,245,240,0.5)")}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom gold accent */}
      <div style={{ height: "3px", backgroundColor: "#C9A96E", opacity: 0.6 }} />
    </footer>
  );
};

const columnHeadingStyle: React.CSSProperties = {
  fontFamily: "var(--font-gilda-display), serif",
  fontSize: "1.25rem",
  fontWeight: 600,
  color: "#C9A96E",
  letterSpacing: "0.06em",
  margin: "0 0 1.25rem 0",
  paddingBottom: "0.5rem",
  borderBottom: "1px solid rgba(201,169,110,0.3)",
};

const navLinkStyle: React.CSSProperties = {
  fontSize: "0.875rem",
  color: "#e8e0d0",
  textDecoration: "none",
  letterSpacing: "0.02em",
  transition: "color 0.2s ease",
  display: "inline-flex",
  alignItems: "center",
  minHeight: "40px",
};

const socialIconStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "34px",
  height: "34px",
  borderRadius: "0.25rem",
  border: "1px solid rgba(201,169,110,0.4)",
  color: "#C9A96E",
  textDecoration: "none",
  transition: "background-color 0.2s ease, border-color 0.2s ease",
};

const socialIconHover: React.CSSProperties = {
  backgroundColor: "rgba(201,169,110,0.15)",
  borderColor: "#C9A96E",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "34px",
  height: "34px",
  borderRadius: "0.25rem",
  border: "1px solid #C9A96E",
  color: "#C9A96E",
  textDecoration: "none",
};

export default Footer;