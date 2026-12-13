"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Search } from "lucide-react";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { label: "All Works", value: "ALL" },
    { label: "Studies & Hackathons", value: "Active Investigation" },
    { label: "Building", value: "In Development" },
    { label: "Prototype", value: "Prototype & Architecture" },
  ];

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesFilter =
      activeFilter === "ALL" || p.statusBadge === activeFilter;
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brief.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.technologies.some((t) =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <header className="border-b border-rule/70 pb-8 space-y-3">
        <span className="font-serif italic text-sm text-oxide block">
          Selected Work
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Projects &amp; Studies
        </h1>
        <p className="text-sm sm:text-base text-ink/75 font-sans max-w-2xl leading-relaxed">
          A small collection of software projects, data explorations, and early AI experiments—written up with honest notes on what works today and what is still evolving.
        </p>
      </header>

      {/* Calm Filter & Search Row */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveFilter(cat.value)}
              className={`font-sans text-xs px-4 py-1.5 rounded-full border transition-all ${
                activeFilter === cat.value
                  ? "bg-ink text-paper-archive border-ink font-medium"
                  : "bg-paper-creamy/60 text-ink/75 border-ink/15 hover:border-ink/40"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-ink/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by topic or tool..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search projects"
            className="w-full pl-9 pr-3 py-2 bg-paper-creamy/60 border border-ink/15 font-sans text-xs text-ink placeholder:text-ink/45 focus:outline-none focus:border-oxide rounded-sm"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-ink/20 bg-paper-creamy/40 rounded-sm p-8">
          <p className="font-serif text-2xl text-ink">Nothing matched that filter.</p>
          <p className="font-sans text-xs text-ink/60 mt-1.5">
            Try clearing your search or selecting &ldquo;All Works&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
