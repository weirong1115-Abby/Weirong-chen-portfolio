"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const TAGLINES = [
  "I design with empathy",
  "I design for clarity",
  "I design for people",
];

export function HeroDesk() {
  const [lampOn, setLampOn] = useState(false);
  const [tagIndex, setTagIndex] = useState(0);

  useEffect(() => {
    if (!lampOn) {
      setTagIndex(0);
      return;
    }
    const id = window.setInterval(() => {
      setTagIndex((i) => (i + 1) % TAGLINES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [lampOn]);

  return (
    <section
      className={`relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-16 transition-colors duration-[800ms] ease-out ${lampOn ? "bg-[#EDE4D8]" : "bg-[#D5D0C9]"}`}
    >
      {/* Breathing background layer */}
      <motion.div
        className={`pointer-events-none absolute inset-0 origin-center rounded-[50%] blur-3xl opacity-60 transition-colors duration-[800ms] ${lampOn ? "bg-[radial-gradient(ellipse_at_center,rgba(212,165,116,0.35)_0%,transparent_65%)]" : "bg-[radial-gradient(ellipse_at_center,rgba(120,115,108,0.2)_0%,transparent_60%)]"}`}
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      {/* Lamp glow overlay */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[58%] h-[min(90vh,820px)] w-[min(100vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, rgba(255, 220, 170, 0.55) 0%, rgba(255, 200, 140, 0.2) 28%, transparent 55%)",
        }}
        initial={false}
        animate={
          lampOn
            ? { opacity: 1, scale: [0.88, 1.06, 1] }
            : { opacity: 0, scale: 0.85 }
        }
        transition={{
          duration: lampOn ? 0.8 : 0.5,
          ease: [0.22, 1, 0.36, 1],
          times: lampOn ? [0, 0.55, 1] : undefined,
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <p
          className={`mb-2 text-sm font-medium tracking-[0.2em] uppercase transition-colors duration-[800ms] ${lampOn ? "text-warm-deep/80" : "text-stone"}`}
        >
          Product Designer
        </p>
        <h1
          className={`mb-6 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl transition-colors duration-[800ms] ${lampOn ? "text-bark" : "text-[#4A4540]"}`}
        >
          Weirong Chen
        </h1>

        <div className="mb-10 min-h-[2rem] sm:min-h-[2.5rem]">
          <AnimatePresence mode="wait">
            {lampOn ? (
              <motion.p
                key={TAGLINES[tagIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="text-lg text-bark/85 sm:text-xl"
              >
                {TAGLINES[tagIndex]}
              </motion.p>
            ) : (
              <motion.p
                key="hint"
                initial={false}
                animate={{ opacity: 1 }}
                className="text-stone text-base sm:text-lg"
              >
                Turn on the lamp to see more
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-3xl px-2 transition-all duration-[800ms]">
        <DeskSvg lampOn={lampOn} onLampClick={() => setLampOn((v) => !v)} />
      </div>

      <p className="relative z-10 mt-6 text-center text-xs text-stone/80">
        <span className="sr-only">Interaction: </span>
        Click the desk lamp
      </p>
    </section>
  );
}

function DeskSvg({
  lampOn,
  onLampClick,
}: {
  lampOn: boolean;
  onLampClick: () => void;
}) {
  const dur = "0.8s";

  return (
    <svg
      viewBox="0 0 520 340"
      className="mx-auto h-auto w-full max-w-[520px] drop-shadow-sm"
      role="img"
      aria-label="Illustrated desk with laptop, lamp, and plant"
    >
      <defs>
        <linearGradient id="deskTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            className="transition-[stop-color] ease-out"
            style={{
              stopColor: lampOn ? "#C9A882" : "#9A9390",
              transitionDuration: dur,
            }}
          />
          <stop
            offset="100%"
            style={{
              stopColor: lampOn ? "#A67C52" : "#6F6A66",
              transitionDuration: dur,
            }}
          />
        </linearGradient>
        <linearGradient id="laptopBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop
            offset="0%"
            style={{
              stopColor: lampOn ? "#5C5348" : "#4A4744",
              transitionDuration: dur,
            }}
          />
          <stop
            offset="100%"
            style={{
              stopColor: lampOn ? "#3D3832" : "#2E2C2A",
              transitionDuration: dur,
            }}
          />
        </linearGradient>
        <radialGradient id="screenGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 248, 220, 0.95)" />
          <stop offset="70%" stopColor="rgba(255, 230, 190, 0.4)" />
          <stop offset="100%" stopColor="rgba(200, 220, 200, 0)" />
        </radialGradient>
      </defs>

      {/* Desk */}
      <rect
        x="40"
        y="260"
        width="440"
        height="14"
        rx="3"
        fill="url(#deskTop)"
        className="transition-all duration-[800ms]"
      />
      <rect x="70" y="274" width="12" height="48" rx="2" fill={lampOn ? "#7A6B5C" : "#5C5854"} style={{ transition: `fill ${dur} ease-out` }} />
      <rect x="438" y="274" width="12" height="48" rx="2" fill={lampOn ? "#7A6B5C" : "#5C5854"} style={{ transition: `fill ${dur} ease-out` }} />

      {/* Laptop */}
      <g transform="translate(160, 175)">
        <rect
          x="0"
          y="0"
          width="200"
          height="125"
          rx="6"
          fill="url(#laptopBody)"
          style={{ transition: `all ${dur} ease-out` }}
        />
        <rect x="8" y="8" width="184" height="100" rx="4" fill={lampOn ? "#2A2622" : "#1A1918"} style={{ transition: `fill ${dur} ease-out` }} />
        <motion.rect
          x="12"
          y="12"
          width="176"
          height="92"
          rx="2"
          fill={lampOn ? "url(#screenGlow)" : "#2C2A28"}
          animate={{
            opacity: lampOn ? 1 : 0.35,
            filter: lampOn ? "drop-shadow(0 0 12px rgba(255, 220, 180, 0.9))" : "none",
          }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <rect x="-10" y="118" width="220" height="8" rx="2" fill={lampOn ? "#4A4238" : "#3A3836"} style={{ transition: `fill ${dur} ease-out` }} />
      </g>

      {/* Small plant on desk */}
      <g transform="translate(400, 218)">
        <ellipse cx="10" cy="38" rx="14" ry="5" fill={lampOn ? "#6B7D62" : "#5A5A58"} style={{ transition: `fill ${dur} ease-out` }} />
        <path
          d="M10 38 Q10 20 10 8"
          stroke={lampOn ? "#5A6B52" : "#4A4A48"}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          style={{ transition: `stroke ${dur} ease-out` }}
        />
        <ellipse cx="10" cy="6" rx="8" ry="12" fill={lampOn ? "#7D9A72" : "#6A6A68"} style={{ transition: `fill ${dur} ease-out` }} />
      </g>

      {/* Lamp — clickable */}
      <g
        role="button"
        tabIndex={0}
        className="cursor-pointer outline-none"
        onClick={onLampClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onLampClick();
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <title>Desk lamp — click to toggle warm light</title>
        <rect x="92" y="248" width="36" height="6" rx="2" fill={lampOn ? "#8B7355" : "#6B6662"} style={{ transition: `fill ${dur} ease-out` }} />
        <path
          d="M108 248 L108 195"
          stroke={lampOn ? "#7A6B5A" : "#5A5552"}
          strokeWidth="4"
          strokeLinecap="round"
          style={{ transition: `stroke ${dur} ease-out` }}
        />
        <path
          d="M78 195 L138 195 L128 150 L88 150 Z"
          fill={lampOn ? "#E8C9A0" : "#A8A29E"}
          stroke={lampOn ? "#C4956A" : "#7A7570"}
          strokeWidth="1.5"
          style={{ transition: `fill ${dur} stroke ${dur} ease-out` }}
        />
        <ellipse
          cx="108"
          cy="195"
          rx="32"
          ry="6"
          fill={lampOn ? "rgba(255, 220, 160, 0.5)" : "rgba(140, 135, 130, 0.25)"}
          style={{ transition: `fill ${dur} ease-out` }}
        />
        {lampOn && (
          <motion.circle
            cx="108"
            cy="168"
            r="6"
            fill="#FFE8C0"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </g>
    </svg>
  );
}
