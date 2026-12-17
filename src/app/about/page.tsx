"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PROFILE_DATA } from "@/data/profile";
import { TechnicalBadge } from "@/components/ui/TechnicalBadge";
import { ScrollReveal, HeroStagger, HeroItem } from "@/components/ui/MotionPrimitives";
import { GraduationCap, Briefcase, Award, Users, Compass, ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  const [activeSkillCat, setActiveSkillCat] = useState<string>(
    PROFILE_DATA.skills[0].category
  );
  const prefersReduced = useReducedMotion();

  const selectedCategoryData =
    PROFILE_DATA.skills.find((c) => c.category === activeSkillCat) ||
    PROFILE_DATA.skills[0];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-20">
      {/* Header with Personal Portrait / Monogram Space */}
      <header className="border-b border-rule/70 pb-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <HeroStagger className="md:col-span-8 space-y-4">
          <HeroItem>
            <span className="font-serif italic text-sm text-oxide block">
              About Me
            </span>
          </HeroItem>
          <HeroItem className="space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
              {PROFILE_DATA.fullName}
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-ink/75 italic">
              {PROFILE_DATA.degree} · {PROFILE_DATA.universityFull} ({PROFILE_DATA.university})
            </p>
          </HeroItem>
          <HeroItem>
            <p className="text-sm sm:text-base text-ink/75 font-sans leading-relaxed max-w-2xl">
              {PROFILE_DATA.bio.summary}
            </p>
          </HeroItem>
          <HeroItem>
            <p className="text-sm text-oxide font-sans leading-relaxed max-w-2xl">
              {PROFILE_DATA.seekingNote}
            </p>
          </HeroItem>
        </HeroStagger>

        {/* Soft Arched Monogram Medallion */}
        <div className="md:col-span-4 flex justify-center md:justify-end">
          <motion.figure
            initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReduced ? undefined : { y: -4 }}
            className="w-52 h-64 bg-paper-creamy/75 border border-ink/15 rounded-t-full rounded-b-sm p-5 flex flex-col items-center justify-center text-center shadow-paper-sm space-y-2 transition-shadow hover:shadow-paper-md"
          >
            <div className="relative w-24 h-24 rounded-full border border-oxide/40 bg-paper-archive flex items-center justify-center">
              <motion.svg
                viewBox="0 0 112 112"
                fill="none"
                aria-hidden="true"
                className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none"
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="56"
                  cy="56"
                  r="52"
                  stroke="rgba(119,125,96,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </motion.svg>
              <span className="font-serif italic text-3xl text-ink">E.S.</span>
            </div>
            <figcaption className="font-serif italic text-xs text-ink/60 pt-2 leading-relaxed">
              Esewi Sandra
              <span className="block font-sans not-italic text-[10px] text-ink/45">
                Computer Engineering · UNIBEN
              </span>
            </figcaption>
          </motion.figure>
        </div>
      </header>

      {/* Personal Note / Philosophy */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <span className="font-serif italic text-sm text-oxide block mb-1">
            Perspective
          </span>
          <h2 className="font-serif text-3xl text-ink font-normal">
            How I like to build
          </h2>
        </div>

        <div className="lg:col-span-8 bg-paper-creamy/65 border border-ink/12 rounded-sm p-6 sm:p-8 space-y-4">
          <p className="font-serif text-xl text-ink leading-relaxed italic">
            &ldquo;{PROFILE_DATA.bio.philosophicalNote}&rdquo;
          </p>
          <div className="pt-3 border-t border-rule/60 flex flex-wrap gap-2">
            {PROFILE_DATA.interests.map((interest) => (
              <span
                key={interest.title}
                className="font-sans text-xs px-3 py-1 bg-paper-aged/40 text-ink/80 rounded-full"
              >
                {interest.title}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="border-t border-rule/70 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-1.5">
          <span className="font-serif italic text-sm text-olive block">
            Education
          </span>
          <h2 className="font-serif text-3xl text-ink font-normal">
            Academic Studies
          </h2>
          <p className="text-xs font-sans text-ink/60">
            Final-year Computer Engineering at UNIBEN.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-6">
          {PROFILE_DATA.education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-6 border-l border-oxide/60 bg-paper-creamy/60 p-6 border border-ink/12 rounded-sm"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="absolute -left-[6px] top-7 w-3 h-3 rounded-full bg-paper-archive border-2 border-oxide"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-serif italic text-sm text-oxide">
                  {edu.period}
                </span>
              </div>

              <h3 className="font-serif text-2xl text-ink font-medium flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-oxide" />
                <span>{edu.institution}</span>
              </h3>
              <p className="font-sans text-xs text-ink/75 mt-1">
                {edu.degree} · {edu.faculty} · {edu.status}
              </p>

              <div className="mt-4 pt-4 border-t border-rule/60">
                <span className="font-serif italic text-xs text-ink/60 block mb-2">
                  Areas of study
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {edu.focusAreas.map((area, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2 text-xs font-sans text-ink/80">
                      <span className="text-olive">·</span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <ScrollReveal>
        <section className="border-t border-rule/70 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-1.5">
            <span className="font-serif italic text-sm text-oxide block">
              Experience
            </span>
            <h2 className="font-serif text-3xl text-ink font-normal">
              Practical Training
            </h2>
            <p className="text-xs font-sans text-ink/60">
              Industrial training and hands-on ICT support.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            {PROFILE_DATA.experience.map((exp, idx) => (
              <div
                key={idx}
                className="bg-paper-creamy/65 border border-ink/12 rounded-sm p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif italic text-xs text-oxide">
                    {exp.period}
                  </span>
                  <span className="font-sans text-xs text-ink/60">
                    {exp.location}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-ink font-medium flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-oxide shrink-0" />
                  <span>{exp.role}</span>
                </h3>
                <p className="font-sans text-xs text-ink/75">
                  {exp.organization}
                </p>
                <ul className="pt-2 border-t border-rule/60 space-y-2 text-sm font-sans text-ink/80 leading-relaxed">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5">
                      <span className="text-olive">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Interactive Skills Explorer */}
      <section className="border-t border-rule/70 pt-12 space-y-8">
        <div className="space-y-1">
          <span className="font-serif italic text-sm text-oxide block">
            Practice &amp; Tools
          </span>
          <h2 className="font-serif text-3xl text-ink font-normal">
            Skills I Work With
          </h2>
          <p className="text-xs font-sans text-ink/65">
            Pick a category to see the tools I use across my projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {PROFILE_DATA.skills.map((cat) => {
              const isSelected = cat.category === activeSkillCat;
              return (
                <button
                  key={cat.category}
                  type="button"
                  onClick={() => setActiveSkillCat(cat.category)}
                  className={`w-full text-left p-4 border transition-all rounded-sm flex items-center justify-between ${
                    isSelected
                      ? "bg-ink text-paper-archive border-ink shadow-paper-sm"
                      : "bg-paper-creamy/55 text-ink border-ink/12 hover:bg-paper-creamy"
                  }`}
                >
                  <div>
                    <span
                      className={`font-serif italic text-xs block mb-0.5 ${
                        isSelected ? "text-oxide-border" : "text-oxide"
                      }`}
                    >
                      {cat.subtitle}
                    </span>
                    <span className="font-serif text-lg font-medium">
                      {cat.category}
                    </span>
                  </div>
                  <span className="font-sans text-xs opacity-60">
                    {cat.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-paper-creamy/75 border border-ink/12 rounded-sm p-6 sm:p-8 shadow-paper-sm min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategoryData.category}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="border-b border-rule/60 pb-3">
                  <span className="font-serif italic text-xs text-oxide block">
                    {selectedCategoryData.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl text-ink font-medium">
                    {selectedCategoryData.category}
                  </h3>
                  <p className="text-xs text-ink/70 font-sans mt-1">
                    {selectedCategoryData.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {selectedCategoryData.skills.map((sk) => (
                    <div
                      key={sk.name}
                      className="bg-paper-archive/60 border border-ink/10 p-3.5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                    >
                      <span className="font-mono text-xs font-medium text-ink">
                        {sk.name}
                      </span>
                      <span className="text-xs text-ink/65 font-sans">
                        {sk.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Leadership & Training */}
      <ScrollReveal>
        <section className="border-t border-rule/70 pt-12 space-y-6">
          <div className="space-y-1">
            <span className="font-serif italic text-sm text-olive block">
              Community &amp; Study
            </span>
            <h2 className="font-serif text-3xl text-ink font-normal">
              Leadership &amp; Training
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROFILE_DATA.leadershipAndTraining.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                transition={{ duration: 0.2 }}
                className="bg-paper-creamy/65 border border-ink/12 p-6 space-y-2 rounded-sm transition-shadow hover:shadow-paper-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-serif text-xl text-ink font-medium">
                    {item.kind === "Leadership" ? (
                      <Users className="w-4 h-4 text-oxide shrink-0" />
                    ) : (
                      <Award className="w-4 h-4 text-olive shrink-0" />
                    )}
                    <span>{item.title}</span>
                  </div>
                  <TechnicalBadge variant={item.kind === "Leadership" ? "oxide" : "olive"}>
                    {item.kind}
                  </TechnicalBadge>
                </div>
                <p className="text-sm text-ink/75 font-sans">
                  {item.organization}
                </p>
                {item.period && (
                  <p className="font-serif italic text-xs text-ink/60">
                    {item.period}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Current Learning Focus */}
      <section className="bg-paper-creamy/65 border border-ink/12 rounded-sm p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 font-serif italic text-sm text-oxide">
            <Compass className="w-4 h-4" />
            <span>Currently learning</span>
          </div>
          <h3 className="font-serif text-2xl text-ink font-normal">
            Backend engineering, automated testing, and applied AI
          </h3>
          <p className="text-sm text-ink/75 font-sans leading-relaxed">
            Right now I am finishing Synapse&apos;s study features, working on Google sign-in, and continuing my exploration of the Volve dataset and automated browser testing.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-5 py-3 bg-ink text-paper-archive hover:bg-oxide font-sans text-sm transition-colors rounded-sm shrink-0"
        >
          <span>Say hello</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
