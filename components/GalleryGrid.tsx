"use client";

import { useState } from "react";
import Lightbox, { LightboxImage } from "@/components/Lightbox";

export default function GalleryGrid({
  images,
  groupId,
}: {
  images: LightboxImage[];
  groupId: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      {images.map((img, i) => (
        <button
          key={`${groupId}-${i}`}
          type="button"
          onClick={() => setLightboxIndex(i)}
          aria-label={`View larger image: ${img.alt}`}
          style={{
            all: "unset",
            cursor: "pointer",
            display: "block",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              paddingTop: "75%",
              overflow: "hidden",
              borderRadius: "0.25rem",
              backgroundColor: "#E8E1D5",
              boxShadow: "0 4px 16px rgba(34,34,34,0.08)",
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.4s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: "linear-gradient(90deg, #C9A96E, #e2c99a)",
                opacity: 0.75,
              }}
            />
          </div>
        </button>
      ))}

      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
