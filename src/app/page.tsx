import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { NOTEBOOK_ENTRIES } from "@/data/notebook";
import { StudioDeskSvg } from "@/components/scientific-illustrations/StudioDeskSvg";
import { ProjectCard } from "@/components/ui/ProjectCard";
import {
  ScrollReveal,
  ParallaxLayer,
  MarginaliaNote,
  HeroStagger,
  HeroItem,
  InkRule,
} from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pt-10 sm:pb-20 space-y-24 sm:space-y-28">
      {/* =========================================================================
          HERO: Calm Personal Introduction & Botanical Studio Plate
      ========================================================================= */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <HeroStagger className="lg:col-span-6 space-y-6 lg:pt-6">
            <HeroItem>
              <p className="font-serif italic text-base text-oxide">
                Computer Engineering · University of Benin
              </p>
            </HeroItem>

            <HeroItem className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal tracking-tight text-ink leading-[1.06]">
                {PROFILE_DATA.fullName}
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-ink/75 italic font-normal leading-snug">
                {PROFILE_DATA.bio.heroStatement}
              </p>
            </HeroItem>

            <HeroItem>
              <p className="text-base text-ink/75 font-sans leading-relaxed max-w-xl">
                {PROFILE_DATA.bio.summary}
              </p>
            </HeroItem>

            {/* Quiet Calls to Action */}
            <HeroItem className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-paper-archive hover:bg-oxide font-sans text-sm transition-colors shadow-paper-sm rounded-sm focus:outline-none focus:ring-2 focus:ring-oxide"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/notebook"
                className="inline-flex items-center gap-1.5 text-sm font-sans text-ink/80 hover:text-oxide border-b border-ink/25 hover:border-oxide pb-0.5 transition-colors"
              >
                <span>Read the Notebook</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-sans text-ink/70 hover:text-oxide pb-0.5 transition-colors"
              >
                <span>About Me</span>
              </Link>
            </HeroItem>

            <HeroItem className="pt-3 max-w-lg">
              <MarginaliaNote
                code="A quiet note"
                title="What lives in this space"
                summary="Works in progress, honest experiments, and notes along the way."
                details="Rather than polishing away what is unfinished, I keep this portfolio like an open studio journal—showing what works today, what is still being explored, and the questions behind each build."
              />
            </HeroItem>
          </HeroStagger>

          {/* Right Column: Soft Personal Monogram & Botanical Ink Sketch */}
          <div className="lg:col-span-6">
            <ParallaxLayer offset={12}>
              <StudioDeskSvg />
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SELECTED PROJECTS
      ========================================================================= */}
      <ScrollReveal>
        <InkRule className="mb-10" />
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-serif italic text-sm text-oxide block">
                Selected Work
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
                Projects &amp; Ongoing Studies
              </h2>
              <p className="text-sm text-ink/65 font-sans max-w-xl">
                Software, datasets, and prototypes I am actively building and learning from.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-sans text-oxide hover:text-oxide-hover border-b border-oxide/40 pb-0.5 self-start sm:self-auto"
            >
              <span>View all projects ({PROJECTS.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* =========================================================================
          CURIOSITIES & INTERESTS
      ========================================================================= */}
      <ScrollReveal>
        <InkRule className="mb-10" />
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-serif italic text-sm text-olive block">
              Curiosities
            </span>
            <h2 className="font-serif text-3xl text-ink font-normal">
              What draws my attention
            </h2>
            <p className="text-sm text-ink/70 font-sans leading-relaxed">
              The areas I keep returning to across my Computer Engineering studies at UNIBEN and personal projects.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-rule/60">
            {PROFILE_DATA.interests.map((interest, idx) => (
              <div
                key={interest.title}
                className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-5"
              >
                <span className="font-serif italic text-sm text-oxide w-6 shrink-0">
                  {["i.", "ii.", "iii.", "iv.", "v."][idx] ?? `${idx + 1}.`}
                </span>
                <div className="space-y-0.5">
                  <h3 className="font-serif text-xl text-ink font-medium">
                    {interest.title}
                  </h3>
                  <p className="text-sm text-ink/70 font-sans">
                    {interest.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* =========================================================================
          FROM THE NOTEBOOK
      ========================================================================= */}
      <ScrollReveal>
        <InkRule className="mb-10" />
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-serif italic text-sm text-oxide block">
                Writing &amp; Reflections
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
                From the Notebook
              </h2>
              <p className="text-sm text-ink/65 font-sans">
                Short essays on algorithms, data hygiene, and designing calmer software.
              </p>
            </div>
            <Link
              href="/notebook"
              className="inline-flex items-center gap-1 text-sm font-sans text-oxide hover:text-oxide-hover border-b border-oxide/40 pb-0.5 self-start sm:self-auto"
            >
              <span>Open notebook</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {NOTEBOOK_ENTRIES.map((entry) => (
              <article
                key={entry.slug}
                className="bg-paper-creamy/55 border border-ink/12 hover:border-oxide/40 rounded-sm p-7 flex flex-col justify-between transition-colors shadow-paper-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-serif italic text-ink/55">
                    <span className="text-oxide">{entry.entryNo}</span>
                    <span>{entry.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug hover:text-oxide transition-colors">
                    <Link href="/notebook">{entry.title}</Link>
                  </h3>
                  <p className="text-sm text-ink/75 font-sans leading-relaxed line-clamp-3">
                    {entry.abstract}
                  </p>
                </div>

                <div className="pt-5 border-t border-rule/60 mt-6 flex items-center justify-between text-xs font-sans text-ink/55">
                  <span>{entry.date}</span>
                  <Link
                    href="/notebook"
                    className="text-oxide hover:underline inline-flex items-center gap-1 font-medium"
                  >
                    Read essay <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* =========================================================================
          ABOUT & CONTACT INVITATION
      ========================================================================= */}
      <ScrollReveal>
        <InkRule className="mb-12" />
        <section>
          <div className="bg-paper-creamy/55 border border-ink/12 rounded-sm p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="font-serif italic text-sm text-olive block">
                Background &amp; Conversation
              </span>
              <h2 className="font-serif text-3xl text-ink font-normal">
                Learning in Benin City, open to thoughtful work
              </h2>
              <p className="text-sm sm:text-base text-ink/75 font-sans leading-relaxed">
                Currently studying Computer Engineering at the University of Benin (UNIBEN). If you would like to exchange ideas, collaborate on a project, or talk about opportunities, I would love to hear from you.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-ink text-paper-archive hover:bg-oxide font-sans text-sm transition-colors rounded-sm"
              >
                <span>Read my profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-paper-archive text-ink border border-ink/20 hover:border-oxide font-sans text-sm transition-colors rounded-sm"
              >
                <span>Say hello</span>
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
