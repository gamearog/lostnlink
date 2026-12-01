"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export function RotatingScrollIndicator() {
  return (
    <a
      href="#marquee"
      aria-label="Scroll down to explore LostLink"
      data-cursor="inspect"
      data-cursor-label="SCROLL"
      className="group relative inline-flex h-[144px] w-[144px] shrink-0 items-center justify-center rounded-full"
    >
      <svg
        width="144"
        height="144"
        viewBox="0 0 144 144"
        className="animate-spin-12s h-[144px] w-[144px]"
        aria-hidden="true"
      >
        <defs>
          <path
            id="lostlink-scroll-circle"
            d="M 72, 72 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
          />
        </defs>
        <text
          fill="#000000"
          className="font-mono-tech font-bold uppercase"
          style={{ fontSize: "9px", letterSpacing: "0.18em" }}
        >
          <textPath href="#lostlink-scroll-circle" startOffset="0%">
            SCROLL DOWN • SCROLL DOWN •{" "}
          </textPath>
        </text>
      </svg>

      {/* Static Center Down Arrow */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-black bg-black text-white transition-transform duration-200 group-hover:scale-110">
          <ArrowDown className="h-5 w-5" strokeWidth={2.25} />
        </span>
      </span>
    </a>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#FF4D00] px-4 pb-8 pt-24 text-black sm:px-6 sm:pt-28 lg:px-8"
    >
      {/* 1 & 2. Black Geometric Structural Elements */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
        className="pointer-events-none absolute inset-x-0 top-20 h-[2px] origin-left bg-black/20"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
        className="pointer-events-none absolute right-6 top-24 hidden h-24 w-24 border-2 border-black/25 lg:block"
      />

      {/* 3. Bold Masked Wordmark Strip */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between pt-4">
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="font-mono-tech flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-black"
          >
            <span className="inline-block h-2.5 w-2.5 bg-black" />
            <span>LOSTLINK // RECOVERY PROTOCOL v2.0</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="hidden items-center gap-3 sm:flex"
        >
          <Link
            href="/app/report-lost"
            className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-black px-4 py-1.5 font-mono-tech text-xs font-bold uppercase text-white hover:bg-white hover:text-black"
          >
            <span>REPORT LOST</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/app/report-found"
            className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-4 py-1.5 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
          >
            <span>REPORT FOUND</span>
          </Link>
        </motion.div>
      </div>

      {/* 4. Oversized Asymmetric Display Typography (~16vw desktop) */}
      <div className="mx-auto my-auto w-full max-w-[1440px] py-8 sm:py-10">
        <h1 className="font-display select-none text-[clamp(3.75rem,15.5vw,15.2rem)] leading-[0.84] tracking-[-0.045em] text-black">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
            >
              LOST
            </motion.span>
          </span>
          <span className="block overflow-hidden sm:pl-[8vw]">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.68, delay: 0.34, ease: [0.23, 1, 0.32, 1] }}
            >
              IS NOT
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="inline-block bg-black px-3 py-1 text-[#FF4D00] sm:px-5"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.72, delay: 0.44, ease: [0.23, 1, 0.32, 1] }}
            >
              FOREVER.
            </motion.span>
          </span>
        </h1>

        {/* Mobile Quick CTAs */}
        <div className="mt-6 flex flex-wrap gap-3 sm:hidden">
          <Link
            href="/app/report-lost"
            className="btn-press rounded-full border-2 border-black bg-black px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-white"
          >
            REPORT LOST
          </Link>
          <Link
            href="/app/report-found"
            className="btn-press rounded-full border-2 border-black bg-white px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-black"
          >
            REPORT FOUND
          </Link>
        </div>
      </div>

      {/* 5 & 7. 2px Black Divider + Metadata Row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.62, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto w-full max-w-[1440px]"
      >
        <div className="h-[2px] w-full bg-black" />
        <div className="mt-5 grid items-center gap-6 md:grid-cols-3">
          <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-black">
            THE FUTURE OF LOST &amp; FOUND
          </div>

          <div className="flex justify-start md:justify-center">
            <RotatingScrollIndicator />
          </div>

          <div className="font-mono-tech text-xs font-bold uppercase leading-relaxed tracking-wider text-black md:text-right">
            AI-POWERED OBJECT DISCOVERY AND RECOVERY PLATFORM.
          </div>
        </div>
      </motion.div>
    </section>
  );
}
