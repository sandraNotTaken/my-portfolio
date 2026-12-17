"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHotspotOverlay, HotspotItem } from "@/components/ui/InteractiveHotspot";

const TESTING_HOTSPOTS: HotspotItem[] = [
  {
    id: "playwright-track",
    x: 41,
    y: 26,
    title: "Playwright Deterministic Track",
    code: "Track A · Scripted",
    annotation:
      "Fast, repeatable browser checks written in JavaScript & Node.js for core navigation and known selectors.",
  },
  {
    id: "passmark-track",
    x: 41,
    y: 58,
    title: "Passmark + OpenRouter AI Track",
    code: "Track B · Natural Language",
    annotation:
      "Runs natural-language browser instructions via Passmark & OpenRouter to probe interface behavior more flexibly.",
  },
  {
    id: "hoppscotch-target",
    x: 90,
    y: 39,
    title: "Hoppscotch Target & Write-Up",
    code: "Target · Observation",
    annotation:
      "Tested Hoppscotch navigation, UI behavior, and stability, and documented the results in a technical article.",
  },
];

export const WebTestingFlowSvg: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-[16/10] bg-paper-creamy/65 border border-ink/15 rounded-sm p-4 shadow-paper-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule/60 pb-2 mb-2 text-xs">
        <span className="font-serif italic text-ink/75">
          Diagram V: Hybrid Playwright and Passmark browser testing setup
        </span>
        <span className="font-serif italic text-oxide text-[11px]">Click 1–3</span>
      </div>

      <svg
        viewBox="0 0 800 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
      >
        {/* Track A */}
        <rect x="80" y="95" width="260" height="105" rx="3" fill="#FAF6EF" stroke="rgba(41,40,32,0.45)" strokeWidth="1" />
        <text x="102" y="128" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#777D60">
          Deterministic Automation
        </text>
        <text x="102" y="154" fontFamily="var(--font-cormorant)" fontSize="20" fill="#292820">
          Playwright + Node.js
        </text>
        <text x="102" y="176" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Repeatable assertions
        </text>

        {/* Track B */}
        <rect x="80" y="255" width="260" height="105" rx="3" fill="#FAF6EF" stroke="rgba(166,95,67,0.55)" strokeWidth="1" />
        <text x="102" y="288" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#A65F43">
          AI-Assisted Testing
        </text>
        <text x="102" y="314" fontFamily="var(--font-cormorant)" fontSize="20" fill="#292820">
          Passmark + OpenRouter
        </text>
        <text x="102" y="336" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Natural-language execution
        </text>

        {/* Converging paths */}
        <motion.path
          d="M 340 148 C 430 148, 430 225, 500 225"
          stroke="rgba(41,40,32,0.45)"
          strokeWidth="1.2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9 }}
        />
        <motion.path
          d="M 340 308 C 430 308, 430 225, 500 225"
          stroke="#A65F43"
          strokeWidth="1.2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />

        {/* Target App */}
        <rect x="505" y="160" width="225" height="135" rx="3" fill="#FAF6EF" stroke="rgba(41,40,32,0.55)" strokeWidth="1.2" />
        <text x="528" y="196" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#A65F43">
          System Under Test
        </text>
        <text x="528" y="224" fontFamily="var(--font-cormorant)" fontSize="22" fill="#292820">
          Hoppscotch Web UI
        </text>
        <text x="528" y="248" fontFamily="var(--font-inter)" fontSize="10" fill="#757065">
          Navigation, behavior &amp; stability
        </text>
        <text x="528" y="266" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#777D60">
          → Documented in technical article
        </text>
      </svg>

      <InteractiveHotspotOverlay
        hotspots={TESTING_HOTSPOTS}
        activeId={selectedHotspot}
        onSelectHotspot={setSelectedHotspot}
      />
    </div>
  );
};
