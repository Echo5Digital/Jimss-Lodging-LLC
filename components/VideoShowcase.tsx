"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

interface VideoItem {
  src: string;
  label: string;
  caption: string;
}

const GOLD = "#C9A96E";

function VideoCard({ item }: { item: VideoItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <figure
      className="group relative overflow-hidden"
      style={{
        aspectRatio: "9 / 16",
        borderRadius: "0.25rem",
        backgroundColor: "#222222",
        boxShadow: "0 18px 48px rgba(34,34,34,0.22)",
      }}
    >
      <video
        ref={videoRef}
        src={item.src}
        muted
        loop
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onEnded={() => setPlaying(false)}
        aria-label={item.caption}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          cursor: "pointer",
        }}
      />

      {/* Bottom gradient so caption + controls stay readable */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{
          height: "45%",
          background:
            "linear-gradient(0deg, rgba(34,34,34,0.82) 0%, rgba(34,34,34,0.25) 55%, rgba(34,34,34,0) 100%)",
        }}
      />

      {/* Center play button — hides once playing */}
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${item.label}`}
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: "rgba(34,34,34,0.18)", border: "none", cursor: "pointer" }}
        >
          <span
            className="flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{
              width: "4.25rem",
              height: "4.25rem",
              borderRadius: "9999px",
              background: "rgba(248,245,240,0.92)",
              boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
            }}
          >
            <Play size={26} color="#222222" fill="#222222" style={{ marginLeft: "3px" }} />
          </span>
        </button>
      )}

      {/* Caption + controls */}
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <div>
          <p
            className="uppercase"
            style={{
              color: GOLD,
              fontFamily: "Jost, sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              fontWeight: 600,
              marginBottom: "0.3rem",
            }}
          >
            {item.label}
          </p>
          <p
            style={{
              color: "#F8F5F0",
              fontFamily: "Jost, sans-serif",
              fontSize: "0.9rem",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            {item.caption}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {playing && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Pause ${item.label}`}
              className="flex items-center justify-center"
              style={{
                width: "2.25rem",
                height: "2.25rem",
                borderRadius: "9999px",
                background: "rgba(248,245,240,0.15)",
                border: "1px solid rgba(248,245,240,0.35)",
                cursor: "pointer",
              }}
            >
              <Pause size={15} color="#F8F5F0" />
            </button>
          )}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? `Unmute ${item.label}` : `Mute ${item.label}`}
            className="flex items-center justify-center"
            style={{
              width: "2.25rem",
              height: "2.25rem",
              borderRadius: "9999px",
              background: "rgba(248,245,240,0.15)",
              border: "1px solid rgba(248,245,240,0.35)",
              cursor: "pointer",
            }}
          >
            {muted ? <VolumeX size={15} color="#F8F5F0" /> : <Volume2 size={15} color="#F8F5F0" />}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

export default function VideoShowcase({ items }: { items: VideoItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
      {items.map((item) => (
        <VideoCard key={item.src} item={item} />
      ))}
    </div>
  );
}
