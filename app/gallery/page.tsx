import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import Link from "next/link";
import GalleryImage from "@/components/GalleryImage";

export const metadata: Metadata = {
  title: "Photo Gallery | Scottish Inns Hotel Unadilla GA",
  description:
    "Browse photos of Scottish Inns in Unadilla, Georgia. See our Luxury, Deluxe, and Basic rooms, property exterior, and bathrooms before booking your I-75 overnight stay.",
  alternates: {
    canonical: "/gallery",
  },
};

const exteriorImages = [
  {
    src: "/hotel/exterior/exterior-front.webp",
    alt: "Scottish Inns building facade and signage in Unadilla, Georgia",
  },
  {
    src: "/hotel/exterior/exterior1.png",
    alt: "Scottish Inns sign and property view from the road in Unadilla, Georgia",
  },
];

const luxuryRoomImages = [
  {
    src: "/hotel/luxury-room/luxury-room-1.jpg",
    alt: "Luxury Room, 1 King Bed at Scottish Inns with sage green bedding and modern décor",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom.jpg",
    alt: "Renovated bathroom with glass-door shower in the Luxury Room at Scottish Inns",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom-2.jpg",
    alt: "Bathroom vanity and toilet in the Luxury Room at Scottish Inns",
  },
];

const deluxeRoomImages = [
  {
    src: "/hotel/deluxe-room/deluxe-room-1.jpg",
    alt: "Deluxe Room at Scottish Inns with two double beds and modern décor",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-2.jpg",
    alt: "Deluxe Room with wood dresser and wall-mounted TV at Scottish Inns",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-3.jpg",
    alt: "Wide view of the Deluxe Room layout at Scottish Inns",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-bathroom.jpg",
    alt: "Renovated bathroom with gray vanity in the Deluxe Room at Scottish Inns",
  },
];

const basicSingleRoomImages = [
  {
    src: "/hotel/basic-single-room/basic-single-room-1.jpg",
    alt: "Basic Single Room at Scottish Inns with 1 king bed",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-2.jpg",
    alt: "Seating area in the Basic Single Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-dresser.jpg",
    alt: "TV and dresser in the Basic Single Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-tub.jpg",
    alt: "Bathroom with shower/bathtub combination in the Basic Single Room at Scottish Inns",
  },
];

const basicDoubleRoomImages = [
  {
    src: "/hotel/basic-double-room/basic-double-room-1.jpg",
    alt: "Basic Double Room at Scottish Inns with two double beds",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-2.jpg",
    alt: "Two double beds with floral bedspreads in the Basic Double Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-dresser.jpg",
    alt: "TV and dresser in the Basic Double Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-bathroom.jpg",
    alt: "Bathroom with shower/bathtub combination in the Basic Double Room at Scottish Inns",
  },
];

const galleryLabelStyle: React.CSSProperties = {
  fontFamily: "Jost, sans-serif",
  fontSize: "0.65rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "#C9A96E",
  fontWeight: 600,
};

const sectionHeadingStyle: React.CSSProperties = {
  fontFamily: "Cormorant Garamond, serif",
  fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
  fontWeight: 600,
  color: "#2D4A35",
  letterSpacing: "0.03em",
  margin: 0,
};

const dividerStyle: React.CSSProperties = {
  width: "3.5rem",
  height: "2px",
  background: "linear-gradient(90deg, #C9A96E, #e2c99a)",
  margin: "1rem 0 0 0",
};

export default function GalleryPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Photo Gallery | Scottish Inns Hotel Unadilla GA",
    description:
      "Browse photos of Scottish Inns in Unadilla, Georgia. See our Luxury, Deluxe, and Basic rooms, property exterior, and bathrooms before booking your I-75 overnight stay.",
    url: "https://jimsslodging.com/gallery",
    provider: {
      "@type": "LodgingBusiness",
      name: "Scottish Inns — Jimss Lodging LLC",
      legalName: "Jimss Lodging LLC",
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
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Header />

      <div style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-6xl mx-auto px-4 pt-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Gallery", href: "/gallery" },
            ]}
          />
        </div>

        {/* ── Page Header ── */}
        <Section paddingSize="md" maxWidth="xl" centered background="default">
          <div className="flex flex-col items-center text-center">
            <span style={galleryLabelStyle}>Scottish Inns · Unadilla, Georgia</span>
            <h1
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                fontWeight: 600,
                color: "#2D4A35",
                letterSpacing: "0.04em",
                margin: "0.75rem 0 0",
                lineHeight: 1.15,
              }}
            >
              Photo Gallery
            </h1>
            <div
              style={{
                width: "4rem",
                height: "2px",
                background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
                margin: "1.25rem auto",
              }}
            />
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#1C1C1C",
                fontSize: "1.05rem",
                lineHeight: 1.75,
                maxWidth: "640px",
                opacity: 0.75,
              }}
            >
              Take a visual tour of Scottish Inns before you arrive. From our
              welcoming exterior along the I-75 corridor to our four room
              types, see exactly what awaits you in Unadilla, Georgia.
            </p>
          </div>
        </Section>

        {/* ── Property Exterior Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="white"
          withDivider
          id="exterior"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Curb Appeal</span>
            <h2 style={sectionHeadingStyle}>Property Exterior</h2>
            <div style={dividerStyle} />
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#5a5a5a",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginTop: "0.875rem",
                maxWidth: "560px",
              }}
            >
              Easily spotted from I-75, our well-maintained property offers
              ample parking and a welcoming entrance for road-weary travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {exteriorImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>
        </Section>

        {/* ── Luxury Room Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="default"
          withDivider
          id="luxury-room"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Room Type</span>
            <h2 style={sectionHeadingStyle}>Luxury Room, 1 King Bed</h2>
            <div style={dividerStyle} />
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#5a5a5a",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginTop: "0.875rem",
                maxWidth: "560px",
              }}
            >
              A renovated room with a plush king-size bed, cable television,
              and a private bathroom — ideal for solo travelers and couples.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {luxuryRoomImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/luxury-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.7rem 1.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 4px 12px rgba(201,169,110,0.35)",
              }}
            >
              View Luxury Room Details
            </Link>
          </div>
        </Section>

        {/* ── Deluxe Room Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="white"
          withDivider
          id="deluxe-room"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Room Type</span>
            <h2 style={sectionHeadingStyle}>Deluxe Room</h2>
            <div style={dividerStyle} />
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#5a5a5a",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginTop: "0.875rem",
                maxWidth: "560px",
              }}
            >
              Renovated and spacious, our Deluxe Room offers two double beds —
              perfect for families, road-trip companions, or anyone who values
              extra space at a great value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {deluxeRoomImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/deluxe-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.7rem 1.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 4px 12px rgba(201,169,110,0.35)",
              }}
            >
              View Deluxe Room Details
            </Link>
          </div>
        </Section>

        {/* ── Basic Single Room Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="default"
          withDivider
          id="basic-single-room"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Room Type</span>
            <h2 style={sectionHeadingStyle}>Basic Single Room</h2>
            <div style={dividerStyle} />
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#5a5a5a",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginTop: "0.875rem",
                maxWidth: "560px",
              }}
            >
              Our most budget-friendly room, with one king bed and a private
              bathroom — a simple, practical choice for solo travelers and
              couples.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {basicSingleRoomImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/basic-single-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.7rem 1.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 4px 12px rgba(201,169,110,0.35)",
              }}
            >
              View Basic Single Room Details
            </Link>
          </div>
        </Section>

        {/* ── Basic Double Room Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="white"
          withDivider
          id="basic-double-room"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Room Type</span>
            <h2 style={sectionHeadingStyle}>Basic Double Room</h2>
            <div style={dividerStyle} />
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#5a5a5a",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginTop: "0.875rem",
                maxWidth: "560px",
              }}
            >
              Two double beds at our most budget-friendly rate — a practical
              option for travel companions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {basicDoubleRoomImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/basic-double-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#1C1C1C",
                fontFamily: "Jost, sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                padding: "0.7rem 1.5rem",
                borderRadius: "0.25rem",
                boxShadow: "0 4px 12px rgba(201,169,110,0.35)",
              }}
            >
              View Basic Double Room Details
            </Link>
          </div>
        </Section>

        {/* ── Booking CTA Strip ── */}
        <section
          style={{
            backgroundColor: "#2D4A35",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* decorative gold line top */}
          <div
            style={{
              height: "3px",
              background:
                "linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)",
              opacity: 0.7,
            }}
          />

          <div
            style={{
              maxWidth: "1152px",
              margin: "0 auto",
              padding: "3.5rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "1.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "Jost, sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#C9A96E",
                fontWeight: 600,
              }}
            >
              Liked what you saw?
            </span>
            <h2
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 600,
                color: "#F5F0E8",
                letterSpacing: "0.03em",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              Ready to Reserve Your Room?
            </h2>
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#F5F0E8",
                opacity: 0.7,
                fontSize: "0.95rem",
                lineHeight: 1.7,
                maxWidth: "480px",
                margin: 0,
              }}
            >
              Comfortable, affordable, and conveniently located off I-75 in
              Unadilla, Georgia. Book your stay at Scottish Inns tonight.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/book-now"
                style={{
                  display: "inline-block",
                  backgroundColor: "#C9A96E",
                  color: "#1C1C1C",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.875rem 2.25rem",
                  borderRadius: "0.25rem",
                  boxShadow:
                    "0 4px 16px rgba(201,169,110,0.4), 0 1px 4px rgba(0,0,0,0.15)",
                }}
              >
                Book Now
              </Link>
              <Link
                href="/rooms-and-rates"
                style={{
                  display: "inline-block",
                  backgroundColor: "transparent",
                  color: "#C9A96E",
                  fontFamily: "Jost, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "0.875rem 2.25rem",
                  borderRadius: "0.25rem",
                  border: "1px solid rgba(201,169,110,0.6)",
                }}
              >
                View Rooms &amp; Rates
              </Link>
            </div>
          </div>

          {/* decorative gold line bottom */}
          <div
            style={{
              height: "3px",
              background:
                "linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)",
              opacity: 0.7,
            }}
          />
        </section>
      </div>

      <Footer />
    </>
  );
}