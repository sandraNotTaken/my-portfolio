"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHotspotOverlay, HotspotItem } from "@/components/ui/InteractiveHotspot";

const SYNAPSE_HOTSPOTS: HotspotItem[] = [
  {
    id: "initial-decay",
    x: 24,
    y: 58,
    title: "Without Review",
    code: "Curve A · Forgetting",
    annotation:
      "Without review, newly learned material drops off quickly in the first few days.",
  },
  {
    id: "reinforce-node-1",
    x: 42,
    y: 28,
    title: "Timely Recall (Day 1 → Day 6)",
    code: "Curve B · First Return",
    annotation:
      "Revisiting a card right before it disappears resets memory strength and stretches the next gap out to six days.",
  },
  {
    id: "expanded-interval",
    x: 82,
    y: 35,
    title: "Growing Intervals",
    code: "Curve C · Stability",
    annotation:
      "Each confident recall multiplies the waiting period by the card’s Easiness Factor, keeping study sessions light.",
  },
];

export const SynapticLatticeSvg: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-[16/10] bg-paper-creamy/65 border border-ink/15 rounded-sm p-4 shadow-paper-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule/60 pb-2 mb-2 text-xs">
        <span className="font-serif italic text-ink/75">
          Diagram II: How SM-2 intervals slow down forgetting over time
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
          <pattern id="synapseGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <line x1="0" y1="40" x2="40" y2="40" stroke="rgba(41,40,32,0.05)" strokeWidth="0.5" />
            <line x1="40" y1="0" x2="40" y2="40" stroke="rgba(41,40,32,0.05)" strokeWidth="0.5" />
          </pattern>
        </defs>

        <rect width="800" height="480" fill="url(#synapseGrid)" />

        {/* Axes */}
        <line x1="80" y1="400" x2="740" y2="400" stroke="rgba(41,40,32,0.45)" strokeWidth="1.2" />
        <line x1="80" y1="80" x2="80" y2="400" stroke="rgba(41,40,32,0.45)" strokeWidth="1.2" />

        <text x="80" y="64" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="15" fill="#292820">
          Memory Retention
        </text>
        <text x="645" y="428" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="15" fill="#292820">
          Days Elapsed
        </text>

        {/* Y Axis percentage notches */}
        {[
          { label: "100%", y: 110 },
          { label: "50%", y: 255 },
          { label: "0%", y: 400 },
        ].map((notch, idx) => (
          <g key={idx}>
            <line x1="74" y1={notch.y} x2="80" y2={notch.y} stroke="rgba(41,40,32,0.45)" strokeWidth="1" />
            <text x="42" y={notch.y + 4} fontFamily="var(--font-ibm-mono)" fontSize="10" fill="#757065">
              {notch.label}
            </text>
          </g>
        ))}

        {/* Unreinforced decay curve */}
        <motion.path
          d="M 80 110 Q 110 320 280 375"
          stroke="#A65F43"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.5 }}
        />
        <text x="150" y="348" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#A65F43">
          Natural forgetting without review
        </text>

        {/* Day 1 */}
        <line x1="150" y1="110" x2="150" y2="400" stroke="rgba(119,125,96,0.45)" strokeWidth="0.8" strokeDasharray="3 3" />
        <text x="138" y="420" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#777D60">
          Day 1
        </text>
        <motion.path
          d="M 150 110 Q 200 240 330 310"
          stroke="#292820"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.6, delay: 0.25 }}
        />

        {/* Day 6 */}
        <line x1="330" y1="110" x2="330" y2="400" stroke="rgba(119,125,96,0.45)" strokeWidth="0.8" strokeDasharray="3 3" />
        <text x="318" y="420" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#777D60">
          Day 6
        </text>
        <motion.path
          d="M 330 110 Q 420 180 580 230"
          stroke="#292820"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.6, delay: 0.5 }}
        />

        {/* Day 21 */}
        <line x1="580" y1="110" x2="580" y2="400" stroke="rgba(119,125,96,0.45)" strokeWidth="0.8" strokeDasharray="3 3" />
        <text x="565" y="420" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#777D60">
          Day 21
        </text>
        <motion.path
          d="M 580 110 Q 660 140 740 165"
          stroke="#292820"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.6, delay: 0.75 }}
        />

        {/* Gentle Note Box */}
        <rect x="440" y="74" width="285" height="58" rx="2" fill="#FAF6EF" stroke="rgba(41,40,32,0.22)" strokeWidth="0.9" />
        <text x="456" y="96" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="14" fill="#292820">
          SM-2 Interval Rule
        </text>
        <text x="456" y="116" fontFamily="var(--font-ibm-mono)" fontSize="9.5" fill="#A65F43">
          EF′ = EF + (0.1 − (5 − q)(0.08 + (5 − q)0.02))
        </text>
      </svg>

      <InteractiveHotspotOverlay
        hotspots={SYNAPSE_HOTSPOTS}
        activeId={selectedHotspot}
        onSelectHotspot={setSelectedHotspot}
      />
    </div>
  );
};
