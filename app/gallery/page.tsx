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
    "Browse photos of Scottish Inns in Unadilla, Georgia. See our King Rooms, Double Rooms, property exterior, and amenities before booking your I-75 overnight stay.",
  alternates: {
    canonical: "/gallery",
  },
};

const exteriorImages = [
  {
    src: "https://images.pexels.com/photos/16330999/pexels-photo-16330999.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Scottish Inns building facade in Unadilla, Georgia",
  },
  {
    src: "https://images.pexels.com/photos/9408443/pexels-photo-9408443.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Scottish Inns signage visible from I-75 corridor in Unadilla, GA",
  },
  {
    src: "https://images.pexels.com/photos/12239001/pexels-photo-12239001.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Parking area at Scottish Inns in Unadilla, Georgia",
  },
  {
    src: "https://images.pexels.com/photos/9408443/pexels-photo-9408443.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Front entrance and canopy at Scottish Inns, Unadilla GA",
  },
];

const kingRoomImages = [
  {
    src: "https://images.pexels.com/photos/33636637/pexels-photo-33636637.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "King Room at Scottish Inns — bed with clean white bedding",
  },
  {
    src: "https://images.pexels.com/photos/39333417/pexels-photo-39333417.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Wide-angle view of the King Room interior at Scottish Inns",
  },
  {
    src: "https://images.pexels.com/photos/6580228/pexels-photo-6580228.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Work desk and television area in the King Room",
  },
  {
    src: "https://images.pexels.com/photos/3769715/pexels-photo-3769715.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Clean private bathroom in the Scottish Inns King Room",
  },
];

const doubleRoomImages = [
  {
    src: "https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Two double beds in the Scottish Inns Double Room",
  },
  {
    src: "https://images.pexels.com/photos/9582660/pexels-photo-9582660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Wide view of the Double Room layout at Scottish Inns",
  },
  {
    src: "https://images.pexels.com/photos/7546560/pexels-photo-7546560.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Seating area and television in the Double Room",
  },
  {
    src: "https://images.pexels.com/photos/37357026/pexels-photo-37357026.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Bathroom with vanity in the Scottish Inns Double Room",
  },
];

const amenityImages = [
  {
    src: "https://images.pexels.com/photos/35000099/pexels-photo-35000099.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Vending and refreshment area at Scottish Inns",
  },
  {
    src: "https://images.pexels.com/photos/11757070/pexels-photo-11757070.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Ice machine available for guests at Scottish Inns",
  },
  {
    src: "https://images.pexels.com/photos/277787/pexels-photo-277787.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Exterior walkway corridor connecting guest rooms at Scottish Inns",
  },
  {
    src: "https://images.pexels.com/photos/16585089/pexels-photo-16585089.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Well-lit free parking available for all guests at Scottish Inns",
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
      "Browse photos of Scottish Inns in Unadilla, Georgia. See our King Rooms, Double Rooms, property exterior, and amenities before booking your I-75 overnight stay.",
    url: "https://scottishinnsunadilla.com/gallery",
    provider: {
      "@type": "LodgingBusiness",
      name: "Scottish Inns — Jimss Lodging LLC",
      legalName: "Jimss Lodging LLC",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Unadilla",
        addressRegion: "GA",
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
              welcoming exterior along the I-75 corridor to our comfortable King
              and Double Rooms, see exactly what awaits you in Unadilla, Georgia.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {exteriorImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>
        </Section>

        {/* ── King Room Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="default"
          withDivider
          id="king-room"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Room Type</span>
            <h2 style={sectionHeadingStyle}>King Room</h2>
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
              Our King Room features a plush king-size bed, a work desk, cable
              television, and a private en-suite bathroom — ideal for solo
              travelers and couples.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kingRoomImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/king-room"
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
              View King Room Details
            </Link>
          </div>
        </Section>

        {/* ── Double Room Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="white"
          withDivider
          id="double-room"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Room Type</span>
            <h2 style={sectionHeadingStyle}>Double Room</h2>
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
              Spacious and practical, our Double Room offers two full-size beds —
              perfect for families, road-trip companions, or anyone who values
              extra space at a great value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {doubleRoomImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/double-room"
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
              View Double Room Details
            </Link>
          </div>
        </Section>

        {/* ── Common Areas & Amenities Gallery ── */}
        <Section
          paddingSize="md"
          maxWidth="2xl"
          background="default"
          withDivider
          id="amenities"
        >
          <div className="mb-8">
            <span style={galleryLabelStyle}>Guest Convenience</span>
            <h2 style={sectionHeadingStyle}>Common Areas &amp; Amenities</h2>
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
              From ice machines and vending to free parking and well-lit
              corridors, every shared space at Scottish Inns is kept clean and
              convenient for your comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {amenityImages.map((img, i) => (
              <GalleryImage key={i} src={img.src} alt={img.alt} />
            ))}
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