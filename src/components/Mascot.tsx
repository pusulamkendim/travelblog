"use client";

import { useState, useEffect } from "react";

const MOODS = ["wave", "smile", "peek", "jump"] as const;
type Mood = (typeof MOODS)[number];

export default function Mascot() {
  const [mood, setMood] = useState<Mood>("wave");
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setMood(MOODS[Math.floor(Math.random() * MOODS.length)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  function handleClick() {
    setClicked(true);
    setTimeout(() => setClicked(false), 1500);
  }

  return (
    <div
      className="fixed bottom-6 right-6 z-[999] cursor-pointer select-none"
      onClick={handleClick}
      title="Merhaba! 👋"
    >
      <div
        className={`transition-transform duration-500 ${
          mood === "jump" ? "animate-bounce" : ""
        } ${clicked ? "scale-125" : "hover:scale-110"}`}
      >
        <svg
          width="80"
          height="100"
          viewBox="0 0 80 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shadow */}
          <ellipse cx="40" cy="96" rx="18" ry="4" fill="#00000015" />

          {/* Legs */}
          <rect x="28" y="72" width="8" height="16" rx="4" fill="#5B4A3F" />
          <rect x="44" y="72" width="8" height="16" rx="4" fill="#5B4A3F" />

          {/* Shoes */}
          <ellipse cx="32" cy="90" rx="7" ry="4" fill="#D97706" />
          <ellipse cx="48" cy="90" rx="7" ry="4" fill="#D97706" />

          {/* Body / T-shirt */}
          <rect x="22" y="48" width="36" height="28" rx="8" fill="#0EA5E9" />
          {/* Shirt detail */}
          <rect x="36" y="52" width="8" height="8" rx="2" fill="#38BDF8" />

          {/* Backpack */}
          <rect x="12" y="44" width="12" height="24" rx="6" fill="#B45309" />
          <rect x="14" y="48" width="8" height="6" rx="2" fill="#D97706" />
          {/* Backpack strap */}
          <path d="M24 48 L26 52" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />

          {/* Neck */}
          <rect x="35" y="44" width="10" height="8" rx="4" fill="#FBBF68" />

          {/* Head */}
          <circle cx="40" cy="34" r="16" fill="#FBBF68" />

          {/* Hair */}
          <path
            d="M24 30 C24 20, 32 14, 40 14 C48 14, 56 20, 56 30 C56 26, 50 22, 40 22 C30 22, 24 26, 24 30Z"
            fill="#5B4A3F"
          />

          {/* Hat */}
          <ellipse cx="40" cy="20" rx="20" ry="4" fill="#D97706" />
          <path
            d="M24 20 C24 10, 32 4, 40 4 C48 4, 56 10, 56 20"
            fill="#F97316"
          />
          {/* Hat band */}
          <rect x="24" y="18" width="32" height="4" rx="1" fill="#B45309" />

          {/* Eyes */}
          {mood === "smile" || clicked ? (
            <>
              {/* Happy squint eyes */}
              <path d="M33 32 Q35 29 37 32" stroke="#5B4A3F" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M43 32 Q45 29 47 32" stroke="#5B4A3F" strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          ) : (
            <>
              {/* Normal eyes */}
              <circle cx="34" cy="32" r="2.5" fill="#5B4A3F" />
              <circle cx="46" cy="32" r="2.5" fill="#5B4A3F" />
              {/* Eye shine */}
              <circle cx="35" cy="31" r="0.8" fill="white" />
              <circle cx="47" cy="31" r="0.8" fill="white" />
            </>
          )}

          {/* Mouth */}
          {clicked ? (
            /* Big smile with open mouth */
            <ellipse cx="40" cy="40" rx="5" ry="3" fill="#5B4A3F" />
          ) : mood === "smile" ? (
            <path d="M35 39 Q40 44 45 39" stroke="#5B4A3F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M36 39 Q40 42 44 39" stroke="#5B4A3F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          )}

          {/* Blush */}
          <circle cx="29" cy="37" r="3" fill="#F9731630" />
          <circle cx="51" cy="37" r="3" fill="#F9731630" />

          {/* Right arm */}
          {mood === "wave" || clicked ? (
            <path
              d="M56 52 C58 46, 62 38, 66 30"
              stroke="#FBBF68"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              style={{ transformOrigin: "56px 52px", animation: "wave-hand 0.5s ease-in-out infinite alternate" }}
            />
          ) : (
            <path
              d="M56 52 C57 58, 57 64, 56 68"
              stroke="#FBBF68"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Left arm */}
          {mood === "peek" ? (
            <path
              d="M24 52 C22 48, 20 44, 18 40"
              stroke="#FBBF68"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M24 52 C23 56, 22 62, 23 66"
              stroke="#FBBF68"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </svg>
      </div>

      {/* Speech bubble */}
      {clicked && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-card border border-card-border rounded-xl px-3 py-1.5 text-xs font-medium shadow-lg whitespace-nowrap animate-fade-in">
          Merhaba! 🌏
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-card border-r border-b border-card-border rotate-45" />
        </div>
      )}
    </div>
  );
}
