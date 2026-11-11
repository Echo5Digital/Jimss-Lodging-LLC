"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Button from "@/components/Button";
import Lightbox, { LightboxImage } from "@/components/Lightbox";

interface RoomGalleryStripProps {
  eyebrow?: string;
  heading: string;
  images: LightboxImage[];
  ariaLabel: string;
}

export default function RoomGalleryStrip({
  eyebrow = "Photo Gallery",
  heading,
  images,
  ariaLabel,
}: RoomGalleryStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const paused = useRef(false);

  const handleMouseEnter = () => {
    paused.current = true;
  };
  const handleMouseLeave = () => {
    paused.current = false;
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let frameId: number;

    const step = () => {
      if (!paused.current) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          const next = el.scrollLeft + 0.6;
          el.scrollLeft = next >= maxScroll ? 0 : next;
        }
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [images.length]);

  return (
    <section
      style={{ width: "100%", backgroundColor: "#F8F5F0", overflow: "hidden" }}
    >
      <div className="text-center px-4 pt-16 md:pt-28 mb-10">
        <p
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C9A96E",
            fontWeight: 600,
            marginBottom: "0.75rem",
          }}
        >
          {eyebrow}
        </p>
        <h2
          style={{
            fontFamily: "var(--font-gilda-display), serif",
            fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            fontWeight: 600,
            color: "#222222",
            letterSpacing: "0.02em",
          }}
        >
          {heading}
        </h2>
        <div
          style={{
            width: "48px",
            height: "2px",
            backgroundColor: "#C9A96E",
            margin: "0.75rem auto 0",
          }}
        />
      </div>

      <div
        ref={scrollerRef}
        className="room-gallery-scroller flex"
        style={{
          gap: "1rem",
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        role="list"
        aria-label={ariaLabel}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleMouseEnter}
        onTouchEnd={handleMouseLeave}
      >
        {images.map((img, idx) => (
          <div
            key={idx}
            role="listitem"
            onClick={() => setLightboxIndex(idx)}
            style={{
              flex: "0 0 clamp(320px, 42vw, 620px)",
              overflow: "hidden",
              position: "relative",
              height: "clamp(320px, 42vw, 560px)",
              cursor: "pointer",
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.5s ease",
                display: "block",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
              }}
            />
          </div>
        ))}
      </div>

      <div className="text-center px-4 mt-10 pb-16 md:pb-28">
        <Link href="/gallery" className="inline-block">
          <Button variant="outline" size="md">
            View Full Gallery
          </Button>
        </Link>
      </div>

      <style jsx>{`
        .room-gallery-scroller::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
