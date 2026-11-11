import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";
import VideoShowcase from "@/components/VideoShowcase";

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
    src: "/hotel/exterior/exterior1.png",
    alt: "Scottish Inns sign and property view from the road in Unadilla, Georgia",
  },
  {
    src: "/hotel/exterior/exterior-entrance.jpg",
    alt: "Covered entrance and front office of Scottish Inns in Unadilla, Georgia",
  },
  {
    src: "/hotel/exterior/exterior-office-front.jpg",
    alt: "Front office and guest room doors along the Scottish Inns building",
  },
  {
    src: "/hotel/exterior/exterior-wide.jpg",
    alt: "Wide view of the Scottish Inns property and parking lot in Unadilla, Georgia",
  },
  {
    src: "/hotel/exterior/exterior-room-wing.jpg",
    alt: "Guest room wing with red doors and ample parking at Scottish Inns",
  },
  {
    src: "/hotel/exterior/exterior-parking.jpg",
    alt: "Free on-site parking alongside the guest rooms at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/exterior/exterior-office-door.jpg",
    alt: "Front office entrance and balcony at Scottish Inns in Unadilla, Georgia",
  },
];

const luxuryRoomImages = [
  {
    src: "/hotel/luxury-room/luxury-room-1.jpg",
    alt: "Luxury Room, 1 King Bed at Scottish Inns with sage green bedding and modern décor",
  },
  {
    src: "/hotel/luxury-room/luxury-room-2.jpg",
    alt: "Luxury Room seating area with king bed at Scottish Inns",
  },
  {
    src: "/hotel/luxury-room/luxury-room-3.jpg",
    alt: "Wide view of the Luxury Room layout at Scottish Inns",
  },
  {
    src: "/hotel/luxury-room/luxury-room-4.jpg",
    alt: "King bed with green quilted bedding beside a wood dresser and mini split AC in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-5.jpg",
    alt: "King bed with green quilted bedding, blue sofa, floor lamp and coffee maker in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-6.jpg",
    alt: "Open closet, wall-mounted TV, wood dresser and microwave beside the king bed in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-7.jpg",
    alt: "King bed on gold accent wall with nightstand, blue armchair and mini split AC in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-8.jpg",
    alt: "Entry door, curtained window and king bed with round side table in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-9.jpg",
    alt: "Flat-screen TV above a long wood dresser facing the king bed in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom-1.jpg",
    alt: "Renovated bathroom with glass-door shower in the Luxury Room at Scottish Inns",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom-2.jpg",
    alt: "Bathroom vanity and toilet in the Luxury Room at Scottish Inns",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom-3.jpg",
    alt: "Gray tile bathroom with lit mirror, white vanity and glass-door tub shower in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom-4.jpg",
    alt: "Backlit LED mirror over gray vanity with toilet and sliding glass shower door in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom-5.jpg",
    alt: "Gray tile bathroom with toilet, vanity, lit mirror and stacked white towels in the Luxury Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/luxury-room/luxury-room-bathroom-6.jpg",
    alt: "Vanity with LED mirror beside a glass-enclosed tub shower in the Luxury Room at Scottish Inns Unadilla",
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
    src: "/hotel/deluxe-room/deluxe-room-4.jpg",
    alt: "Seating area beside the two double beds in the Deluxe Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-5.jpg",
    alt: "Two beds with green quilted bedding, wood dresser and coffee maker in the Deluxe Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-6.jpg",
    alt: "Two beds with wood shelf headboards flanking a nightstand with alarm clock in the Deluxe Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-7.jpg",
    alt: "Open bathroom doorway, closet, wall TV, dresser and microwave beside two beds in the Deluxe Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-8.jpg",
    alt: "View across two beds toward the entry door, curtained window and closet in the Deluxe Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-bathroom-1.jpg",
    alt: "Renovated bathroom with gray vanity in the Deluxe Room at Scottish Inns",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-bathroom-2.jpg",
    alt: "Shower and bathtub combination in the Deluxe Room bathroom at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-bathroom-3.jpg",
    alt: "Gray tile tub shower with blue curtain beside a white vanity and lit mirror in the Deluxe Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/deluxe-room/deluxe-room-bathroom-4.jpg",
    alt: "Bathroom with toilet, gray vanity, lit mirror and curtained tub shower in the Deluxe Room at Scottish Inns Unadilla",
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
    src: "/hotel/basic-single-room/basic-single-room-4.jpg",
    alt: "TV and dresser in the Basic Single Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-3.jpg",
    alt: "Wide view of the Basic Single Room layout at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-5.jpg",
    alt: "Round table with two chairs, floor lamp and nightstand beside the bed in the Basic Single Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-6.jpg",
    alt: "Seating corner with wood table, cushioned chairs and green curtained window in the Basic Single Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-7.jpg",
    alt: "Bed with floral spread, wall TV, hanging rack and window seating area in the Basic Single Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-bathroom-1.jpg",
    alt: "Bathroom with shower/bathtub combination in the Basic Single Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-bathroom-2.jpg",
    alt: "Sink and toilet in the Basic Single Room bathroom at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-single-room/basic-single-room-bathroom-3.jpg",
    alt: "Bathroom vanity in the Basic Single Room at Scottish Inns Unadilla",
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
    src: "/hotel/basic-double-room/basic-double-room-4.jpg",
    alt: "TV and dresser in the Basic Double Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-3.jpg",
    alt: "Two beds with floral spreads, framed art and a window-side table in the Basic Double Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-5.jpg",
    alt: "Two beds with floral spreads flanking a nightstand under twin lamps in the Basic Double Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-6.jpg",
    alt: "Table with two chairs, floor lamp and green curtain beside the entry door in the Basic Double Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-bathroom-1.jpg",
    alt: "Bathroom with shower/bathtub combination in the Basic Double Room at Scottish Inns",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-bathroom-2.jpg",
    alt: "Bathroom vanity and sink in the Basic Double Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-bathroom-3.jpg",
    alt: "Peach tile bathroom with wall sink, mirror and curtained tub shower in the Basic Double Room at Scottish Inns Unadilla",
  },
  {
    src: "/hotel/basic-double-room/basic-double-room-bathroom-4.jpg",
    alt: "Peach tile bathroom with exposed-plumbing sink and tub shower in the Basic Double Room at Scottish Inns Unadilla",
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
  fontFamily: "var(--font-gilda-display), serif",
  fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
  fontWeight: 600,
  color: "#222222",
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

      <div style={{ backgroundColor: "#F8F5F0" }}>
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
                fontFamily: "var(--font-gilda-display), serif",
                fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                fontWeight: 600,
                color: "#222222",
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
                color: "#222222",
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

        {/* ── Video Tour ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="default"
          withDivider
          id="video-tour"
        >
          <div className="mb-10 text-center">
            <span style={galleryLabelStyle}>Walk-Through</span>
            <h2 style={sectionHeadingStyle}>Video Tour</h2>
            <div style={{ ...dividerStyle, margin: "0.75rem auto 0" }} />
            <p
              style={{
                fontFamily: "Jost, sans-serif",
                color: "#5a5a5a",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginTop: "0.875rem",
                maxWidth: "560px",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              See the property and grounds before you arrive — tap a clip to
              play, and turn the sound on for the full tour.
            </p>
          </div>

          <VideoShowcase
            items={[
              {
                src: "/videos/tour-1.mp4",
                label: "Property Tour",
                caption: "A look around Scottish Inns in Unadilla, Georgia",
              },
              {
                src: "/videos/tour-2.mp4",
                label: "Arrival & Entrance",
                caption: "Pulling in to the front entrance just off I-75",
              },
            ]}
          />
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            <GalleryGrid images={exteriorImages} groupId="exterior" />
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            <GalleryGrid images={luxuryRoomImages} groupId="luxury-room" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/luxury-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            <GalleryGrid images={deluxeRoomImages} groupId="deluxe-room" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/deluxe-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            <GalleryGrid images={basicSingleRoomImages} groupId="basic-single-room" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/basic-single-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            <GalleryGrid images={basicDoubleRoomImages} groupId="basic-double-room" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/basic-double-room"
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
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
            backgroundColor: "#222222",
            position: "relative",
            overflow: "hidden",
          }}
        >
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
                fontFamily: "var(--font-gilda-display), serif",
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 600,
                color: "#F8F5F0",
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
                color: "#F8F5F0",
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
                  color: "#222222",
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

        </section>
      </div>

      <VisitUs />
      <Footer />
    </>
  );
}