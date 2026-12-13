import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, GitBranch, Globe, FileText, Lock, CheckCircle2, Clock, CircleDashed, ImageIcon } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { TechnicalBadge } from "@/components/ui/TechnicalBadge";
import { ReservoirStrataSvg } from "@/components/scientific-illustrations/ReservoirStrataSvg";
import { SynapticLatticeSvg } from "@/components/scientific-illustrations/SynapticLatticeSvg";
import { DispatchAutomationSvg } from "@/components/scientific-illustrations/DispatchAutomationSvg";
import { IntentXFlowSvg } from "@/components/scientific-illustrations/IntentXFlowSvg";
import { WebTestingFlowSvg } from "@/components/scientific-illustrations/WebTestingFlowSvg";
import { ScrollReveal, MarginaliaNote } from "@/components/ui/MotionPrimitives";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const renderIllustration = () => {
    switch (project.slug) {
      case "volve-production-data-analyzer":
        return <ReservoirStrataSvg />;
      case "synapse-learning-platform":
        return <SynapticLatticeSvg />;
      case "sandydesk-automation":
        return <DispatchAutomationSvg />;
      case "intentx-x-intent-engine":
        return <IntentXFlowSvg />;
      case "ai-automated-web-testing-suite":
        return <WebTestingFlowSvg />;
      default:
        return null;
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16">
      {/* Breadcrumb */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-sans text-xs text-ink/65 hover:text-oxide transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Story Header */}
      <header className="border-b border-rule/70 pb-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-serif italic text-sm text-oxide">
            {project.categoryLabel} · {project.domain}
          </span>
          <TechnicalBadge
            variant={
              project.statusBadge === "Active Investigation"
                ? "olive"
                : project.statusBadge === "In Development"
                ? "oxide"
                : "paper"
            }
            size="md"
          >
            {project.statusLabel}
          </TechnicalBadge>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-[1.1]">
          {project.title}
        </h1>
        <p className="font-serif text-xl sm:text-2xl text-ink/70 italic font-normal">
          {project.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 pt-3 text-xs font-sans text-ink/65">
          <span>
            <strong className="font-medium text-ink">Role:</strong> {project.role}
          </span>
          <span>
            <strong className="font-medium text-ink">Timeline:</strong> {project.timeline}
          </span>
        </div>

        {/* Project Links & Visibility */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-paper-creamy/80 border border-ink/15 hover:border-oxide font-sans text-xs text-ink rounded-sm transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5 text-oxide" />
              <span>GitHub Repository</span>
              <ExternalLink className="w-3 h-3 text-ink/40" />
            </a>
          )}
          {project.links.visibilityNote && (
            <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-paper-aged/40 border border-ink/12 font-sans text-xs text-ink/70 rounded-sm">
              <Lock className="w-3.5 h-3.5 text-ink/55" />
              <span>{project.links.visibilityNote}</span>
            </span>
          )}
          {project.links.liveDemo && (
            <a
              href={project.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-paper-creamy/80 border border-ink/15 hover:border-oxide font-sans text-xs text-ink rounded-sm transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-olive" />
              <span>Deployed Application</span>
              <ExternalLink className="w-3 h-3 text-ink/40" />
            </a>
          )}
          {project.links.article && (
            <a
              href={project.links.article}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-paper-creamy/80 border border-ink/15 hover:border-oxide font-sans text-xs text-ink rounded-sm transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-oxide" />
              <span>Technical Article</span>
              <ExternalLink className="w-3 h-3 text-ink/40" />
            </a>
          )}
        </div>
      </header>

      {/* Overview & Summary */}
      <section className="space-y-5">
        <p className="font-serif text-xl sm:text-2xl text-ink leading-relaxed">
          {project.brief}
        </p>
        <p className="text-sm text-ink/75 font-sans leading-relaxed bg-paper-creamy/60 border-l-2 border-oxide/70 pl-4 py-2">
          {project.statusSummary}
        </p>
      </section>

      {/* Story: The Problem & Why It Matters */}
      <ScrollReveal>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-rule/70 pt-10">
          <div className="space-y-3">
            <span className="font-serif italic text-sm text-oxide block">
              Starting question
            </span>
            <h2 className="font-serif text-2xl text-ink font-medium">
              The problem I wanted to understand
            </h2>
            <p className="text-sm text-ink/80 font-sans leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="space-y-3">
            <span className="font-serif italic text-sm text-olive block">
              Personal motivation
            </span>
            <h2 className="font-serif text-2xl text-ink font-medium">
              Why I chose to build it
            </h2>
            <p className="text-sm text-ink/80 font-sans leading-relaxed">
              {project.motivation}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* How It Works + Interactive Sketch */}
      <ScrollReveal>
        <section className="border-t border-rule/70 pt-10 space-y-6">
          <div className="space-y-2">
            <span className="font-serif italic text-sm text-oxide block">
              How it fits together
            </span>
            <h2 className="font-serif text-3xl text-ink font-normal">
              System Flow &amp; Interactive Sketch
            </h2>
            <p className="text-sm text-ink/75 font-sans leading-relaxed max-w-2xl">
              {project.architecture.summary}
            </p>
          </div>

          <div className="space-y-4">
            {renderIllustration()}
            <MarginaliaNote
              code="Reading this sketch"
              title="Explore the parts"
              summary="Click any numbered point (1–3) on the illustration above for a short note."
              details="Press Escape or click a circle again to close its note. Each piece distinguishes working code from prototypes and planned ideas."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {project.architecture.components.map((comp) => (
              <div
                key={comp.name}
                className="bg-paper-creamy/60 p-5 border border-ink/12 rounded-sm space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg text-ink font-medium">
                    {comp.name}
                  </h3>
                  <TechnicalBadge
                    variant={
                      comp.status === "Working"
                        ? "olive"
                        : comp.status === "Prototype"
                        ? "oxide"
                        : "outline"
                    }
                  >
                    {comp.status}
                  </TechnicalBadge>
                </div>
                <p className="text-xs text-ink/75 font-sans leading-relaxed">
                  {comp.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Screenshots & Visual Captures */}
      <ScrollReveal>
        <section className="border-t border-rule/70 pt-10 space-y-4">
          <span className="font-serif italic text-sm text-oxide block">
            Visual evidence
          </span>
          <h2 className="font-serif text-3xl text-ink font-normal">
            Screenshots &amp; Captures
          </h2>
          {project.screenshots && project.screenshots.length > 0 ? (
            <>
              <p className="text-sm text-ink/70 font-sans max-w-2xl">
                Captured directly from the working {project.title} interface.
              </p>
              <div
                className={`grid grid-cols-1 ${
                  project.screenshots.length > 1 ? "md:grid-cols-2" : ""
                } gap-6 pt-2`}
              >
                {project.screenshots.map((shot, idx) => (
                  <figure
                    key={idx}
                    className={`bg-paper-creamy/65 border border-ink/15 rounded-sm p-3 sm:p-4 space-y-3 shadow-paper-sm ${
                      project.screenshots &&
                      project.screenshots.length === 3 &&
                      idx === 0
                        ? "md:col-span-2"
                        : ""
                    }`}
                  >
                    <div className="overflow-hidden rounded-sm border border-ink/15 bg-paper-creamy">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={1024}
                        height={520}
                        sizes="(max-width: 768px) 100vw, 800px"
                        className="w-full h-auto block"
                      />
                    </div>
                    <figcaption className="font-serif italic text-xs text-ink/70 pt-1">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-ink/70 font-sans max-w-2xl">
                Space reserved for genuine interface captures and charts as this project grows—no mock screenshots are placed here.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {[1, 2].map((slot) => (
                  <figure
                    key={slot}
                    className="aspect-[16/10] border border-dashed border-ink/20 bg-paper-creamy/45 rounded-sm p-6 flex flex-col items-center justify-center text-center space-y-2"
                  >
                    <ImageIcon className="w-5 h-5 text-ink/35" aria-hidden="true" />
                    <figcaption className="font-serif italic text-sm text-oxide">
                      Capture {slot} [Editable Screenshot Placeholder]
                    </figcaption>
                    <p className="font-sans text-xs text-ink/55 max-w-xs leading-relaxed">
                      Add a real screenshot or plot for {project.title} under{" "}
                      <code className="font-mono text-[10px]">public/projects/{project.slug}/</code>.
                    </p>
                  </figure>
                ))}
              </div>
            </>
          )}
        </section>
      </ScrollReveal>

      {/* Tools Used */}
      <ScrollReveal>
        <section className="border-t border-rule/70 pt-10 space-y-4">
          <span className="font-serif italic text-sm text-oxide block">
            Stack
          </span>
          <h2 className="font-serif text-3xl text-ink font-normal">
            Tools &amp; Technologies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {project.technologies.map((t) => (
              <div
                key={t.name}
                className="bg-paper-creamy/55 border border-ink/10 p-4 rounded-sm flex items-baseline justify-between gap-4"
              >
                <span className="font-mono text-xs text-ink font-medium shrink-0">
                  {t.name}
                </span>
                <span className="text-xs font-sans text-ink/65 text-right">
                  {t.role}
                </span>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Choices & Lessons */}
      <ScrollReveal>
        <section className="border-t border-rule/70 pt-10 space-y-6">
          <div className="space-y-1">
            <span className="font-serif italic text-sm text-olive block">
              Reflections
            </span>
            <h2 className="font-serif text-3xl text-ink font-normal">
              Choices &amp; Lessons Along the Way
            </h2>
          </div>

          <div className="space-y-4">
            {project.technicalDecisions.map((td, idx) => (
              <div
                key={idx}
                className="bg-paper-creamy/60 border border-ink/12 p-6 rounded-sm space-y-3"
              >
                <h3 className="font-serif text-xl text-ink font-medium">
                  {td.decision}
                </h3>
                <p className="text-sm text-ink/80 font-sans leading-relaxed">
                  {td.rationale}
                </p>
                <p className="text-xs text-ink/65 font-sans italic border-t border-rule/50 pt-2.5">
                  Trade-off: {td.tradeoffs}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {project.challengesAndLessons.map((item, idx) => (
              <div
                key={idx}
                className="border-l border-oxide/50 pl-4 py-1 space-y-1.5"
              >
                <p className="text-sm font-medium text-ink font-sans">
                  {item.challenge}
                </p>
                <p className="text-xs text-ink/75 font-sans leading-relaxed">
                  {item.lesson}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Honest Current Status & Next Steps */}
      <ScrollReveal>
        <section className="border-t border-rule/70 pt-10 space-y-6">
          <div className="space-y-1">
            <span className="font-serif italic text-sm text-oxide block">
              Current state
            </span>
            <h2 className="font-serif text-3xl text-ink font-normal">
              Where Things Stand Today
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-paper-creamy/60 border border-olive-border/50 p-5 rounded-sm space-y-3">
              <div className="flex items-center gap-2 font-sans text-xs text-olive font-medium border-b border-rule/50 pb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Working</span>
              </div>
              <ul className="space-y-2 text-xs font-sans text-ink/80 leading-relaxed">
                {project.implementationStatus.working.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-paper-creamy/60 border border-oxide-border/50 p-5 rounded-sm space-y-3">
              <div className="flex items-center gap-2 font-sans text-xs text-oxide font-medium border-b border-rule/50 pb-2">
                <Clock className="w-4 h-4" />
                <span>In Progress</span>
              </div>
              <ul className="space-y-2 text-xs font-sans text-ink/80 leading-relaxed">
                {project.implementationStatus.prototypes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-paper-creamy/60 border border-ink/15 p-5 rounded-sm space-y-3">
              <div className="flex items-center gap-2 font-sans text-xs text-ink/65 font-medium border-b border-rule/50 pb-2">
                <CircleDashed className="w-4 h-4" />
                <span>Planned Next</span>
              </div>
              <ul className="space-y-2 text-xs font-sans text-ink/80 leading-relaxed">
                {project.implementationStatus.planned.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <h3 className="font-serif text-xl text-ink font-medium">
              Future improvements
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-sm font-sans text-ink/75">
              {project.futureImprovements.map((imp, idx) => (
                <li key={idx}>{imp}</li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      {/* Gentle Footer Navigation */}
      <div className="border-t border-rule/70 pt-8 flex items-center justify-between text-xs font-sans">
        <Link href="/projects" className="text-ink/70 hover:text-oxide flex items-center gap-1.5">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All projects</span>
        </Link>
        <Link href="/contact" className="text-oxide hover:underline">
          Ask me about this project →
        </Link>
      </div>
    </article>
  );
}
