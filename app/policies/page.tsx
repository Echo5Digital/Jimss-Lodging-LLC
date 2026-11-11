import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitUs from "@/components/VisitUs";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import PoliciesClient from "./PoliciesClient";

export const metadata: Metadata = {
  title: "Guest Policies | Scottish Inns Unadilla GA",
  description:
    "Review check-in times, cancellation terms, pet rules, payment methods, and all guest policies at Scottish Inns in Unadilla, Georgia before you book.",
  alternates: {
    canonical: "/policies",
  },
};

const faqData = [
  {
    question: "What are the check-in and check-out times at Scottish Inns Unadilla?",
    answer:
      "Specific check-in and check-out times are posted in the policy details on this page. Guests are encouraged to review these times when planning their I-75 travel itinerary.",
  },
  {
    question: "Is Scottish Inns Unadilla a pet-friendly hotel?",
    answer:
      "The pet policy for Scottish Inns Unadilla is outlined in the hotel's guest policies section. Please review it before booking if you are traveling with a pet.",
  },
  {
    question: "What payment methods are accepted at Scottish Inns Unadilla, GA?",
    answer:
      "Accepted payment methods are listed in the Payment Policy section of this page. Guests are advised to confirm payment options when making or modifying a reservation.",
  },
  {
    question: "Can I cancel or modify my reservation?",
    answer:
      "Cancellation and modification terms are described in the Cancellation & Reservation Policy section. Guests should review these terms prior to booking to understand any applicable conditions.",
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

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Scottish Inns — Jimss Lodging LLC",
  legalName: "Jimss Lodging LLC",
  url: "https://jimsslodging.com/policies",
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

export default function PoliciesPage() {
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

      <div className="bg-[#F8F5F0]">
        <div className="max-w-6xl mx-auto px-4 pt-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Policies", href: "/policies" },
            ]}
          />
        </div>
      </div>

      {/* Hero Banner */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#222222" }}
        aria-labelledby="policies-hero-heading"
      >
        <img
          src="https://images.pexels.com/photos/6876607/pexels-photo-6876607.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Welcoming front desk at Scottish Inns in Unadilla, Georgia"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 md:py-28 text-center">
          <p
            className="uppercase tracking-widest text-xs mb-4"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif", letterSpacing: "0.25em" }}
          >
            Scottish Inns — Jimss Lodging LLC
          </p>
          <h1
            id="policies-hero-heading"
            className="mb-6"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              fontWeight: 600,
              color: "#F8F5F0",
              lineHeight: 1.15,
              letterSpacing: "0.03em",
            }}
          >
            Hotel Policies
          </h1>
          <p
            className="max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.82)",
              fontSize: "1.05rem",
            }}
          >
            We believe a comfortable stay begins with clear expectations. Please
            take a moment to review our guest policies before booking so your
            visit to Scottish Inns in Unadilla, Georgia is smooth from the
            moment you arrive.
          </p>
        </div>
      </section>

      {/* Quick Answer Block */}
      <Section background="white" paddingSize="sm" maxWidth="xl">
        <div
          className="rounded-sm border-l-4 px-6 py-5"
          style={{
            borderColor: "#C9A96E",
            backgroundColor: "#FBF8F2",
            fontFamily: "Jost, sans-serif",
          }}
          role="note"
          aria-label="Quick Answer"
        >
          <p
            className="uppercase tracking-widest text-xs mb-2"
            style={{ color: "#C9A96E", letterSpacing: "0.2em" }}
          >
            Quick Answer
          </p>
          <p
            className="leading-relaxed"
            style={{ color: "#222222", fontSize: "0.95rem", lineHeight: 1.8 }}
          >
            Scottish Inns — Jimss Lodging LLC in Unadilla, Georgia publishes
            clear guest policies covering check-in and check-out times,
            cancellations, payment methods, and property rules. Reviewing these
            policies before booking helps road-trip travelers and overnight guests
            on the I-75 corridor plan their stay with confidence.
          </p>
        </div>
      </Section>

      {/* Local Relevance */}
      <Section background="default" paddingSize="sm" maxWidth="xl" withDivider>
        <div
          className="flex flex-col md:flex-row items-start md:items-center gap-4 rounded-sm px-6 py-5"
          style={{ backgroundColor: "rgba(34,34,34,0.07)", fontFamily: "Jost, sans-serif" }}
        >
          <div
            className="shrink-0 w-10 h-10 flex items-center justify-center rounded-sm"
            style={{ backgroundColor: "#222222" }}
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
          </div>
          <div>
            <p
              className="font-semibold mb-1"
              style={{ color: "#222222", fontSize: "0.85rem", letterSpacing: "0.05em" }}
            >
              Serving the I-75 Corridor — Unadilla, Georgia
            </p>
            <p style={{ color: "#222222", fontSize: "0.88rem", lineHeight: 1.75, opacity: 0.8 }}>
              Travelers driving the I-75 corridor through Unadilla, Georgia often
              need quick, transparent answers about hotel policies before making a
              last-minute overnight stop. Scottish Inns serves this need by providing
              straightforward terms suited to both spontaneous road-trip guests and
              planned leisure or business stays along the I-75 service area.
            </p>
          </div>
        </div>
      </Section>

      {/* Policy Sections */}
      <Section background="default" paddingSize="md" maxWidth="xl">
        <div className="grid gap-8 md:gap-10">

          {/* Check-In & Check-Out */}
          <PolicyCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
            }
            title="Check-In & Check-Out Policy"
            id="check-in-check-out"
          >
            <PolicyTable
              rows={[
                ["Check-In Time", "3:00 PM"],
                ["Check-Out Time", "11:00 AM"],
                ["Early Check-In", "Subject to availability — please inquire at the front desk"],
                ["Late Check-Out", "Subject to availability — additional fees may apply"],
              ]}
            />
            <p className="policy-note">
              We understand that I-75 road trips don't always follow a strict
              schedule. If you expect to arrive outside of standard check-in
              hours, please contact the front desk in advance so we can
              accommodate your arrival as smoothly as possible.
            </p>
          </PolicyCard>

          {/* Cancellation */}
          <PolicyCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="13" x2="15" y2="13" />
              </svg>
            }
            title="Cancellation & Reservation Policy"
            id="cancellation"
          >
            <ul className="policy-list">
              <li>Reservations may be cancelled without charge if cancelled at least <strong>24 hours prior</strong> to the scheduled check-in date.</li>
              <li>Cancellations made within 24 hours of the check-in time may be subject to a <strong>one-night room charge</strong>.</li>
              <li>No-shows will be charged the full amount of the reserved stay.</li>
              <li>To modify an existing reservation, please contact the front desk as early as possible. Modifications are subject to availability.</li>
              <li>Reservations made through third-party booking platforms may be subject to that platform's own cancellation terms — please review those separately.</li>
            </ul>
          </PolicyCard>

          {/* Payment */}
          <PolicyCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" />
              </svg>
            }
            title="Payment & Accepted Methods"
            id="payment"
          >
            <PolicyTable
              rows={[
                ["Major Credit Cards", "Visa, Mastercard, American Express, Discover"],
                ["Debit Cards", "Accepted with valid photo ID"],
                ["Cash", "Accepted at the front desk"],
                ["Pre-Authorization", "A credit or debit card pre-authorization hold is required at check-in to cover incidentals"],
                ["Incidental Hold", "Hold amount released within 3–5 business days after check-out, subject to your bank's policies"],
              ]}
            />
            <p className="policy-note">
              Guests paying with cash may be required to provide an additional
              deposit at check-in. Please confirm payment requirements when making
              your reservation.
            </p>
          </PolicyCard>

          {/* Pet Policy */}
          <PolicyCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703.383 1.297.95 1.407 1.197.23 2.94-1.407 3.05-1.407"/><path d="M14 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-.383 1.297-.95 1.407-1.197.23-2.94-1.407-3.05-1.407"/><path d="M8 14v.5A3.5 3.5 0 0 0 11.5 18h1a3.5 3.5 0 0 0 3.5-3.5V14a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2z"/>
              </svg>
            }
            title="Pet Policy"
            id="pet-policy"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm mb-4"
              style={{ backgroundColor: "rgba(201,169,110,0.12)", border: "1px solid rgba(201,169,110,0.35)" }}
            >
              <span style={{ color: "#C9A96E", fontSize: "1rem" }}>🐾</span>
              <span style={{ color: "#222222", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.06em" }}>
                Pets are welcome at select rooms — please inquire at booking
              </span>
            </div>
            <ul className="policy-list">
              <li>A limited number of pet-friendly rooms are available. Please inform the front desk at the time of reservation.</li>
              <li>A <strong>non-refundable pet fee</strong> applies per stay. Fee amount will be confirmed at reservation.</li>
              <li>Pets must not be left unattended in rooms at any time.</li>
              <li>Guests are responsible for any damage caused by their pets.</li>
              <li>All pets must be kept on a leash in common areas.</li>
              <li>Service animals are always welcome in accordance with applicable law.</li>
            </ul>
          </PolicyCard>

          {/* Smoking Policy */}
          <PolicyCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="2" y1="22" x2="22" y2="2" /><path d="M16.47 6.47a6 6 0 0 1 .88 8.59"/>
                <path d="M4.42 4.42a6 6 0 0 0 8.01 8.98"/>
              </svg>
            }
            title="Smoking Policy"
            id="smoking-policy"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm mb-4"
              style={{ backgroundColor: "rgba(220,38,38,0.07)", border: "1px solid rgba(220,38,38,0.2)" }}
            >
              <span style={{ color: "#dc2626", fontSize: "1rem" }}>🚭</span>
              <span style={{ color: "#7f1d1d", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.06em" }}>
                Scottish Inns is a non-smoking property
              </span>
            </div>
            <ul className="policy-list">
              <li>All guest rooms and interior common areas are <strong>strictly non-smoking</strong>.</li>
              <li>Smoking (including e-cigarettes and vaping) is only permitted in designated outdoor areas.</li>
              <li>Guests found smoking inside rooms will be subject to a <strong>deep-cleaning fee</strong> charged to the room.</li>
              <li>Please dispose of smoking materials responsibly in designated receptacles.</li>
            </ul>
          </PolicyCard>

          {/* Guest & Visitor Policy */}
          <PolicyCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            }
            title="Guest & Visitor Policy"
            id="guest-visitor"
          >
            <PolicyTable
              rows={[
                ["Maximum Occupancy", "Varies by room type — please confirm at booking"],
                ["Registered Guests", "Only guests listed at check-in are permitted to occupy the room overnight"],
                ["Daytime Visitors", "Non-registered visitors must depart by 10:00 PM"],
                ["Additional Guests", "Extra persons beyond the booked occupancy may incur an additional nightly fee"],
              ]}
            />
            <p className="policy-note">
              For the safety and comfort of all guests, the hotel reserves the
              right to limit the number of visitors in any room or on property
              at any time.
            </p>
          </PolicyCard>

          {/* Noise & Quiet Hours */}
          <PolicyCard
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            }
            title="Noise & Quiet Hours"
            id="quiet-hours"
          >
            <PolicyTable
              rows={[
                ["Quiet Hours", "10:00 PM – 7:00 AM daily"],
                ["Noise Complaints", "Guests disturbing others may be asked to reduce noise or vacate the property"],
                ["Parties / Gatherings", "Parties, gatherings, and amplified music in rooms or common areas are not permitted"],
              ]}
            />
            <p className="policy-note">
              We ask all guests to be considerate of their neighbors. Quiet hours
              help ensure everyone — from road-weary I-75 travelers to business
              guests — enjoys a restful night's sleep.
            </p>
          </PolicyCard>

        </div>
      </Section>

      {/* FAQ Accordion (client component) */}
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

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-16 md:py-24">
          <div className="text-center mb-10">
            <p
              className="uppercase tracking-widest text-xs mb-3"
              style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif", letterSpacing: "0.2em" }}
            >
              Frequently Asked Questions
            </p>
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-gilda-display), serif",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 600,
                color: "#222222",
                lineHeight: 1.2,
              }}
            >
              Policy Questions Answered
            </h2>
            <p
              style={{ fontFamily: "Jost, sans-serif", color: "#222222", opacity: 0.7, fontSize: "0.95rem" }}
            >
              Still have questions? These are the most common policy-related
              inquiries from our guests before and during their stay.
            </p>
          </div>
          <PoliciesClient faqs={faqData} />
        </div>
      </section>

      {/* Book Now CTA */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#222222" }}
        aria-labelledby="cta-heading"
      >
        <img
          src="https://images.pexels.com/photos/2815175/pexels-photo-2815175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Scenic I-75 highway through Georgia at sunset"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 py-20 md:py-28 text-center">
          <p
            className="uppercase tracking-widest text-xs mb-4"
            style={{ color: "#C9A96E", fontFamily: "Jost, sans-serif", letterSpacing: "0.22em" }}
          >
            Ready to Reserve?
          </p>
          <h2
            id="cta-heading"
            className="mb-5"
            style={{
              fontFamily: "var(--font-gilda-display), serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 600,
              color: "#F8F5F0",
              lineHeight: 1.15,
            }}
          >
            Now That You Know the Policies,<br className="hidden md:block" /> Book Your Stay
          </h2>
          <p
            className="mb-10 max-w-xl mx-auto leading-relaxed"
            style={{
              fontFamily: "Jost, sans-serif",
              color: "rgba(248,245,240,0.8)",
              fontSize: "1rem",
            }}
          >
            Scottish Inns offers comfortable, affordable lodging for I-75
            corridor travelers in Unadilla, Georgia. Transparent policies.
            Southern hospitality. Easy access off the interstate.
          </p>
          <a
            href="/book-now"
            className="inline-block uppercase tracking-widest font-semibold"
            style={{
              backgroundColor: "#C9A96E",
              color: "#222222",
              fontFamily: "Jost, sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.22em",
              padding: "1rem 2.5rem",
              borderRadius: "0.25rem",
              boxShadow: "0 4px 18px rgba(201,169,110,0.4), 0 2px 6px rgba(0,0,0,0.2)",
              textDecoration: "none",
              transition: "background-color 0.2s ease, box-shadow 0.2s ease",
            }}
          >
            Book Now
          </a>
          <div className="mt-5">
            <a
              href="/rooms-and-rates"
              className="inline-flex items-center uppercase tracking-widest text-xs"
              style={{
                color: "rgba(248,245,240,0.65)",
                fontFamily: "Jost, sans-serif",
                letterSpacing: "0.15em",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                fontSize: "0.7rem",
                minHeight: "44px",
              }}
            >
              View Rooms & Rates First
            </a>
          </div>
        </div>
      </section>

      <VisitUs />
      <Footer />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .policy-note {
          font-family: 'Jost', sans-serif;
          font-size: 0.875rem;
          color: #222222;
          opacity: 0.65;
          line-height: 1.75;
          margin-top: 1rem;
          padding-left: 1rem;
          border-left: 2px solid #C9A96E;
        }
        .policy-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .policy-list li {
          font-family: 'Jost', sans-serif;
          font-size: 0.9rem;
          color: #222222;
          line-height: 1.7;
          padding-left: 1.25rem;
          position: relative;
          opacity: 0.85;
        }
        .policy-list li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #C9A96E;
        }
        .policy-list li strong {
          color: #222222;
          opacity: 1;
          font-weight: 600;
        }
      `,
        }}
      />
    </>
  );
}

function PolicyCard({
  icon,
  title,
  id,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className="rounded-sm overflow-hidden"
      style={{
        backgroundColor: "#FFFFFF",
        boxShadow: "0 2px 16px rgba(34,34,34,0.07)",
        border: "1px solid rgba(201,169,110,0.18)",
      }}
    >
      <div
        className="flex items-center gap-3 px-6 py-4"
        style={{
          backgroundColor: "#222222",
          borderBottom: "2px solid #C9A96E",
        }}
      >
        <span aria-hidden="true">{icon}</span>
        <h2
          style={{
            fontFamily: "var(--font-gilda-display), serif",
            fontSize: "1.35rem",
            fontWeight: 600,
            color: "#F8F5F0",
            margin: 0,
            letterSpacing: "0.03em",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="px-6 py-6">{children}</div>
    </article>
  );
}

function PolicyTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto">
      <table
        className="w-full"
        style={{ fontFamily: "Jost, sans-serif", borderCollapse: "collapse" }}
      >
        <tbody>
          {rows.map(([label, value], idx) => (
            <tr
              key={idx}
              style={{
                borderBottom:
                  idx < rows.length - 1
                    ? "1px solid rgba(201,169,110,0.15)"
                    : "none",
                backgroundColor: idx % 2 === 0 ? "#FDFAF5" : "#FFFFFF",
              }}
            >
              <td
                className="py-3 pr-4 align-top"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#222222",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  width: "38%",
                  paddingLeft: "0.5rem",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </td>
              <td
                className="py-3 align-top"
                style={{
                  fontSize: "0.9rem",
                  color: "#222222",
                  lineHeight: 1.65,
                  opacity: 0.85,
                }}
              >
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}