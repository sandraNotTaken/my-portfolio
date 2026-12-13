"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { InteractiveHotspotOverlay, HotspotItem } from "@/components/ui/InteractiveHotspot";

const HERO_HOTSPOTS: HotspotItem[] = [
  {
    id: "gear-cadence",
    x: 50,
    y: 41,
    title: "Planetary Coordinate Core",
    code: "SEC. 01 / EPICYCLIC",
    annotation: "Represents the central algorithmic dispatch matrix. In classical computing, mechanical gears stored state; in modern systems, deterministic state machines govern software reliability.",
    status: "Verified",
  },
  {
    id: "vernier-scale",
    x: 82,
    y: 28,
    title: "Caliper Vernier Arc",
    code: "SEC. 02 / EMPIRICAL",
    annotation: "Precision measurement scale for analog signals. Emphasizes empirical calibration when processing real-world sensor streams and telemetry.",
    status: "Sensor Node",
  },
  {
    id: "harmonic-chords",
    x: 22,
    y: 72,
    title: "Fourier Decomposition Chords",
    code: "SEC. 03 / FOURIER",
    annotation: "Geometric representation of harmonic frequency components. Applied in signal filtering and time-series decomposition for petroleum borehole sensors.",
    status: "Experimental",
  },
];

export const AnalyticalEngineSvg: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  const drawVariant: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (custom: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: custom * 0.15, type: "spring" as const, duration: 2.2, bounce: 0 },
        opacity: { delay: custom * 0.15, duration: 0.8 },
      },
    }),
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-square bg-paper-aged/40 border border-ink/20 plate-corners p-4 shadow-plate overflow-hidden">
      {/* Plate Header Annotation */}
      <div className="flex items-center justify-between border-b border-rule pb-2 mb-2">
        <span className="folio-stamp text-[10px] text-ink/70">
          FIG. 01 — ARCHIVAL SCIENTIFIC PLATE // REF. SO-ENG-2026
        </span>
        <span className="font-mono text-[9px] text-oxide tracking-widest uppercase">
          [INTERACTIVE HOTSPOTS 1-3]
        </span>
      </div>

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
      >
        <defs>
          {/* Subtle grid pattern */}
          <pattern id="archivalGrid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(41,40,32,0.06)" strokeWidth="0.5" />
          </pattern>
        </defs>

        <rect width="600" height="600" fill="url(#archivalGrid)" />

        {/* Outer concentric rings */}
        <motion.circle
          cx="300"
          cy="300"
          r="270"
          stroke="#292820"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={0}
        />
        <motion.circle
          cx="300"
          cy="300"
          r="254"
          stroke="#292820"
          strokeWidth="0.8"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={1}
        />
        <motion.circle
          cx="300"
          cy="300"
          r="246"
          stroke="#A65F43"
          strokeWidth="0.6"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={2}
        />

        {/* Dial Degree Tick Marks around circumference */}
        {Array.from({ length: 72 }).map((_, i) => {
          const angle = (i * 360) / 72;
          const rad = (angle * Math.PI) / 180;
          const isMajor = i % 6 === 0;
          const r1 = isMajor ? 246 : 250;
          const r2 = 254;
          const x1 = 300 + r1 * Math.cos(rad);
          const y1 = 300 + r1 * Math.sin(rad);
          const x2 = 300 + r2 * Math.cos(rad);
          const y2 = 300 + r2 * Math.sin(rad);

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isMajor ? "#292820" : "rgba(41,40,32,0.4)"}
              strokeWidth={isMajor ? 1 : 0.5}
            />
          );
        })}

        {/* Major Orthogonal Crosshairs */}
        <motion.line
          x1="20"
          y1="300"
          x2="580"
          y2="300"
          stroke="#292820"
          strokeWidth="0.8"
          strokeDasharray="8 4 2 4"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={1}
        />
        <motion.line
          x1="300"
          y1="20"
          x2="300"
          y2="580"
          stroke="#292820"
          strokeWidth="0.8"
          strokeDasharray="8 4 2 4"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={1}
        />

        {/* Diagonal Astrolabe Coordinate Rulers */}
        <motion.line
          x1="100"
          y1="100"
          x2="500"
          y2="500"
          stroke="rgba(119,125,96,0.6)"
          strokeWidth="0.6"
          strokeDasharray="2 3"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={2}
        />
        <motion.line
          x1="100"
          y1="500"
          x2="500"
          y2="100"
          stroke="rgba(119,125,96,0.6)"
          strokeWidth="0.6"
          strokeDasharray="2 3"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={2}
        />

        {/* Inner Geometric Epicyclic Astrolabe Triangles and Hexagons */}
        <motion.polygon
          points="300,120 455,390 145,390"
          stroke="#292820"
          strokeWidth="0.9"
          fill="rgba(228,215,193,0.15)"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={3}
        />
        <motion.polygon
          points="300,480 145,210 455,210"
          stroke="#A65F43"
          strokeWidth="0.8"
          fill="none"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={3.5}
        />

        {/* Intermediate planetary gear orbit */}
        <motion.circle
          cx="300"
          cy="300"
          r="160"
          stroke="#292820"
          strokeWidth="0.75"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={4}
        />

        {/* Planetary gear satellite circles */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const cx = 300 + 160 * Math.cos(rad);
          const cy = 300 + 160 * Math.sin(rad);

          return (
            <g key={i}>
              <motion.circle
                cx={cx}
                cy={cy}
                r="22"
                stroke="#292820"
                strokeWidth="0.8"
                fill="#FAF6EF"
                variants={drawVariant}
                initial="hidden"
                animate="visible"
                custom={4 + i * 0.2}
              />
              <motion.circle
                cx={cx}
                cy={cy}
                r="6"
                stroke="#A65F43"
                strokeWidth="0.8"
                fill="none"
                variants={drawVariant}
                initial="hidden"
                animate="visible"
                custom={4.2 + i * 0.2}
              />
            </g>
          );
        })}

        {/* Central Core Dial */}
        <motion.circle
          cx="300"
          cy="300"
          r="75"
          stroke="#292820"
          strokeWidth="1.5"
          fill="#FAF6EF"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={5}
        />
        <motion.circle
          cx="300"
          cy="300"
          r="68"
          stroke="#777D60"
          strokeWidth="0.5"
          strokeDasharray="3 3"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={5.2}
        />
        <motion.circle
          cx="300"
          cy="300"
          r="28"
          stroke="#A65F43"
          strokeWidth="1"
          fill="rgba(166,95,67,0.08)"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={5.4}
        />

        {/* Spiral Archemedian curve representing recursive algorithmic growth */}
        <motion.path
          d="M 300 300 C 310 290, 320 310, 315 325 C 305 345, 275 330, 265 310 C 250 280, 280 250, 315 250 C 360 250, 380 290, 365 335 C 345 385, 270 395, 230 360 C 180 320, 195 240, 245 200 C 305 150, 400 170, 440 230"
          stroke="#292820"
          strokeWidth="0.8"
          fill="none"
          strokeDasharray="3 2"
          variants={drawVariant}
          initial="hidden"
          animate="visible"
          custom={5.8}
        />

        {/* Typography in Plate (Technical Annotations) */}
        <text x="306" y="295" fontFamily="var(--font-ibm-mono)" fontSize="8" fill="#292820" letterSpacing="0.1em">
          COORD: 06°20′N 05°37′E
        </text>
        <text x="306" y="308" fontFamily="var(--font-ibm-mono)" fontSize="7" fill="#777D60">
          [UNIBEN ENG. GAZETTE]
        </text>
        <text x="40" y="45" fontFamily="var(--font-ibm-mono)" fontSize="9" fill="#292820">
          VERNIER ARCHIVE // SPECIMEN 001
        </text>
        <text x="40" y="58" fontFamily="var(--font-ibm-mono)" fontSize="7" fill="#A65F43">
          SYSTEM CLASSIFICATION: COMPUTATIONAL
        </text>

        <text x="440" y="565" fontFamily="var(--font-ibm-mono)" fontSize="8" fill="#57534A">
          SCALE: 1:1.61803
        </text>
      </svg>

      {/* Interactive Hotspots Layer */}
      <InteractiveHotspotOverlay
        hotspots={HERO_HOTSPOTS}
        activeId={selectedHotspot}
        onSelectHotspot={setSelectedHotspot}
      />

      {/* Plate Footer Stamp */}
      <div className="flex items-center justify-between border-t border-rule pt-2 mt-2 text-[10px] font-mono text-ink/60">
        <span>AUTHOR: S. OSARUGUE</span>
        <span>PLATE ENGRAVING: VECTOR GRAPHIC SPEC.</span>
      </div>
    </div>
  );
};
