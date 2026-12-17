"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ReadingProgressBar } from "@/components/ui/MotionPrimitives";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/notebook", label: "Notebook" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-paper-archive/85 backdrop-blur-md border-b border-rule/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Calm Personal Identity */}
          <Link
            href="/"
            className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-oxide rounded-sm"
          >
            <span className="font-serif text-2xl sm:text-[1.7rem] font-medium tracking-tight text-ink group-hover:text-oxide transition-colors">
              Esewi Sandra
            </span>
            <span className="font-serif italic text-xs text-ink/60">
              Computer Engineering · Benin City
            </span>
          </Link>

          {/* Desktop Navigation — quiet, unboxed editorial links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1.5 text-sm font-sans transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-oxide rounded-sm",
                    isActive
                      ? "text-oxide font-medium"
                      : "text-ink/70 hover:text-ink"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-oxide/80 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm text-ink/80 hover:text-oxide hover:bg-paper-aged/40 transition-colors focus:outline-none focus:ring-2 focus:ring-oxide"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile Navigation"
            className="md:hidden overflow-hidden border-t border-rule/70 bg-paper-creamy/95 backdrop-blur-md px-6 py-5 space-y-1 shadow-paper-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 rounded-sm font-serif text-lg transition-colors",
                    isActive
                      ? "text-oxide italic bg-paper-aged/40"
                      : "text-ink/80 hover:text-ink hover:bg-paper-aged/25"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-oxide" />}
                </Link>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <ReadingProgressBar />
      </div>
    </header>
  );
};
