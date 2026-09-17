import React from "react";
import { LucideIcon } from "lucide-react";

interface CardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  imageSrc?: string;
  imageAlt?: string;
  label?: string;
  ctaText?: string;
  onCtaClick?: () => void;
  variant?: "service" | "testimonial" | "blog";
  author?: string;
  authorRole?: string;
  authorAvatar?: string;
  date?: string;
  rating?: number;
  className?: string;
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill={filled ? "#C9A96E" : "none"}
    stroke="#C9A96E"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const Card: React.FC<CardProps> = ({
  title,
  description,
  icon: Icon,
  imageSrc,
  imageAlt = "Card image",
  label,
  ctaText,
  onCtaClick,
  variant = "service",
  author,
  authorRole,
  authorAvatar,
  date,
  rating,
  className = "",
}) => {
  const isTestimonial = variant === "testimonial";
  const isBlog = variant === "blog";
  const isService = variant === "service";

  return (
    <div
      className={className}
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "0.25rem",
        overflow: "hidden",
        boxShadow: "0 4px 24px rgba(34,34,34,0.07), 0 1px 4px rgba(34,34,34,0.04)",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.25s ease, transform 0.25s ease",
        fontFamily: "'Jost', sans-serif",
        color: "#222222",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 12px 40px rgba(34,34,34,0.13), 0 2px 8px rgba(34,34,34,0.06)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 4px 24px rgba(34,34,34,0.07), 0 1px 4px rgba(34,34,34,0.04)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
      }}
    >
      {/* Image Section */}
      {imageSrc && !isTestimonial && (
        <div
          style={{
            position: "relative",
            width: "100%",
            paddingTop: isBlog ? "56.25%" : "60%",
            overflow: "hidden",
          }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.4s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
            }}
          />
          {label && (
            <span
              style={{
                position: "absolute",
                top: "1rem",
                left: "1rem",
                backgroundColor: "#C9A96E",
                color: "#222222",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "0.3rem 0.7rem",
                borderRadius: "0.25rem",
              }}
            >
              {label}
            </span>
          )}
        </div>
      )}

      {/* Decorative top bar for service cards without image */}
      {isService && !imageSrc && (
        <div
          style={{
            height: "3px",
            background: "linear-gradient(90deg, #C9A96E 0%, #e8c98a 100%)",
          }}
        />
      )}

      {/* Body */}
      <div
        style={{
          padding: isTestimonial ? "2rem 1.75rem" : "1.75rem",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          gap: "0",
        }}
      >
        {/* Testimonial: Quote mark */}
        {isTestimonial && (
          <div
            style={{
              fontSize: "4rem",
              lineHeight: 1,
              color: "#C9A96E",
              fontFamily: "var(--font-gilda-display), serif",
              marginBottom: "0.5rem",
              marginTop: "-0.5rem",
              opacity: 0.8,
            }}
          >
            &ldquo;
          </div>
        )}

        {/* Icon for service cards */}
        {Icon && isService && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "3rem",
              height: "3rem",
              backgroundColor: "#F8F5F0",
              borderRadius: "0.25rem",
              marginBottom: "1.25rem",
            }}
          >
            <Icon size={22} color="#C9A96E" strokeWidth={1.5} />
          </div>
        )}

        {/* Rating */}
        {isTestimonial && rating !== undefined && (
          <div style={{ display: "flex", gap: "0.2rem", marginBottom: "0.875rem" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} filled={i < rating} />
            ))}
          </div>
        )}

        {/* Blog label */}
        {isBlog && label && !imageSrc && (
          <span
            style={{
              fontSize: "0.65rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#C9A96E",
              marginBottom: "0.5rem",
              display: "block",
            }}
          >
            {label}
          </span>
        )}

        {/* Title */}
        <h3
          style={{
            fontFamily: "var(--font-gilda-display), serif",
            fontSize: isTestimonial ? "1.05rem" : isBlog ? "1.3rem" : "1.4rem",
            fontWeight: isTestimonial ? 400 : 600,
            lineHeight: 1.3,
            color: "#222222",
            margin: 0,
            marginBottom: description ? "0.75rem" : 0,
            fontStyle: isTestimonial ? "italic" : "normal",
          }}
        >
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p
            style={{
              fontSize: "0.9rem",
              lineHeight: 1.7,
              color: "#5a5a5a",
              margin: 0,
              flexGrow: 1,
            }}
          >
            {description}
          </p>
        )}

        {/* Blog date */}
        {isBlog && date && (
          <p
            style={{
              fontSize: "0.75rem",
              color: "#9a9a9a",
              marginTop: "1rem",
              marginBottom: 0,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {date}
          </p>
        )}

        {/* Testimonial Author */}
        {isTestimonial && (author || authorAvatar) && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginTop: "1.5rem",
              paddingTop: "1.25rem",
              borderTop: "1px solid #ede9e0",
            }}
          >
            {authorAvatar && (
              <img
                src={authorAvatar}
                alt={author ? `Portrait of ${author}` : "Guest portrait"}
                style={{
                  width: "2.75rem",
                  height: "2.75rem",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #C9A96E",
                }}
              />
            )}
            <div>
              {author && (
                <p
                  style={{
                    margin: 0,
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    color: "#222222",
                    letterSpacing: "0.03em",
                  }}
                >
                  {author}
                </p>
              )}
              {authorRole && (
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.75rem",
                    color: "#9a9a9a",
                    marginTop: "0.15rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {authorRole}
                </p>
              )}
            </div>
          </div>
        )}

        {/* CTA Button */}
        {ctaText && !isTestimonial && (
          <div style={{ marginTop: "1.5rem" }}>
            <button
              onClick={onCtaClick}
              style={{
                display: "inline-block",
                backgroundColor: "#C9A96E",
                color: "#222222",
                border: "none",
                borderRadius: "0.25rem",
                padding: "0.65rem 1.5rem",
                fontSize: "0.7rem",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(201,169,110,0.35)",
                transition: "background-color 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#b8924f";
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 4px 14px rgba(201,169,110,0.45)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#C9A96E";
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 2px 8px rgba(201,169,110,0.35)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
              }}
            >
              {ctaText}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;