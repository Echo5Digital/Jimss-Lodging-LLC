"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface PoliciesClientProps {
  faqs: FAQItem[];
}

export default function PoliciesClient({ faqs }: PoliciesClientProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div
      role="list"
      aria-label="Frequently asked questions about hotel policies"
    >
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            role="listitem"
            className="mb-3 rounded-lg overflow-hidden"
            style={{
              border: "1px solid rgba(201,169,110,0.25)",
              boxShadow: isOpen
                ? "0 4px 16px rgba(34,34,34,0.08)"
                : "0 1px 4px rgba(34,34,34,0.04)",
              backdropFilter: "blur(6px)",
              transition: "box-shadow 0.2s ease",
            }}
          >
            <button
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
              id={`faq-question-${idx}`}
              className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
              style={{
                backgroundColor: isOpen ? "rgba(34,34,34,0.92)" : "rgba(255,255,255,0.9)",
                cursor: "pointer",
                border: "none",
                transition: "background-color 0.2s ease",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-gilda-display), serif",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: isOpen ? "#F8F5F0" : "#222222",
                  lineHeight: 1.35,
                  transition: "color 0.2s ease",
                }}
              >
                {faq.question}
              </span>
              <span
                className="shrink-0 flex items-center justify-center w-7 h-7 rounded-sm"
                aria-hidden="true"
                style={{
                  backgroundColor: isOpen
                    ? "rgba(201,169,110,0.25)"
                    : "rgba(201,169,110,0.12)",
                  transition: "transform 0.25s ease, background-color 0.2s ease",
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                <ChevronDown
                  size={16}
                  color="#C9A96E"
                  strokeWidth={2.2}
                />
              </span>
            </button>

            <div
              id={`faq-answer-${idx}`}
              role="region"
              aria-labelledby={`faq-question-${idx}`}
              style={{
                maxHeight: isOpen ? "400px" : "0",
                overflow: "hidden",
                transition: "max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <div
                className="px-6 py-5"
                style={{
                  backgroundColor: "rgba(253,250,245,0.85)",
                  borderTop: "1px solid rgba(201,169,110,0.18)",
                }}
              >
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: "0.92rem",
                    color: "#222222",
                    lineHeight: 1.8,
                    opacity: 0.82,
                    margin: 0,
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}