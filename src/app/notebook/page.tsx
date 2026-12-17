"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NOTEBOOK_ENTRIES } from "@/data/notebook";
import { TechnicalBadge } from "@/components/ui/TechnicalBadge";
import { ReservoirStrataSvg } from "@/components/scientific-illustrations/ReservoirStrataSvg";
import { SynapticLatticeSvg } from "@/components/scientific-illustrations/SynapticLatticeSvg";
import { DispatchAutomationSvg } from "@/components/scientific-illustrations/DispatchAutomationSvg";
import { Code2, ArrowUpRight, Bookmark, ChevronRight } from "lucide-react";

export default function NotebookPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>(NOTEBOOK_ENTRIES[0].slug);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const categories = [
    "ALL",
    "Applied Mathematics",
    "Data Engineering",
    "Artificial Intelligence",
  ];

  const filteredEntries = NOTEBOOK_ENTRIES.filter(
    (entry) => activeCategory === "ALL" || entry.category === activeCategory
  );

  const activeEntry =
    NOTEBOOK_ENTRIES.find((e) => e.slug === selectedSlug) || NOTEBOOK_ENTRIES[0];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <header className="border-b border-rule/70 pb-8 space-y-4">
        <span className="font-serif italic text-sm text-oxide block">
          Technical Notes
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Notebook
        </h1>
        <p className="text-sm sm:text-base text-ink/75 font-sans max-w-2xl leading-relaxed">
          Short notes written while cleaning datasets, implementing study algorithms, and working with AI APIs.
        </p>

        {/* Soft Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative font-sans text-xs px-4 py-1.5 rounded-full border transition-colors ${
                  isActive
                    ? "text-paper-archive border-ink font-medium"
                    : "bg-paper-creamy/60 text-ink/75 border-ink/15 hover:border-ink/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="notebook-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-ink -z-10"
                  />
                )}
                <span className="relative z-10">{cat === "ALL" ? "All Notes" : cat}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Split Editorial Reading View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Table of Contents */}
        <aside className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
          <div className="font-serif italic text-xs text-ink/55 pb-2 border-b border-rule/60">
            Entries ({filteredEntries.length})
          </div>
          <div className="space-y-3">
            {filteredEntries.map((entry) => {
              const isSelected = entry.slug === activeEntry.slug;
              return (
                <button
                  key={entry.slug}
                  type="button"
                  onClick={() => setSelectedSlug(entry.slug)}
                  className={`w-full text-left p-4 border transition-all rounded-sm ${
                    isSelected
                      ? "bg-paper-creamy border-oxide/50 shadow-paper-sm"
                      : "bg-paper-creamy/35 border-ink/10 hover:bg-paper-creamy/70"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-serif italic mb-1.5">
                    <span className={isSelected ? "text-oxide" : "text-ink/55"}>
                      {entry.entryNo}
                    </span>
                    <span className="text-ink/50">{entry.readTime}</span>
                  </div>
                  <h2 className="font-serif text-lg text-ink font-medium leading-snug mb-1.5">
                    {entry.title}
                  </h2>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-sans text-[11px] text-olive">
                      {entry.category}
                    </span>
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? "text-oxide translate-x-1" : "text-ink/30"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Editorial Essay Body */}
        <article className="lg:col-span-8 bg-paper-creamy/75 border border-ink/12 rounded-sm p-6 sm:p-10 lg:p-12 shadow-paper-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEntry.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
          <header className="border-b border-rule/70 pb-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <TechnicalBadge variant="olive" size="md">
                {activeEntry.category}
              </TechnicalBadge>
              <div className="flex items-center gap-2.5 font-serif italic text-xs text-ink/55">
                <span>{activeEntry.entryNo}</span>
                <span>·</span>
                <span>{activeEntry.date}</span>
                <span>·</span>
                <span>{activeEntry.readTime}</span>
              </div>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal leading-tight">
              {activeEntry.title}
            </h2>
            <p className="font-serif text-lg sm:text-xl text-oxide italic">
              {activeEntry.subtitle}
            </p>

            <div className="bg-paper-aged/25 border-l-2 border-ink/40 pl-4 py-2.5 font-sans text-sm text-ink/75 leading-relaxed">
              {activeEntry.abstract}
            </div>
          </header>

          {/* Interactive Sketch linked to the essay */}
          <div className="space-y-2">
            {activeEntry.relatedProjectSlug === "synapse-learning-platform" && (
              <SynapticLatticeSvg />
            )}
            {activeEntry.relatedProjectSlug === "volve-production-data-analyzer" && (
              <ReservoirStrataSvg />
            )}
            {activeEntry.relatedProjectSlug === "sandydesk-automation" && (
              <DispatchAutomationSvg />
            )}
          </div>

          {/* Essay Sections */}
          <div className="space-y-10">
            {activeEntry.content.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                <h3 className="font-serif text-2xl text-ink font-medium border-b border-rule/50 pb-2">
                  {sec.heading}
                </h3>

                <div className="space-y-3">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-sm sm:text-base text-ink/80 font-sans leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>

                {sec.annotation && (
                  <aside className="bg-paper-aged/25 border-l-2 border-oxide/60 px-4 py-3 rounded-r-sm flex items-start gap-2.5 text-xs font-sans text-ink/80">
                    <Bookmark className="w-3.5 h-3.5 text-oxide shrink-0 mt-0.5" />
                    <div>
                      <span className="font-serif italic text-oxide block mb-0.5">
                        Margin note
                      </span>
                      <span>{sec.annotation}</span>
                    </div>
                  </aside>
                )}

                {sec.codeSnippet && (
                  <div className="my-6 border border-ink/15 bg-[#2E2C24] text-[#F3EBDD] rounded-sm overflow-hidden shadow-paper-sm">
                    <div className="flex items-center justify-between px-4 py-2 bg-[#25231C] border-b border-white/10 text-[11px] font-sans text-paper-aged">
                      <span className="flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-oxide-border" />
                        <span>{sec.codeSnippet.caption}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase text-olive-border">
                        {sec.codeSnippet.language}
                      </span>
                    </div>
                    <pre className="p-4 overflow-x-auto font-mono text-xs leading-relaxed">
                      <code>{sec.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>

          <footer className="border-t border-rule/70 pt-6 mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {activeEntry.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-sans text-[11px] px-2.5 py-0.5 bg-paper-aged/40 text-ink/70 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href={`/projects/${activeEntry.relatedProjectSlug}`}
              className="inline-flex items-center gap-1.5 font-sans text-xs text-oxide hover:underline font-medium"
            >
              <span>View related project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </footer>
            </motion.div>
          </AnimatePresence>
        </article>
      </div>
    </div>
  );
}
