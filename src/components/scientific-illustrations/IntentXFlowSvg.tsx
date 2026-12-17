"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHotspotOverlay, HotspotItem } from "@/components/ui/InteractiveHotspot";

const INTENTX_HOTSPOTS: HotspotItem[] = [
  {
    id: "goal-input",
    x: 20,
    y: 39,
    title: "Plain-Language Goal",
    code: "Step 1 · Next.js UI",
    annotation:
      "Users write what they want to achieve in everyday English rather than filling out raw contract fields.",
  },
  {
    id: "gemini-parse",
    x: 50,
    y: 39,
    title: "Gemini Intent Parsing",
    code: "Step 2 · Gemini API",
    annotation:
      "Extracts structured action parameters and target contract functions from the user's goal.",
  },
  {
    id: "xlayer-contract",
    x: 80,
    y: 39,
    title: "Hardhat on X Layer",
    code: "Step 3 · On-Chain",
    annotation:
      "Maps verified intent parameters to smart-contract actions deployed and tested with Hardhat on X Layer.",
  },
];

export const IntentXFlowSvg: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-[16/10] bg-paper-creamy/65 border border-ink/15 rounded-sm p-4 shadow-paper-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule/60 pb-2 mb-2 text-xs">
        <span className="font-serif italic text-ink/75">
          Diagram IV: IntentX natural-language to X Layer contract flow
        </span>
        <span className="font-serif italic text-oxide text-[11px]">Click 1–3</span>
      </div>

      <svg
        viewBox="0 0 800 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
      >
        <circle cx="400" cy="230" r="175" stroke="rgba(41,40,32,0.08)" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="400" cy="230" r="115" stroke="rgba(166,95,67,0.14)" strokeWidth="0.8" />

        {/* Node 1 */}
        <rect x="65" y="165" width="185" height="120" rx="3" fill="#FAF6EF" stroke="rgba(41,40,32,0.45)" strokeWidth="1" />
        <text x="85" y="198" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#A65F43">
          Natural Language
        </text>
        <text x="85" y="224" fontFamily="var(--font-cormorant)" fontSize="20" fill="#292820">
          User Goal
        </text>
        <text x="85" y="248" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Next.js interface
        </text>

        <motion.line
          x1="250"
          y1="225"
          x2="305"
          y2="225"
          stroke="rgba(41,40,32,0.5)"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        />

        {/* Node 2 */}
        <rect x="308" y="165" width="185" height="120" rx="3" fill="#FAF6EF" stroke="rgba(41,40,32,0.55)" strokeWidth="1.2" />
        <text x="328" y="198" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#777D60">
          Intent Parser
        </text>
        <text x="328" y="224" fontFamily="var(--font-cormorant)" fontSize="20" fill="#292820">
          Gemini API
        </text>
        <text x="328" y="248" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Maps goal → parameters
        </text>

        <motion.line
          x1="493"
          y1="225"
          x2="548"
          y2="225"
          stroke="#777D60"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        />

        {/* Node 3 */}
        <rect x="550" y="165" width="185" height="120" rx="3" fill="#FAF6EF" stroke="rgba(166,95,67,0.65)" strokeWidth="1.1" />
        <text x="570" y="198" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#A65F43">
          Smart Contracts
        </text>
        <text x="570" y="224" fontFamily="var(--font-cormorant)" fontSize="20" fill="#292820">
          Hardhat · X Layer
        </text>
        <text x="570" y="248" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          On-chain execution
        </text>

        <text x="400" y="365" textAnchor="middle" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="14" fill="#57534A">
          BuildX AI Season Hackathon (2026) · Technical Lead
        </text>
      </svg>

      <InteractiveHotspotOverlay
        hotspots={INTENTX_HOTSPOTS}
        activeId={selectedHotspot}
        onSelectHotspot={setSelectedHotspot}
      />
    </div>
  );
};
