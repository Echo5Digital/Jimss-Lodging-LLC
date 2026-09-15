"use client";

export default function GalleryImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        paddingTop: "70%",
        overflow: "hidden",
        borderRadius: "0.25rem",
        backgroundColor: "#E8E1D5",
        boxShadow: "0 4px 16px rgba(28,28,28,0.08)",
      }}
    >
      <img
        src={src}
        alt={alt}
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
      {/* subtle gold bottom accent */}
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
  );
}