"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export interface HotspotItem {
  id: string;
  x: number;
  y: number;
  title: string;
  code: string;
  annotation: string;
  status?: string;
}

interface InteractiveHotspotProps {
  hotspots: HotspotItem[];
  activeId?: string | null;
  onSelectHotspot?: (id: string | null) => void;
}

export const InteractiveHotspotOverlay: React.FC<InteractiveHotspotProps> = ({
  hotspots,
  activeId: externalActiveId,
  onSelectHotspot,
}) => {
  const [internalActiveId, setInternalActiveId] = useState<string | null>(null);

  const activeId = externalActiveId !== undefined ? externalActiveId : internalActiveId;
  const setActive = React.useCallback(
    (id: string | null) => {
      if (onSelectHotspot) onSelectHotspot(id);
      else setInternalActiveId(id);
    },
    [onSelectHotspot]
  );

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeId) {
        setActive(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId, setActive]);

  const activeHotspot = hotspots.find((h) => h.id === activeId);

  return (
    <>
      {hotspots.map((spot, idx) => {
        const isSelected = spot.id === activeId;
        return (
          <div
            key={spot.id}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <button
              type="button"
              onClick={() => setActive(isSelected ? null : spot.id)}
              aria-label={`Inspect ${spot.title}`}
              aria-expanded={isSelected}
              className={`group relative flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-oxide ${
                isSelected
                  ? "bg-oxide text-paper-creamy ring-2 ring-oxide/30 scale-110"
                  : "bg-paper-creamy/95 border border-ink/30 text-ink hover:border-oxide hover:text-oxide hover:scale-105 shadow-paper-sm"
              }`}
            >
              <span className="font-serif italic text-xs font-medium">{idx + 1}</span>
              {!isSelected && (
                <span className="absolute inset-0 rounded-full border border-oxide/25 animate-ping opacity-25 pointer-events-none" />
              )}
            </button>
          </div>
        );
      })}

      <AnimatePresence>
        {activeHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-30 bg-paper-creamy/95 backdrop-blur-md border border-ink/20 rounded-sm p-4 shadow-paper-md"
          >
            <div className="flex items-start justify-between gap-2 border-b border-rule/70 pb-2 mb-2">
              <div>
                <span className="font-serif italic text-[11px] text-oxide block">
                  {activeHotspot.code}
                </span>
                <h4 className="font-serif font-medium text-ink text-base leading-snug">
                  {activeHotspot.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close annotation"
                className="text-ink/50 hover:text-ink p-1 rounded-sm hover:bg-paper-aged/40 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-ink/80 font-sans leading-relaxed">
              {activeHotspot.annotation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
