"use client";

import ContactForm from "@/components/ContactForm";

export default function ContactAndLocationClient() {
  return (
    <ContactForm
      heading="Send Us a Message"
      subheading="Ask about reservations, amenities, check-in times, or anything else about your upcoming stay in Unadilla, Georgia."
      submitLabel="Send Inquiry"
      showAppointmentNote={true}
    />
  );
}