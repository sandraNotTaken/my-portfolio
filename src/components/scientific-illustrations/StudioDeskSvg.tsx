"use client";

import React, { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { InteractiveHotspotOverlay, HotspotItem } from "@/components/ui/InteractiveHotspot";

const STUDIO_HOTSPOTS: HotspotItem[] = [
  {
    id: "monogram-study",
    x: 50,
    y: 35,
    title: "Personal Monogram & Study",
    code: "Note i · Studio",
    annotation:
      "A quiet space for Esewi Osarugue Sandra’s software work, datasets, and questions—shaped more like a personal notebook than a formal showcase.",
  },
  {
    id: "botanical-craft",
    x: 25,
    y: 62,
    title: "Organic Curiosity",
    code: "Note ii · Rhythm",
    annotation:
      "Good engineering grows patiently: noticing patterns in noisy data, refining small details, and letting ideas mature without rushing.",
  },
  {
    id: "orbital-systems",
    x: 76,
    y: 66,
    title: "Systems & Geometry",
    code: "Note iii · Craft",
    annotation:
      "From spaced-repetition algorithms in Synapse to Python exploration on the Volve dataset, every piece here aims to be clear and useful.",
  },
];

export const StudioDeskSvg: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const drawVariant: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (custom: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: custom * 0.16, duration: 1.9, ease: [0.22, 1, 0.36, 1] },
        opacity: { delay: custom * 0.16, duration: 0.7 },
      },
    }),
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Soft arched studio frame */}
      <div className="relative aspect-[4/4.6] bg-paper-creamy/65 border border-ink/15 rounded-t-full rounded-b-sm p-6 sm:p-8 shadow-paper-sm overflow-hidden">
        <svg
          viewBox="0 0 460 560"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full select-none"
          aria-label="Botanical and geometric ink illustration with Esewi Osarugue Sandra monogram"
        >
          {/* Inner Arch Frame */}
          <motion.path
            d="M 42 520 L 42 230 A 188 188 0 0 1 418 230 L 418 520 Z"
            stroke="rgba(41,40,32,0.18)"
            strokeWidth="1"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={0}
          />
          <motion.path
            d="M 52 510 L 52 232 A 178 178 0 0 1 408 232 L 408 510 Z"
            stroke="rgba(166,95,67,0.28)"
            strokeWidth="0.75"
            strokeDasharray="3 4"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={0.5}
          />

          {/* Soft Celestial / Compass Arcs */}
          <motion.circle
            cx="230"
            cy="225"
            r="128"
            stroke="rgba(41,40,32,0.16)"
            strokeWidth="0.9"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={1}
          />
          <motion.circle
            cx="230"
            cy="225"
            r="96"
            stroke="rgba(119,125,96,0.38)"
            strokeWidth="0.8"
            strokeDasharray="4 4"
            variants={drawVariant}
            initial="hidden"
            animate={
              prefersReduced
                ? "visible"
                : {
                    pathLength: 1,
                    opacity: 1,
                    rotate: 360,
                    transition: {
                      pathLength: { delay: 1.3 * 0.16, duration: 1.9, ease: [0.22, 1, 0.36, 1] },
                      opacity: { delay: 1.3 * 0.16, duration: 0.7 },
                      rotate: { duration: 48, repeat: Infinity, ease: "linear" },
                    },
                  }
            }
            style={{ transformOrigin: "230px 225px" }}
          />
          <motion.ellipse
            cx="230"
            cy="245"
            rx="165"
            ry="68"
            transform="rotate(-18 230 245)"
            stroke="rgba(166,95,67,0.32)"
            strokeWidth="0.85"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={1.6}
          />

          {/* Delicate Botanical Olive Sprig sweeping up the left */}
          <motion.g
            animate={
              prefersReduced
                ? undefined
                : {
                    rotate: [-0.9, 0.9, -0.9],
                  }
            }
            transition={{
              duration: 7.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "92px 475px" }}
          >
            <motion.path
              d="M 92 475 C 102 410, 125 350, 148 285 C 160 250, 168 215, 165 182"
              stroke="#777D60"
              strokeWidth="1.4"
              strokeLinecap="round"
              variants={drawVariant}
              initial="hidden"
              animate="visible"
              custom={2}
            />
            {/* Leaves along the stem */}
            {[
              "M 110 412 C 88 398, 86 376, 108 380 C 118 382, 118 400, 110 412 Z",
              "M 122 365 C 145 352, 152 332, 132 336 C 122 338, 120 352, 122 365 Z",
              "M 136 320 C 112 308, 110 286, 132 292 C 142 295, 142 308, 136 320 Z",
              "M 150 272 C 174 260, 180 240, 158 244 C 148 246, 148 260, 150 272 Z",
              "M 160 226 C 138 214, 138 194, 158 200 C 166 202, 166 215, 160 226 Z",
              "M 165 184 C 158 164, 168 150, 178 164 C 182 170, 174 180, 165 184 Z",
            ].map((d, i) => (
              <motion.path
                key={i}
                d={d}
                stroke="#777D60"
                strokeWidth="1"
                fill="rgba(119,125,96,0.12)"
                variants={drawVariant}
                initial="hidden"
                animate="visible"
                custom={2.2 + i * 0.25}
              />
            ))}
          </motion.g>

          {/* Fine Botanical Accent on Right Bottom */}
          <motion.path
            d="M 358 468 C 340 422, 326 382, 315 338"
            stroke="#A65F43"
            strokeWidth="1.1"
            strokeLinecap="round"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={2.6}
          />
          <motion.circle
            cx="315"
            cy="334"
            r="4"
            stroke="#A65F43"
            strokeWidth="1"
            fill="rgba(166,95,67,0.15)"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={2.9}
          />
          <motion.circle
            cx="336"
            cy="376"
            r="3"
            stroke="#292820"
            strokeWidth="0.9"
            fill="#FAF6EF"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={3.1}
          />

          {/* Open Journal / Geometric Horizon Line at Base */}
          <motion.path
            d="M 110 475 Q 230 458 350 475"
            stroke="rgba(41,40,32,0.35)"
            strokeWidth="0.9"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={3.2}
          />
          <motion.line
            x1="230"
            y1="82"
            x2="230"
            y2="495"
            stroke="rgba(41,40,32,0.10)"
            strokeWidth="0.8"
            strokeDasharray="3 5"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={1.2}
          />

          {/* Central Monogram Medallion (Portrait / Studio Space) */}
          <motion.circle
            cx="230"
            cy="225"
            r="56"
            fill="#FAF6EF"
            stroke="#292820"
            strokeWidth="1.1"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={1.8}
          />
          <motion.circle
            cx="230"
            cy="225"
            r="49"
            stroke="rgba(166,95,67,0.45)"
            strokeWidth="0.7"
            variants={drawVariant}
            initial="hidden"
            animate="visible"
            custom={2}
          />

          {/* Quiet Monogram Typography */}
          <text
            x="230"
            y="233"
            textAnchor="middle"
            fontFamily="var(--font-cormorant)"
            fontStyle="italic"
            fontSize="36"
            fill="#292820"
            letterSpacing="0.04em"
          >
            E.S.
          </text>
          <text
            x="230"
            y="252"
            textAnchor="middle"
            fontFamily="var(--font-cormorant)"
            fontStyle="italic"
            fontSize="10"
            fill="#757065"
          >
            studio &amp; notes
          </text>

          {/* Subtle Caption Inside Bottom of Plate */}
          <text
            x="230"
            y="496"
            textAnchor="middle"
            fontFamily="var(--font-cormorant)"
            fontStyle="italic"
            fontSize="13"
            fill="#57534A"
          >
            Personal Study · Benin City
          </text>
        </svg>

        {/* Interactive Hotspots */}
        <InteractiveHotspotOverlay
          hotspots={STUDIO_HOTSPOTS}
          activeId={selectedHotspot}
          onSelectHotspot={setSelectedHotspot}
        />
      </div>

      {/* Whisper caption underneath */}
      <p className="mt-3 text-center font-serif italic text-xs text-ink/60">
        Click the numbered notes (1–3) on the sketch to read a brief margin note.
      </p>
    </div>
  );
};
