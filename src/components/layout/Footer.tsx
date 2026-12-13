import React from "react";
import Link from "next/link";
import { PROFILE_DATA } from "@/data/profile";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-rule/70 mt-28 bg-paper-aged/20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Personal Sign-off */}
          <div className="md:col-span-6 space-y-3">
            <span className="font-serif text-2xl font-medium text-ink block">
              {PROFILE_DATA.name}
            </span>
            <p className="font-serif italic text-sm text-oxide">
              {PROFILE_DATA.field} · {PROFILE_DATA.universityFull}
            </p>
            <p className="text-sm text-ink/75 font-sans max-w-md leading-relaxed">
              {PROFILE_DATA.bio.philosophicalNote}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-serif italic text-sm text-ink/60 block">
              Pages
            </span>
            <ul className="space-y-2 text-sm font-sans text-ink/80">
              <li>
                <Link href="/" className="hover:text-oxide transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-oxide transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/notebook" className="hover:text-oxide transition-colors">
                  Notebook
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-oxide transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-oxide transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Correspondence */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-serif italic text-sm text-ink/60 block">
              Elsewhere
            </span>
            <ul className="space-y-2 text-sm font-sans text-ink/80">
              <li>
                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-oxide transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-oxide transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              {PROFILE_DATA.contact.instagram && (
                <li>
                  <a
                    href={PROFILE_DATA.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-oxide transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact" className="hover:text-oxide transition-colors">
                  Write a note →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-rule/60 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-ink/55 gap-3">
          <span>© {new Date().getFullYear()} {PROFILE_DATA.name}. Crafted with care.</span>
          <span className="font-serif italic">{PROFILE_DATA.location}</span>
        </div>
      </div>
    </footer>
  );
};
