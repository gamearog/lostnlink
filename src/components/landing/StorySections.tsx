"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Mail,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { computeMatchBreakdown } from "@/lib/matching";
import type { ItemReport } from "@/lib/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* SECTION 8 – KINETIC MARQUEE (-2deg SKEW)                                  */
/* -------------------------------------------------------------------------- */
export function MarqueeSection() {
  const row1 = "LOST SOMETHING? FIND IT WITH LOSTLINK.   ";
  const row2 = "REPORT. MATCH. VERIFY. RECOVER.   ";

  return (
    <section
      id="marquee"
      aria-label="LostLink kinetic marquee"
      className="relative overflow-x-clip bg-[#FF4D00] py-10 sm:py-14"
    >
      <div className="-mx-6 -skew-y-2 border-y-2 border-black bg-black py-8 sm:py-12">
        {/* ROW 1: Orange #FF4D00, Archivo Black, ~10vw */}
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-marquee-left flex shrink-0 items-center">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={`r1a-${i}`}
                className="font-display pr-8 text-[clamp(2.75rem,10vw,9.5rem)] leading-[0.88] tracking-[-0.04em] text-[#FF4D00]"
              >
                {row1}
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="animate-marquee-left flex shrink-0 items-center"
          >
            {[0, 1, 2, 3].map((i) => (
              <span
                key={`r1b-${i}`}
                className="font-display pr-8 text-[clamp(2.75rem,10vw,9.5rem)] leading-[0.88] tracking-[-0.04em] text-[#FF4D00]"
              >
                {row1}
              </span>
            ))}
          </div>
        </div>

        {/* ROW 2: White 80% opacity, Reverse Scroll */}
        <div className="mt-4 flex overflow-hidden whitespace-nowrap border-t-2 border-white/20 pt-4 sm:mt-6 sm:pt-6">
          <div className="animate-marquee-right flex shrink-0 items-center">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={`r2a-${i}`}
                className="font-display pr-8 text-[clamp(1.75rem,5.5vw,5rem)] leading-[0.9] tracking-[-0.035em] text-white/80"
              >
                {row2}
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="animate-marquee-right flex shrink-0 items-center"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={`r2b-${i}`}
                className="font-display pr-8 text-[clamp(1.75rem,5.5vw,5rem)] leading-[0.9] tracking-[-0.035em] text-white/80"
              >
                {row2}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 9 – PROBLEM STORY SECTION                                          */
/* -------------------------------------------------------------------------- */
export function ProblemSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ko-problem-line", {
        yPercent: 105,
        duration: 0.7,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el,
          start: "top 72%",
          once: true,
        },
      });

      gsap.fromTo(
        ".ko-mask-frame",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 65%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t-2 border-black bg-black px-4 py-24 text-white sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          {/* Oversized Editorial Headline */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech mb-6 text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              00 // THE DISCONNECTION PROBLEM
            </p>
            <h2 className="font-display text-[clamp(2.8rem,8.5vw,7.25rem)] leading-[0.86] tracking-[-0.04em] text-white">
              {[
                "EVERY DAY,",
                "SOMEWHERE,",
                "SOMETHING",
                "GETS LOST.",
              ].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span
                    className={cn(
                      "ko-problem-line block",
                      i === 3 ? "text-[#FF4D00]" : "text-white"
                    )}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div className="border-l-2 border-[#FF4D00] pl-5 lg:col-span-5">
            <p className="text-base leading-relaxed text-white/85 sm:text-lg">
              Belongings rarely vanish permanently—they get trapped across
              disconnected lost-and-found desks, handwritten logbooks, buried
              group chats, and unsearchable storage bins.
            </p>
            <p className="font-mono-tech mt-4 text-xs uppercase tracking-wider text-white/60">
              WITHOUT SHARED VISUAL &amp; SEMANTIC MEMORY, TWO REPORTS OF THE
              SAME OBJECT NEVER INTERSECT.
            </p>
          </div>
        </div>

        {/* Asymmetric Sharp Rectangular Graphic/Photo Story Frames */}
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="ko-mask-frame relative border-2 border-white bg-black p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b-2 border-white/20 pb-3">
              <span className="font-mono-tech text-xs font-bold uppercase text-[#FF4D00]">
                EVIDENCE FRAME A // TRANSIT CONCOURSE
              </span>
              <span className="font-mono-tech text-xs text-white/60">
                UNINDEXED BIN #14
              </span>
            </div>
            <div className="mt-6 grid items-center gap-6 sm:grid-cols-2">
              <svg
                viewBox="0 0 320 220"
                className="w-full border-2 border-white/25 bg-[#0D0D0D]"
                aria-label="Illustration of unclaimed backpack in storage bin"
              >
                <rect x="24" y="24" width="272" height="172" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2" />
                <path d="M132 54 C132 34, 188 34, 188 54" fill="none" stroke="#FFFFFF" strokeWidth="8" />
                <rect x="98" y="56" width="124" height="130" fill="#FFFFFF" />
                <rect x="114" y="114" width="92" height="58" fill="#000000" />
                <rect x="196" y="106" width="16" height="38" fill="#FF4D00" />
                <line x1="20" y1="196" x2="300" y2="196" stroke="#FF4D00" strokeWidth="3" />
              </svg>
              <div>
                <p className="font-display text-2xl text-white">
                  92% OF DESK LOGS LACK VISUAL TAGS.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Finders describe items differently than owners remember them.
                  A “black technical pack” logged at Gate B becomes invisible to
                  someone searching for a “Peak Design bag with a red tag”.
                </p>
              </div>
            </div>
          </div>

          <div className="ko-mask-frame flex flex-col justify-between border-2 border-[#FF4D00] bg-[#FF4D00] p-6 text-black lg:col-span-5">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <span className="font-mono-tech text-xs font-bold uppercase">
                EVIDENCE FRAME B // TIME DECAY
              </span>
              <span className="font-mono-tech text-xs font-bold">48 HRS</span>
            </div>
            <div className="my-8">
              <p className="font-display text-4xl leading-[0.88] sm:text-5xl">
                SILENCE COMPOUNDS LOSS.
              </p>
            </div>
            <p className="font-mono-tech text-xs font-bold uppercase leading-relaxed">
              LOSTLINK REPLACES SILOS WITH REAL-TIME VISUAL, SEMANTIC &amp;
              SPATIOTEMPORAL INDEXING.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 10 – HOW LOSTLINK WORKS (01 - 05)                                  */
/* -------------------------------------------------------------------------- */
const STEPS_DATA = [
  {
    num: "01",
    title: "REPORT LOST",
    detail:
      "Log item name, category, colour, optional brand, reference photo, last-seen coordinates, and private clues.",
  },
  {
    num: "02",
    title: "REPORT FOUND",
    detail:
      "Custodians or finders capture a photo, visible traits, and secure handover desk without exposing private data.",
  },
  {
    num: "03",
    title: "AI MATCHING",
    detail:
      "Visual color-contour vectors, semantic text matching, and location-time proximity surface high-alignment pairs.",
  },
  {
    num: "04",
    title: "VERIFY OWNERSHIP",
    detail:
      "Claimants answer private verification challenges—hidden engravings, pass suffixes, or interior contents.",
  },
  {
    num: "05",
    title: "RECOVER ITEM",
    detail:
      "Schedule custodian handover, confirm physical ID check, and close the loop with verified recovery status.",
  },
];

export function HowItWorksSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ko-how-row", {
        x: -36,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 72%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="border-t-2 border-black bg-white px-4 py-24 text-black sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b-2 border-black pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              RECOVERY ARCHITECTURE
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,6vw,5.25rem)] text-black">
              HOW LOSTLINK WORKS.
            </h2>
          </div>
          <Link
            href="/app/report-lost"
            className="btn-press inline-flex w-fit items-center gap-2 rounded-full border-2 border-black bg-black px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-white hover:bg-[#FF4D00] hover:text-black"
          >
            <span>FILE A REPORT</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y-2 divide-black border-b-2 border-black">
          {STEPS_DATA.map((step) => (
            <div
              key={step.num}
              className="ko-how-row group grid items-center gap-4 py-7 transition-colors duration-150 hover:bg-[#FF4D00] sm:px-4 md:grid-cols-12"
            >
              <div className="flex items-center gap-4 md:col-span-5">
                <span className="font-mono-tech text-2xl font-bold tabular-nums text-[#FF4D00] transition-colors group-hover:text-black sm:text-3xl">
                  {step.num}
                </span>
                <span className="font-mono-tech text-xl font-bold text-black/40 group-hover:text-black">
                  —
                </span>
                <h3 className="font-display text-2xl text-black sm:text-3xl">
                  {step.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-black/80 group-hover:text-black md:col-span-6">
                {step.detail}
              </p>

              <div className="flex justify-end md:col-span-1">
                <ArrowRight
                  className="h-6 w-6 text-black transition-transform duration-200 group-hover:translate-x-2"
                  strokeWidth={2.25}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 11 – BRUTALIST SERVICE LIST                                        */
/* -------------------------------------------------------------------------- */
const SERVICES = [
  {
    idx: "01",
    title: "VISUAL OBJECT RECOGNITION",
    meta: "12-BIN HISTOGRAM // 4X4 CONTOUR GRID",
    href: "/app/matches",
  },
  {
    idx: "02",
    title: "SEMANTIC DESCRIPTION MATCHING",
    meta: "SYNONYM EXPANSION // COSINE SIMILARITY",
    href: "/app/matches",
  },
  {
    idx: "03",
    title: "LOCATION INTELLIGENCE",
    meta: "HAVERSINE PROXIMITY // ZONE CLUSTERING",
    href: "/app/matches",
  },
  {
    idx: "04",
    title: "SMART MATCH DISCOVERY",
    meta: "EXPLAINABLE MULTI-SIGNAL RANKING",
    href: "/app/matches",
  },
  {
    idx: "05",
    title: "SECURE OWNERSHIP VERIFICATION",
    meta: "PRIVATE CHALLENGE QUESTIONS // REDACTED DESK LOGS",
    href: "/app/claims",
  },
  {
    idx: "06",
    title: "DIGITAL RECOVERY TRACKING",
    meta: "AUDIT TRAIL // HANDOVER CONFIRMATION",
    href: "/app/reports",
  },
];

export function BrutalistServiceList() {
  return (
    <section className="border-t-2 border-black bg-black px-4 py-24 text-white sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/20 pb-8 sm:flex-row sm:items-end">
          <h2 className="font-display text-[clamp(2.5rem,6.5vw,5.5rem)] text-white">
            WHAT LOSTLINK DOES.
          </h2>
          <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
            06 CORE CAPABILITIES
          </span>
        </div>

        <div className="divide-y divide-white/20 border-b border-white/20">
          {SERVICES.map((svc) => (
            <Link
              key={svc.idx}
              href={svc.href}
              data-cursor="inspect"
              data-cursor-label="VIEW"
              className="group flex flex-col justify-between gap-4 px-2 py-7 transition-colors duration-200 hover:bg-white/10 sm:flex-row sm:items-center sm:px-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="font-mono-tech text-lg font-bold tabular-nums text-[#FF4D00]">
                  {svc.idx}
                </span>
                <div>
                  <h3 className="font-display text-xl text-white transition-transform duration-200 ease-out group-hover:translate-x-4 sm:text-3xl lg:text-4xl">
                    {svc.title}
                  </h3>
                  <p className="font-mono-tech mt-1.5 text-[11px] uppercase tracking-wider text-white/60 transition-transform duration-200 ease-out group-hover:translate-x-4">
                    {svc.meta}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end">
                <ArrowUpRight
                  className="h-7 w-7 text-[#FF4D00] opacity-0 transition-[opacity,transform] duration-200 group-hover:rotate-45 group-hover:opacity-100"
                  strokeWidth={2.25}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 12 – LIVE AI MATCHING EXPERIENCE                                   */
/* -------------------------------------------------------------------------- */
const BASE_LOST: ItemReport = {
  id: "sim_lost",
  kind: "lost",
  status: "active",
  title: "Black backpack with a red keychain",
  category: "Bags & Luggage",
  colour: "Matte Black",
  brand: "Peak Design",
  description:
    "A black backpack with a red keychain clipped on the front pocket, lost near Gate B transit concourse.",
  location: {
    label: "Central Transit — Gate B",
    zone: "Transit Hub",
    lat: 37.7798,
    lng: -122.4148,
  },
  occurredAt: "2026-12-01T09:00:00.000Z",
  createdAt: "2026-12-01T09:30:00.000Z",
  reporterName: "Owner",
  imageSignature: {
    colorHistogram: [0.22, 0.08, 0.04, 0.18, 0.08, 0.04, 0.16, 0.08, 0.04, 0.42, 0.36, 0.22],
    spatialGrid: [0.9, 0.52, 0.52, 0.9, 0.88, 0.18, 0.18, 0.88, 0.86, 0.2, 0.26, 0.86, 0.9, 0.22, 0.22, 0.9],
    dominantHex: "#000000",
  },
};

const BASE_FOUND: ItemReport = {
  id: "sim_found",
  kind: "found",
  status: "active",
  title: "Visually similar black backpack",
  category: "Bags & Luggage",
  colour: "Matte Black",
  brand: "Peak Design",
  description:
    "A visually similar black backpack turned in at the Central Transit kiosk near Gate B.",
  visibleCharacteristics:
    "Black weatherproof backpack with subtle orange-red zipper accent.",
  handoverLocation: "Central Transit Kiosk",
  location: {
    label: "Central Transit — Lost & Found Kiosk",
    zone: "Transit Hub",
    lat: 37.78,
    lng: -122.4145,
  },
  occurredAt: "2026-12-01T12:00:00.000Z",
  createdAt: "2026-12-01T12:15:00.000Z",
  reporterName: "Transit Kiosk",
  imageSignature: {
    colorHistogram: [0.21, 0.09, 0.04, 0.17, 0.09, 0.04, 0.15, 0.09, 0.04, 0.4, 0.37, 0.23],
    spatialGrid: [0.89, 0.5, 0.54, 0.89, 0.86, 0.2, 0.19, 0.87, 0.85, 0.22, 0.24, 0.85, 0.89, 0.24, 0.23, 0.89],
    dominantHex: "#141414",
  },
};

export function AiMatchingSection() {
  const [lostDesc, setLostDesc] = useState(
    "A black backpack with a red keychain."
  );
  const [foundDesc, setFoundDesc] = useState(
    "A visually similar black backpack."
  );
  const [sameZone, setSameZone] = useState(true);

  const liveBreakdown = useMemo(() => {
    const lost: ItemReport = {
      ...BASE_LOST,
      title: lostDesc,
      description: lostDesc,
    };
    const found: ItemReport = {
      ...BASE_FOUND,
      title: foundDesc,
      description: foundDesc,
      visibleCharacteristics: foundDesc,
      location: sameZone
        ? BASE_FOUND.location
        : {
            label: "South Field Pavilion",
            zone: "South Field",
            lat: 37.7718,
            lng: -122.4162,
          },
    };
    return computeMatchBreakdown(lost, found);
  }, [lostDesc, foundDesc, sameZone]);

  return (
    <section
      id="ai-matching"
      className="border-t-2 border-black bg-white px-4 py-24 text-black sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 border-b-2 border-black pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              LIVE MATCHING ENGINE
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,6vw,5.25rem)] text-black">
              TWO INDEPENDENT REPORTS. ONE EXPLAINABLE SIGNAL.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/app/matches"
              className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#FF4D00] px-6 py-3 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
            >
              <span>OPEN LIVE MATCHES</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Interactive Comparison Matrix */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* LOST OBJECT */}
          <div className="border-2 border-black bg-white p-6 lg:col-span-4">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <span className="font-mono-tech text-xs font-bold uppercase text-[#FF4D00]">
                LOST OBJECT
              </span>
              <span className="font-mono-tech text-xs font-bold text-black">
                BAGS &amp; LUGGAGE
              </span>
            </div>

            <div className="mt-5 border-2 border-black bg-white p-4">
              <svg viewBox="0 0 320 180" className="w-full" aria-hidden="true">
                <path d="M132 34 C132 14, 188 14, 188 34" fill="none" stroke="#000" strokeWidth="8" />
                <rect x="102" y="36" width="116" height="126" fill="#000" />
                <rect x="116" y="96" width="88" height="54" fill="#181818" stroke="#FFF" strokeWidth="2" />
                <circle cx="198" cy="100" r="7" fill="none" stroke="#FF4D00" strokeWidth="3" />
                <rect x="193" y="106" width="12" height="32" fill="#FF4D00" />
              </svg>
            </div>

            <label className="font-mono-tech mt-5 block text-[11px] font-bold uppercase text-black/70">
              EDIT LOST DESCRIPTION (LIVE)
            </label>
            <input
              type="text"
              value={lostDesc}
              onChange={(e) => setLostDesc(e.target.value)}
              className="mt-2 w-full border-2 border-black bg-white px-3 py-2 text-sm font-medium text-black focus:border-[#FF4D00] focus:outline-none"
            />
          </div>

          {/* FOUND OBJECT */}
          <div className="border-2 border-black bg-black p-6 text-white lg:col-span-4">
            <div className="flex items-center justify-between border-b-2 border-white/25 pb-3">
              <span className="font-mono-tech text-xs font-bold uppercase text-[#FF4D00]">
                FOUND OBJECT
              </span>
              <span className="font-mono-tech text-xs font-bold text-white">
                CUSTODIAN LOG
              </span>
            </div>

            <div className="mt-5 border-2 border-white/30 bg-[#0F0F0F] p-4">
              <svg viewBox="0 0 320 180" className="w-full" aria-hidden="true">
                <g transform="rotate(-4 160 95)">
                  <path d="M132 34 C132 14, 188 14, 188 34" fill="none" stroke="#FFF" strokeWidth="8" />
                  <rect x="102" y="36" width="116" height="126" fill="#1A1A1A" stroke="#FFF" strokeWidth="2" />
                  <rect x="116" y="96" width="88" height="54" fill="#000" stroke="#FFF" strokeWidth="2" />
                  <line x1="116" y1="82" x2="204" y2="82" stroke="#FF4D00" strokeWidth="3" />
                </g>
              </svg>
            </div>

            <label className="font-mono-tech mt-5 block text-[11px] font-bold uppercase text-white/70">
              EDIT FOUND DESCRIPTION (LIVE)
            </label>
            <input
              type="text"
              value={foundDesc}
              onChange={(e) => setFoundDesc(e.target.value)}
              className="mt-2 w-full border-2 border-white bg-black px-3 py-2 text-sm font-medium text-white focus:border-[#FF4D00] focus:outline-none"
            />

            <button
              type="button"
              onClick={() => setSameZone((v) => !v)}
              className="btn-press font-mono-tech mt-3 w-full border-2 border-white/40 px-3 py-2 text-left text-[11px] font-bold uppercase text-white hover:border-[#FF4D00] hover:text-[#FF4D00]"
            >
              ZONE:{" "}
              {sameZone
                ? "SAME ZONE (TRANSIT HUB)"
                : "DIFFERENT ZONE (SOUTH FIELD)"}{" "}
              — CLICK TO TOGGLE
            </button>
          </div>

          {/* AI ANALYSIS MATRIX */}
          <div className="flex flex-col justify-between border-2 border-black bg-[#FF4D00] p-6 text-black lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b-2 border-black pb-3">
                <span className="font-mono-tech text-xs font-bold uppercase">
                  AI ANALYSIS
                </span>
                <span className="font-mono-tech bg-black px-2 py-0.5 text-[11px] font-bold uppercase text-white">
                  ILLUSTRATIVE SCORE
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="font-mono-tech text-xs font-bold uppercase">
                  COMPATIBILITY
                </span>
                <span className="font-display text-6xl tabular-nums text-black">
                  {liveBreakdown.overallScore}%
                </span>
              </div>

              <div className="mt-6 space-y-3.5 border-t-2 border-black pt-5">
                {[
                  { label: "IMAGE SIMILARITY", val: liveBreakdown.visualScore },
                  {
                    label: "DESCRIPTION COMPATIBILITY",
                    val: liveBreakdown.semanticScore,
                  },
                  {
                    label: "CATEGORY COMPATIBILITY",
                    val: 98,
                  },
                  {
                    label: "LOCATION PROXIMITY",
                    val: liveBreakdown.locationScore,
                  },
                  {
                    label: "DATE COMPATIBILITY",
                    val: liveBreakdown.dateScore,
                  },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="font-mono-tech flex justify-between text-xs font-bold">
                      <span>{metric.label}</span>
                      <span className="tabular-nums">{metric.val}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full border border-black bg-white">
                      <motion.div
                        animate={{ scaleX: metric.val / 100 }}
                        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                        className="h-full w-full origin-left bg-black"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 border-2 border-black bg-white p-3.5 text-black">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
              <p className="font-mono-tech text-[11px] font-bold uppercase leading-relaxed">
                ILLUSTRATIVE COMPATIBILITY ONLY — NOT PROOF OF OWNERSHIP.
                PRIVATE VERIFICATION REQUIRED.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION 16 – GIANT CTA AND FOOTER                                          */
/* -------------------------------------------------------------------------- */
export function GiantCtaSection() {
  return (
    <section className="border-t-2 border-black bg-[#FF4D00] px-4 py-24 text-black sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="font-display text-[clamp(3rem,13vw,13rem)] leading-[0.84] tracking-[-0.045em] text-black">
          LOST SOMETHING?
          <br />
          LET&apos;S FIND IT.
        </h2>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/app/report-lost"
            data-cursor="inspect"
            data-cursor-label="GO"
            className="btn-press group inline-flex items-center gap-4 rounded-full border-2 border-black bg-black px-8 py-5 font-mono-tech text-sm font-bold uppercase tracking-wider text-white transition-[transform,background-color,color] duration-200 hover:scale-105 hover:bg-white hover:text-black sm:px-10 sm:py-6 sm:text-base"
          >
            <span>START YOUR SEARCH</span>
            <ArrowDownRight
              className="h-5 w-5 text-[#FF4D00] transition-transform duration-200 group-hover:-rotate-45 group-hover:text-black"
              strokeWidth={2.5}
            />
          </Link>

          <Link
            href="/app"
            className="font-mono-tech inline-flex items-center gap-2 border-b-2 border-black pb-1 text-xs font-bold uppercase tracking-wider text-black hover:border-white hover:text-white"
          >
            <span>ENTER WORKSPACE DASHBOARD</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function BrutalistFooter() {
  return (
    <footer className="border-t-2 border-black bg-black px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-8 border-b-2 border-white/20 pb-10 lg:flex-row lg:items-center">
          <BrandMark inverted />

          <nav
            aria-label="Footer navigation"
            className="font-mono-tech flex flex-wrap gap-6 text-xs font-bold uppercase tracking-wider"
          >
            <Link href="/" className="hover:text-[#FF4D00]">
              HOME
            </Link>
            <a href="#how-it-works" className="hover:text-[#FF4D00]">
              HOW IT WORKS
            </a>
            <a href="#ai-matching" className="hover:text-[#FF4D00]">
              AI MATCHING
            </a>
            <Link href="/app/report-lost" className="hover:text-[#FF4D00]">
              REPORT LOST
            </Link>
            <Link href="/app/report-found" className="hover:text-[#FF4D00]">
              REPORT FOUND
            </Link>
            <Link href="/app" className="text-[#FF4D00] hover:text-white">
              WORKSPACE
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center border-2 border-white/30 text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black"
            >
              <Terminal className="h-4 w-4" />
            </a>
            <a
              href="#ai-matching"
              aria-label="Platform"
              className="flex h-9 w-9 items-center justify-center border-2 border-white/30 text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="mailto:custody@lostlink.org"
              aria-label="Email custody desk"
              className="flex h-9 w-9 items-center justify-center border-2 border-white/30 text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="font-mono-tech mt-8 flex flex-col justify-between gap-4 text-[11px] uppercase tracking-wider text-white/70 sm:flex-row sm:items-center">
          <span>
            © 2026 LOSTLINK // NOTHING LOST SHOULD STAY LOST.
          </span>
          <div className="flex flex-wrap gap-6">
            <Link href="/app/settings" className="hover:text-[#FF4D00]">
              PRIVACY POLICY
            </Link>
            <a href="mailto:custody@lostlink.org" className="hover:text-[#FF4D00]">
              CUSTODY@LOSTLINK.ORG
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
