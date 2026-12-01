"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail, Menu, Terminal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BrandMark } from "@/components/BrandMark";

const NAV_LINKS = [
  { href: "#hero", label: "HOME" },
  { href: "#how-it-works", label: "HOW IT WORKS" },
  { href: "#ai-matching", label: "AI MATCHING" },
  { href: "/app/report-lost", label: "REPORT LOST" },
  { href: "/app/report-found", label: "REPORT FOUND" },
];

export function LandingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
        {/* LEFT: Bold Black Typography Logo on Crisp Orange/Black Plate */}
        <Link
          href="/"
          className="btn-press inline-flex items-center border-2 border-black bg-[#FF4D00] px-3.5 py-2"
        >
          <BrandMark />
        </Link>

        {/* CENTER: Floating Black Pill Navigation */}
        <nav
          aria-label="Primary landing navigation"
          className="hidden items-center gap-1 rounded-full border-2 border-black bg-black px-2 py-1.5 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-mono-tech rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white transition-[background-color,color,transform] duration-200 hover:translate-x-0.5 hover:bg-white hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* RIGHT: Social Icons & Workspace Action */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center border-2 border-black bg-white sm:flex">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LostLink GitHub"
              className="flex h-9 w-9 items-center justify-center border-r-2 border-black text-black transition-colors duration-150 hover:bg-black hover:text-white"
            >
              <Terminal className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href="#ai-matching"
              aria-label="LostLink Matching Engine"
              className="flex h-9 w-9 items-center justify-center border-r-2 border-black text-black transition-colors duration-150 hover:bg-black hover:text-white"
            >
              <Globe className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href="mailto:custody@lostlink.org"
              aria-label="Email LostLink"
              className="flex h-9 w-9 items-center justify-center text-black transition-colors duration-150 hover:bg-black hover:text-white"
            >
              <Mail className="h-4 w-4" strokeWidth={2} />
            </a>
          </div>

          <Link
            href="/app"
            data-cursor="inspect"
            data-cursor-label="OPEN"
            className="btn-press hidden items-center gap-1.5 rounded-full border-2 border-black bg-black px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black sm:inline-flex"
          >
            <span>APP</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="btn-press inline-flex h-10 w-10 items-center justify-center border-2 border-black bg-black text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={2.25} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2.25} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Compact Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 8 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mt-2 border-2 border-black bg-black p-4 text-white lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono-tech flex items-center justify-between border-b border-white/20 px-2 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF4D00]" />
                </Link>
              ))}
              <Link
                href="/app"
                onClick={() => setMobileOpen(false)}
                className="btn-press mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF4D00] px-5 py-3 font-mono-tech text-xs font-bold uppercase tracking-wider text-black"
              >
                <span>OPEN WORKSPACE</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
