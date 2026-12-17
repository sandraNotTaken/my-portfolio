"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import { TechnicalBadge } from "@/components/ui/TechnicalBadge";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
  index = 0,
}) => {
  const getBadgeVariant = (badge: Project["statusBadge"]) => {
    switch (badge) {
      case "Active Investigation":
        return "olive";
      case "In Development":
        return "oxide";
      case "Prototype & Architecture":
        return "paper";
      default:
        return "outline";
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={`group relative bg-paper-creamy/65 hover:bg-paper-creamy border border-ink/12 hover:border-oxide/45 rounded-sm p-7 sm:p-8 transition-colors duration-300 shadow-paper-sm hover:shadow-paper-md flex flex-col justify-between ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div>
        {/* Gentle Category & Status Row */}
        <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-rule/60">
          <span className="font-serif italic text-xs text-oxide">
            {project.categoryLabel}
          </span>
          <TechnicalBadge variant={getBadgeVariant(project.statusBadge)}>
            {project.statusLabel}
          </TechnicalBadge>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-1.5 mb-4">
          <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-ink group-hover:text-oxide transition-colors leading-snug">
            <Link href={`/projects/${project.slug}`} className="focus:outline-none focus:underline">
              {project.title}
            </Link>
          </h3>
          <p className="font-serif italic text-sm text-ink/65">
            {project.subtitle}
          </p>
        </div>

        {/* Brief Narrative */}
        <p className="text-sm text-ink/75 font-sans leading-relaxed mb-6">
          {project.brief}
        </p>
      </div>

      {/* Tools & Read Story Link */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech.name}
              className="font-mono text-[11px] px-2 py-0.5 bg-paper-aged/45 text-ink/75 rounded-sm"
            >
              {tech.name}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-rule/60 flex items-center justify-between">
          <span className="font-serif italic text-xs text-ink/55">
            {project.role}
          </span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-ink/85 group-hover:text-oxide transition-colors"
          >
            <span>View project</span>
            <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
