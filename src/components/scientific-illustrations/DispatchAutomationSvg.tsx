"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHotspotOverlay, HotspotItem } from "@/components/ui/InteractiveHotspot";

const SANDY_HOTSPOTS: HotspotItem[] = [
  {
    id: "gemini-intent",
    x: 53,
    y: 31,
    title: "Understanding Intent with Gemini",
    code: "Step 2 · Language",
    annotation:
      "Reads incoming customer messages and extracts structured fields like service type, urgency, and contact info.",
  },
  {
    id: "pydantic-guardrail",
    x: 71,
    y: 57,
    title: "Checking Shapes in Python",
    code: "Step 3 · Validation",
    annotation:
      "Verifies every extracted field against strict Python types before any follow-up action is allowed to run.",
  },
  {
    id: "places-api",
    x: 94,
    y: 63,
    title: "Google Maps Places Lookup",
    code: "Step 4 · Real Data",
    annotation:
      "Queries real local business listings, addresses, and opening hours directly from Google Maps rather than relying on model memory.",
  },
];

export const DispatchAutomationSvg: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-[16/10] bg-paper-creamy/65 border border-ink/15 rounded-sm p-4 shadow-paper-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule/60 pb-2 mb-2 text-xs">
        <span className="font-serif italic text-ink/75">
          Diagram III: Separating intent parsing from factual lookups
        </span>
        <span className="font-serif italic text-oxide text-[11px]">Click 1–3</span>
      </div>

      <svg
        viewBox="0 0 800 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
      >
        <defs>
          <pattern id="dotPattern" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.6" fill="rgba(41,40,32,0.10)" />
          </pattern>
        </defs>

        <rect width="800" height="480" fill="url(#dotPattern)" />

        {/* Step 1: Visitor Message */}
        <rect x="40" y="140" width="160" height="100" rx="3" fill="#FAF6EF" stroke="rgba(41,40,32,0.4)" strokeWidth="1" />
        <text x="58" y="172" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#A65F43">
          Step 1
        </text>
        <text x="58" y="195" fontFamily="var(--font-cormorant)" fontSize="18" fill="#292820">
          Visitor Message
        </text>
        <text x="58" y="216" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Natural text inquiry
        </text>

        <line x1="200" y1="190" x2="250" y2="190" stroke="rgba(41,40,32,0.5)" strokeWidth="1.2" />
        <polygon points="250,186 258,190 250,194" fill="rgba(41,40,32,0.5)" />

        {/* Step 2: Gemini Reasoning */}
        <rect x="260" y="130" width="170" height="120" rx="3" fill="#FAF6EF" stroke="rgba(41,40,32,0.55)" strokeWidth="1.2" />
        <text x="278" y="162" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#777D60">
          Step 2
        </text>
        <text x="278" y="186" fontFamily="var(--font-cormorant)" fontSize="19" fill="#292820">
          Gemini API
        </text>
        <text x="278" y="208" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Extracts intent &amp; fields
        </text>
        <text x="278" y="224" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Structured JSON output
        </text>

        <motion.line
          x1="430"
          y1="190"
          x2="475"
          y2="190"
          stroke="rgba(41,40,32,0.5)"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        />
        <polygon points="475,186 483,190 475,194" fill="rgba(41,40,32,0.5)" />

        {/* Step 3: Validation */}
        <motion.rect
          x="485"
          y="140"
          width="160"
          height="100"
          rx="3"
          fill="#FAF6EF"
          stroke="rgba(41,40,32,0.4)"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        />
        <text x="503" y="172" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#A65F43">
          Step 3
        </text>
        <text x="503" y="195" fontFamily="var(--font-cormorant)" fontSize="18" fill="#292820">
          Python Check
        </text>
        <text x="503" y="216" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Validates schema shape
        </text>

        {/* Branch Down: Places API */}
        <motion.path
          d="M 565 240 L 565 340 L 610 340"
          stroke="#777D60"
          strokeWidth="1.3"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.55 }}
        />
        <polygon points="610,336 618,340 610,344" fill="#777D60" />

        {/* Step 4: Places API */}
        <rect x="620" y="295" width="150" height="90" rx="3" fill="#FAF6EF" stroke="rgba(41,40,32,0.4)" strokeWidth="1" />
        <text x="634" y="325" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#777D60">
          Step 4
        </text>
        <text x="634" y="346" fontFamily="var(--font-cormorant)" fontSize="17" fill="#292820">
          Places API
        </text>
        <text x="634" y="366" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Real business lookup
        </text>

        {/* Planned Receptionist UI */}
        <rect x="620" y="90" width="150" height="80" rx="3" fill="none" stroke="rgba(41,40,32,0.3)" strokeWidth="1" strokeDasharray="4 4" />
        <text x="634" y="116" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#A65F43">
          Planned
        </text>
        <text x="634" y="138" fontFamily="var(--font-cormorant)" fontSize="16" fill="#757065">
          Live Chat &amp; Voice
        </text>
        <text x="634" y="156" fontFamily="var(--font-inter)" fontSize="9.5" fill="#9C968A">
          End-to-end interface
        </text>

        {/* Soft bottom note */}
        <text x="40" y="425" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="14" fill="#57534A">
          Note: Steps 1–4 run today as modular Python scripts; the live receptionist interface is still being built.
        </text>
      </svg>

      <InteractiveHotspotOverlay
        hotspots={SANDY_HOTSPOTS}
        activeId={selectedHotspot}
        onSelectHotspot={setSelectedHotspot}
      />
    </div>
  );
};
