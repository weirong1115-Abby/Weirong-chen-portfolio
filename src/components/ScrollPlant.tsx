"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

export function ScrollPlantWithContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="relative">
      <ScrollPlant scrollYProgress={scrollYProgress} />
      {children}
    </div>
  );
}

function ScrollPlant({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const sproutOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0], {
    clamp: true,
  });

  const stemOpacity = useTransform(scrollYProgress, [0.06, 0.16], [0, 1], {
    clamp: true,
  });

  const stemEndY = useTransform(scrollYProgress, [0, 1], [97, 36]);

  const leavesOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.4, 0.9],
    [0, 1, 1],
    { clamp: true },
  );

  const budOpacity = useTransform(
    scrollYProgress,
    [0.38, 0.55, 0.72],
    [0, 1, 0],
    { clamp: true },
  );

  const flowerOpacity = useTransform(
    scrollYProgress,
    [0.65, 0.92],
    [0, 1],
    { clamp: true },
  );

  const potColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["#8A8580", "#7D7568", "#6B5C4C"],
  );

  return (
    <div
      className="pointer-events-none fixed right-2 top-[28vh] z-30 w-[72px] opacity-90 sm:right-4 sm:w-[100px] sm:opacity-100 md:right-10 md:w-[118px]"
      aria-hidden
    >
      <svg viewBox="0 0 100 140" className="h-auto w-full overflow-visible">
        <defs>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7D9A72" />
            <stop offset="100%" stopColor="#5F7A56" />
          </linearGradient>
          <linearGradient id="petalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8C4A8" />
            <stop offset="100%" stopColor="#D4A574" />
          </linearGradient>
        </defs>

        <motion.path
          d="M22 108 L28 132 L72 132 L78 108 Z"
          stroke="none"
          style={{ fill: potColor }}
        />
        <rect x="20" y="100" width="60" height="10" rx="2" fill="#6B635A" />

        {/* Tiny sprout (hero phase) */}
        <motion.g style={{ opacity: sproutOpacity }}>
          <path
            d="M50 100 Q50 94 49 90"
            stroke="#6B7D62"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx="48" cy="88" rx="3.5" ry="5.5" fill="#8B9A87" />
        </motion.g>

        {/* Main stem — grows upward as user scrolls */}
        <motion.g style={{ opacity: stemOpacity }}>
          <motion.line
            x1="50"
            y1="100"
            x2="50"
            y2={stemEndY}
            stroke="#5F6B54"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Leaves — scale in with scroll */}
        <motion.g style={{ opacity: leavesOpacity }}>
          <path
            d="M50 78 Q36 68 32 78 Q42 82 50 78"
            fill="url(#leafGrad)"
          />
          <path
            d="M50 68 Q66 56 74 66 Q62 70 50 68"
            fill="url(#leafGrad)"
          />
          <path
            d="M50 56 Q38 48 34 58 Q44 60 50 56"
            fill="url(#leafGrad)"
          />
        </motion.g>

        {/* Bud */}
        <motion.g style={{ opacity: budOpacity }}>
          <ellipse cx="50" cy="40" rx="7" ry="10" fill="#A68B6F" />
        </motion.g>

        {/* Bloom — flower at stem tip; stem tip hidden behind flower */}
        <motion.g style={{ opacity: flowerOpacity }}>
          <g style={{ transform: "translate(50px, 36px)" }}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-10"
                rx="6"
                ry="14"
                fill="url(#petalGrad)"
                transform={`rotate(${deg})`}
                opacity={0.95}
              />
            ))}
            <circle cx="0" cy="0" r="5" fill="#C4956A" />
            <circle cx="0" cy="0" r="2.5" fill="#F5E6D3" />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
