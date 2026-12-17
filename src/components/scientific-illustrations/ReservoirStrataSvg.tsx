"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHotspotOverlay, HotspotItem } from "@/components/ui/InteractiveHotspot";

const VOLVE_HOTSPOTS: HotspotItem[] = [
  {
    id: "choke-valve",
    x: 32,
    y: 22,
    title: "Surface Choke Valve",
    code: "Surface · Flow Control",
    annotation:
      "Controls how much oil and gas leaves the well each day. In the Volve logs, choke opening percentage strongly shapes downstream pressure.",
  },
  {
    id: "downhole-gauge",
    x: 58,
    y: 65,
    title: "Downhole Pressure Gauge",
    code: "Borehole · Telemetry",
    annotation:
      "Records pressure and temperature inside the well casing, which helps separate flowing days from shut-in periods.",
  },
  {
    id: "reservoir-sand",
    x: 82,
    y: 82,
    title: "Hugin Sandstone Layer",
    code: "Subsurface · Reservoir",
    annotation:
      "The porous rock formation roughly three kilometers below the North Sea where multiphase oil, gas, and water flow begins.",
  },
];

export const ReservoirStrataSvg: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-[16/10] bg-paper-creamy/65 border border-ink/15 rounded-sm p-4 shadow-paper-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule/60 pb-2 mb-2 text-xs">
        <span className="font-serif italic text-ink/75">
          Diagram I: Subsea well path and sensor points in the Volve field
        </span>
        <span className="font-serif italic text-oxide text-[11px]">Click 1–3</span>
      </div>

      <svg
        viewBox="0 0 800 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
      >
        <defs>
          <pattern id="strataSand" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="0.7" fill="rgba(117,112,101,0.5)" />
            <circle cx="12" cy="12" r="0.7" fill="rgba(117,112,101,0.5)" />
          </pattern>
          <pattern id="strataShale" width="20" height="8" patternUnits="userSpaceOnUse">
            <line x1="0" y1="4" x2="20" y2="4" stroke="rgba(41,40,32,0.10)" strokeWidth="0.8" />
          </pattern>
          <pattern id="strataReservoir" width="14" height="14" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="14" y2="14" stroke="rgba(166,95,67,0.18)" strokeWidth="0.8" />
            <line x1="14" y1="0" x2="0" y2="14" stroke="rgba(166,95,67,0.18)" strokeWidth="0.8" />
          </pattern>
        </defs>

        {/* Overburden Layer */}
        <rect x="0" y="80" width="800" height="90" fill="url(#strataShale)" />
        <line x1="0" y1="170" x2="800" y2="170" stroke="rgba(41,40,32,0.22)" strokeWidth="0.8" strokeDasharray="6 4" />
        <text x="24" y="118" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="14" fill="#57534A">
          Upper Shale &amp; Clay Overburden
        </text>

        {/* Chalk Layer */}
        <rect x="0" y="170" width="800" height="120" fill="url(#strataSand)" opacity="0.7" />
        <line x1="0" y1="290" x2="800" y2="290" stroke="rgba(41,40,32,0.22)" strokeWidth="0.8" strokeDasharray="4 3" />
        <text x="24" y="218" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="14" fill="#57534A">
          Cretaceous Chalk Strata
        </text>

        {/* Hugin Reservoir */}
        <path
          d="M 0 350 Q 200 320 400 340 T 800 310 L 800 480 L 0 480 Z"
          fill="url(#strataReservoir)"
        />
        <path
          d="M 0 350 Q 200 320 400 340 T 800 310"
          stroke="#A65F43"
          strokeWidth="1.2"
        />
        <text x="24" y="384" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="15" fill="#A65F43">
          Hugin Sandstone Reservoir (~3,050 m)
        </text>

        {/* Sea Surface */}
        <line x1="0" y1="42" x2="800" y2="42" stroke="#777D60" strokeWidth="1" />
        <text x="24" y="32" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="13" fill="#777D60">
          Sea Level
        </text>

        {/* Wellhead */}
        <rect x="225" y="27" width="50" height="28" rx="2" stroke="#292820" strokeWidth="1.1" fill="#FAF6EF" />
        <text x="250" y="45" textAnchor="middle" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#292820">
          Wellhead
        </text>

        {/* Borehole Path */}
        <motion.path
          d="M 250 55 L 250 180 C 250 250, 320 300, 480 340 L 680 430"
          stroke="#292820"
          strokeWidth="2.2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <path
          d="M 250 55 L 250 180 C 250 250, 320 300, 480 340 L 680 430"
          stroke="#A65F43"
          strokeWidth="0.9"
          strokeDasharray="4 3"
          fill="none"
        />

        {/* Sensor Nodes */}
        <circle cx="250" cy="95" r="4.5" fill="#292820" />
        <text x="264" y="99" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#57534A">
          Surface pressure gauge
        </text>

        <circle cx="460" cy="325" r="4.5" fill="#A65F43" />
        <text x="474" y="329" fontFamily="var(--font-cormorant)" fontStyle="italic" fontSize="12" fill="#A65F43">
          Downhole sensor
        </text>
      </svg>

      <InteractiveHotspotOverlay
        hotspots={VOLVE_HOTSPOTS}
        activeId={selectedHotspot}
        onSelectHotspot={setSelectedHotspot}
      />
    </div>
  );
};
