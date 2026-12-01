"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckSquare,
  FilePlus2,
  FolderSearch,
  MapPin,
  SearchCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLostLink } from "@/lib/store";
import { formatRelativeDate } from "@/lib/utils";

export default function OverviewPage() {
  const { hydrated, reports, matches, claims, settings } = useLostLink();

  const activeLost = reports.filter(
    (r) => r.kind === "lost" && r.status !== "recovered"
  ).length;
  const activeFound = reports.filter(
    (r) => r.kind === "found" && r.status !== "recovered"
  ).length;
  const potentialMatches = matches.length;
  const pendingClaims = claims.filter(
    (c) =>
      c.status === "pending_review" ||
      c.status === "verification_approved" ||
      c.status === "handover_scheduled"
  ).length;
  const recoveredCount =
    reports.filter((r) => r.status === "recovered").length +
    claims.filter((c) => c.status === "recovered").length;

  const stats = [
    { label: "ACTIVE LOST", value: activeLost, href: "/app/reports" },
    { label: "FOUND REPORTS", value: activeFound, href: "/app/reports" },
    {
      label: "POTENTIAL MATCHES",
      value: potentialMatches,
      href: "/app/matches",
      highlight: true,
    },
    { label: "PENDING CLAIMS", value: pendingClaims, href: "/app/claims" },
    { label: "RECOVERED ITEMS", value: recoveredCount, href: "/app/reports" },
  ];

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse border-2 border-black bg-black/5"
            />
          ))}
        </div>
        <div className="h-64 animate-pulse border-2 border-black bg-black/5" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b-2 border-black pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#FF4D00]">
            {settings.institutionName}
          </p>
          <h2 className="font-display mt-2 text-3xl text-black sm:text-4xl">
            WORKSPACE OVERVIEW
          </h2>
          <p className="mt-2 text-sm text-black/75">
            {settings.demoMode
              ? "Demo data is enabled alongside your live records."
              : "Live workspace showing your active reports and verified matches."}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/app/report-lost"
            className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#FF4D00] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
          >
            <FilePlus2 className="h-4 w-4" strokeWidth={2} />
            <span>REPORT AN ITEM</span>
          </Link>
          <Link
            href="/app/report-found"
            className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
          >
            <SearchCheck className="h-4 w-4" strokeWidth={2} />
            <span>LOG FOUND ITEM</span>
          </Link>
        </div>
      </div>

      {/* 5 Sharp Brutalist Metric Blocks */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className={`btn-press flex flex-col justify-between border-2 border-black p-5 transition-colors ${
              stat.highlight
                ? "bg-[#FF4D00] text-black hover:bg-black hover:text-white"
                : "bg-white text-black hover:bg-black hover:text-white"
            }`}
          >
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider">
              {stat.label}
            </span>
            <span className="font-display mt-4 text-4xl tabular-nums">
              {stat.value}
            </span>
          </Link>
        ))}
      </div>

      {/* Genuine Empty State vs Live Workspace */}
      {reports.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="border-2 border-black bg-black p-8 text-white sm:p-12"
        >
          <div className="max-w-2xl">
            <span className="font-mono-tech inline-flex items-center gap-2 bg-[#FF4D00] px-3 py-1 text-xs font-bold uppercase text-black">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.25} />
              READY FOR YOUR FIRST REPORT
            </span>
            <h3 className="font-display mt-5 text-3xl text-white sm:text-4xl">
              NO LOST OR FOUND REPORTS YET.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              LostLink opens with zero sample records (Demo Mode OFF by
              default). File a real lost or found item to trigger visual,
              semantic, and location matching—or enable sample scenarios in
              Settings for presentations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/app/report-lost"
                className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-[#FF4D00] bg-[#FF4D00] px-6 py-3 font-mono-tech text-xs font-bold uppercase text-black hover:bg-white hover:border-white"
              >
                <span>REPORT LOST ITEM</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </Link>
              <Link
                href="/app/report-found"
                className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-white bg-black px-6 py-3 font-mono-tech text-xs font-bold uppercase text-white hover:bg-white hover:text-black"
              >
                <span>REPORT FOUND ITEM</span>
              </Link>
              <Link
                href="/app/settings"
                className="font-mono-tech inline-flex items-center px-3 py-3 text-xs font-bold uppercase text-[#FF4D00] underline"
              >
                ENABLE DEMO DATA IN SETTINGS
              </Link>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Top Matches */}
          <div className="border-2 border-black bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b-2 border-black pb-4">
              <h3 className="font-display text-xl text-black">
                TOP POTENTIAL MATCHES
              </h3>
              <Link
                href="/app/matches"
                className="font-mono-tech text-xs font-bold uppercase text-[#FF4D00] underline"
              >
                VIEW ALL ({matches.length})
              </Link>
            </div>

            {matches.length === 0 ? (
              <div className="mt-6 border-2 border-dashed border-black p-6 text-sm text-black/75">
                No cross-matches above {settings.matchThreshold}% yet. File both
                a lost and found report or lower the threshold in Settings.
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {matches.slice(0, 3).map((m) => (
                  <Link
                    key={m.id}
                    href="/app/matches"
                    className="btn-press flex items-center justify-between gap-4 border-2 border-black bg-white p-4 transition-colors hover:bg-[#FF4D00]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      {m.foundReport.photoDataUrl ? (
                        <Image
                          src={m.foundReport.photoDataUrl}
                          alt={m.foundReport.title}
                          width={56}
                          height={48}
                          unoptimized
                          className="h-12 w-14 shrink-0 border-2 border-black object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-14 shrink-0 items-center justify-center border-2 border-black bg-black text-white">
                          <FolderSearch className="h-4 w-4" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-sm text-black">
                          {m.lostReport.title}
                        </p>
                        <p className="font-mono-tech mt-0.5 truncate text-[11px] uppercase text-black/75">
                          FOUND: {m.foundReport.title} ·{" "}
                          {m.foundReport.location.zone}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 bg-black px-3 py-1.5 text-right text-white">
                      <span className="font-mono-tech text-sm font-bold tabular-nums text-[#FF4D00]">
                        {m.breakdown.overallScore}%
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Recent Reports */}
          <div className="border-2 border-black bg-black p-6 text-white lg:col-span-5">
            <div className="flex items-center justify-between border-b-2 border-white/25 pb-4">
              <h3 className="font-display text-xl text-white">
                RECENT REPORTS
              </h3>
              <Link
                href="/app/reports"
                className="font-mono-tech text-xs font-bold uppercase text-[#FF4D00] underline"
              >
                ALL REPORTS
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {reports.slice(0, 4).map((rep) => (
                <div
                  key={rep.id}
                  className="flex items-start justify-between gap-3 border-2 border-white/25 p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-tech px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                          rep.kind === "lost"
                            ? "bg-[#FF4D00] text-black"
                            : "bg-white text-black"
                        }`}
                      >
                        {rep.kind}
                      </span>
                      {rep.isDemo && (
                        <span className="font-mono-tech border border-white/40 px-1.5 py-0.5 text-[10px] uppercase text-white/75">
                          DEMO
                        </span>
                      )}
                    </div>
                    <p className="mt-2 truncate text-sm font-semibold text-white">
                      {rep.title}
                    </p>
                    <p className="font-mono-tech mt-0.5 flex items-center gap-1 truncate text-[11px] text-white/70">
                      <MapPin className="h-3 w-3 shrink-0 text-[#FF4D00]" />
                      <span>{rep.location.label}</span>
                    </p>
                  </div>
                  <span className="font-mono-tech shrink-0 text-[11px] uppercase tabular-nums text-white/60">
                    {formatRelativeDate(rep.createdAt)}
                  </span>
                </div>
              ))}
            </div>

            {(claims.length > 0 || recoveredCount > 0) && (
              <div className="font-mono-tech mt-5 flex flex-wrap items-center justify-between gap-2 border-t-2 border-white/25 pt-4 text-[11px] uppercase">
                <span className="inline-flex items-center gap-1.5 text-white/80">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#FF4D00]" />
                  {pendingClaims} PENDING CLAIM{pendingClaims === 1 ? "" : "S"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/80">
                  <CheckSquare className="h-3.5 w-3.5 text-[#FF4D00]" />
                  {recoveredCount} RECOVERED
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
