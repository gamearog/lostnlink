"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  CalendarClock,
  CheckSquare,
  Eye,
  FileSearch,
  FolderSearch,
  Loader2,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useLostLink } from "@/lib/store";
import type { MatchCandidate } from "@/lib/types";
import { formatShortDateTime } from "@/lib/utils";

export default function MatchesPage() {
  const {
    matches,
    isMatching,
    refreshMatches,
    claims,
    submitClaim,
    settings,
    reports,
    hydrated,
  } = useLostLink();

  const [activeMatch, setActiveMatch] = useState<MatchCandidate | null>(null);
  const [claimantName, setClaimantName] = useState("");
  const [distinctiveDetail, setDistinctiveDetail] = useState("");
  const [serialOrIdentifier, setSerialOrIdentifier] = useState("");
  const [contentsOrContext, setContentsOrContext] = useState("");
  const [preferredWindow, setPreferredWindow] = useState(
    "TOMORROW · 14:00 – 17:00"
  );
  const [claimError, setClaimError] = useState("");

  useEffect(() => {
    if (!activeMatch) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMatch(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeMatch]);

  const handleOpenClaim = (match: MatchCandidate) => {
    setActiveMatch(match);
    setClaimantName(match.lostReport.reporterName || "");
    setDistinctiveDetail("");
    setSerialOrIdentifier("");
    setContentsOrContext("");
    setClaimError("");
  };

  const handleSubmitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMatch) return;
    if (distinctiveDetail.trim().length < 8) {
      setClaimError(
        "Describe at least one private non-public detail (engraving, serial suffix, or contents)."
      );
      return;
    }

    submitClaim({
      matchId: activeMatch.id,
      lostReportId: activeMatch.lostReport.id,
      foundReportId: activeMatch.foundReport.id,
      itemTitle: activeMatch.lostReport.title,
      claimantName: claimantName.trim() || "Owner",
      distinctiveDetail: distinctiveDetail.trim(),
      serialOrIdentifier: serialOrIdentifier.trim() || undefined,
      contentsOrContext:
        contentsOrContext.trim() || "Submitted via AI Matches verification.",
      preferredHandoverWindow: preferredWindow.trim() || "Flexible desk hours",
    });

    setActiveMatch(null);
  };

  if (!hydrated) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="h-56 animate-pulse border-2 border-black bg-black/5"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b-2 border-black pb-5 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl text-black">AI MATCHES</h2>
          <p className="mt-1 text-sm text-black/75">
            Visual, semantic, location, and temporal compatibility above{" "}
            <span className="font-mono-tech font-bold text-[#FF4D00]">
              {settings.matchThreshold}%
            </span>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshMatches()}
          disabled={isMatching}
          className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white disabled:opacity-60"
        >
          {isMatching ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FF4D00]" />
          ) : (
            <RefreshCw className="h-3.5 w-3.5 text-[#FF4D00]" strokeWidth={2.25} />
          )}
          <span>RE-EVALUATE MATCHES</span>
        </button>
      </div>

      {/* Ownership Guardrail Banner */}
      <div className="flex items-start gap-3 border-2 border-black bg-[#FF4D00] p-4 text-black">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.25} />
        <p className="font-mono-tech text-xs font-bold uppercase leading-relaxed">
          COMPATIBILITY SCORES GUIDE DISCOVERY — NEVER PROOF OF OWNERSHIP.
          OWNERSHIP REQUIRES ANSWERING PRIVATE CUSTODIAN VERIFICATION QUESTIONS.
        </p>
      </div>

      {matches.length === 0 ? (
        <div className="border-2 border-black bg-black p-10 text-center text-white">
          <Sparkles className="mx-auto h-8 w-8 text-[#FF4D00]" strokeWidth={2} />
          <h3 className="font-display mt-4 text-2xl text-white">
            {reports.length === 0
              ? "NO REPORTS INDEXED YET"
              : "NO PAIRS ABOVE CURRENT THRESHOLD"}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/75">
            {reports.length === 0
              ? "Submit both a lost and a found report—or enable Demo Data in Settings—to inspect live matching."
              : `No lost/found pairs currently exceed ${settings.matchThreshold}%. Adjust sensitivity in Settings or refine descriptions.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/app/report-lost"
              className="btn-press rounded-full border-2 border-[#FF4D00] bg-[#FF4D00] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-black"
            >
              REPORT LOST
            </Link>
            <Link
              href="/app/report-found"
              className="btn-press rounded-full border-2 border-white bg-black px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-white"
            >
              REPORT FOUND
            </Link>
            <Link
              href="/app/settings"
              className="font-mono-tech px-4 py-2.5 text-xs font-bold uppercase text-[#FF4D00] underline"
            >
              SETTINGS
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {matches.map((match, idx) => {
            const { breakdown, lostReport, foundReport } = match;
            const existingClaim = claims.find(
              (c) =>
                c.lostReportId === lostReport.id &&
                c.foundReportId === foundReport.id
            );

            return (
              <motion.article
                key={match.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="border-2 border-black bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech bg-[#FF4D00] px-3 py-1 text-xs font-bold uppercase tabular-nums text-black">
                      {breakdown.overallScore}% COMPATIBILITY
                    </span>
                    <span className="font-mono-tech border-2 border-black px-2.5 py-0.5 text-[11px] font-bold uppercase text-black">
                      {breakdown.confidenceLabel}
                    </span>
                    {(lostReport.isDemo || foundReport.isDemo) && (
                      <span className="font-mono-tech bg-black px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        DEMO
                      </span>
                    )}
                  </div>

                  {existingClaim ? (
                    <Link
                      href="/app/claims"
                      className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-black px-4 py-2 font-mono-tech text-xs font-bold uppercase text-[#FF4D00]"
                    >
                      <CheckSquare className="h-3.5 w-3.5" />
                      <span>CLAIM {existingClaim.status.replace("_", " ")}</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenClaim(match)}
                      className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-black px-5 py-2 font-mono-tech text-xs font-bold uppercase text-white hover:bg-[#FF4D00] hover:text-black"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.25} />
                      <span>SUBMIT CLAIM</span>
                    </button>
                  )}
                </div>

                <div className="mt-5 grid gap-6 lg:grid-cols-12">
                  {/* Side-by-Side Comparison */}
                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                    <div className="border-2 border-black bg-white p-4">
                      <span className="font-mono-tech text-[11px] font-bold uppercase text-[#FF4D00]">
                        LOST REPORT
                      </span>
                      <div className="mt-3 flex gap-3">
                        {lostReport.photoDataUrl ? (
                          <Image
                            src={lostReport.photoDataUrl}
                            alt={lostReport.title}
                            width={80}
                            height={64}
                            unoptimized
                            className="h-16 w-20 shrink-0 border-2 border-black object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-20 shrink-0 items-center justify-center border-2 border-black bg-black text-[#FF4D00]">
                            <FolderSearch className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-black">
                            {lostReport.title}
                          </h3>
                          <p className="font-mono-tech mt-0.5 text-[11px] uppercase text-black/70">
                            {lostReport.colour} · {lostReport.location.zone}
                          </p>
                          <p className="font-mono-tech mt-1 text-[11px] tabular-nums text-black/65">
                            {formatShortDateTime(lostReport.occurredAt)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-2 border-black bg-black p-4 text-white">
                      <span className="font-mono-tech text-[11px] font-bold uppercase text-[#FF4D00]">
                        FOUND OBJECT
                      </span>
                      <div className="mt-3 flex gap-3">
                        {foundReport.photoDataUrl ? (
                          <Image
                            src={foundReport.photoDataUrl}
                            alt={foundReport.title}
                            width={80}
                            height={64}
                            unoptimized
                            className="h-16 w-20 shrink-0 border-2 border-white object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-20 shrink-0 items-center justify-center border-2 border-white bg-black text-[#FF4D00]">
                            <FolderSearch className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-white">
                            {foundReport.title}
                          </h3>
                          <p className="font-mono-tech mt-0.5 text-[11px] uppercase text-white/75">
                            {foundReport.handoverLocation ||
                              foundReport.location.label}
                          </p>
                          <p className="font-mono-tech mt-1 text-[11px] tabular-nums text-white/65">
                            {formatShortDateTime(foundReport.occurredAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4 Explainable Breakdowns */}
                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                    {[
                      {
                        icon: Eye,
                        label: "VISUAL SIMILARITY",
                        score: breakdown.visualScore,
                        note: breakdown.visualNotes,
                      },
                      {
                        icon: FileSearch,
                        label: "DESCRIPTION SIMILARITY",
                        score: breakdown.semanticScore,
                        note:
                          breakdown.matchedTerms.length > 0
                            ? `Shared: ${breakdown.matchedTerms.join(", ")}`
                            : "Category & description alignment",
                      },
                      {
                        icon: MapPin,
                        label: "LOCATION PROXIMITY",
                        score: breakdown.locationScore,
                        note: breakdown.locationNotes,
                      },
                      {
                        icon: CalendarClock,
                        label: "DATE COMPATIBILITY",
                        score: breakdown.dateScore,
                        note: breakdown.dateNotes,
                      },
                    ].map((metric) => {
                      const Icon = metric.icon;
                      return (
                        <div
                          key={metric.label}
                          className="border-2 border-black bg-white p-3.5"
                        >
                          <div className="font-mono-tech flex items-center justify-between text-[11px] font-bold">
                            <span className="inline-flex items-center gap-1.5 text-black">
                              <Icon className="h-3.5 w-3.5 text-[#FF4D00]" />
                              {metric.label}
                            </span>
                            <span className="tabular-nums text-black">
                              {metric.score}%
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 w-full border border-black bg-white">
                            <div
                              className="h-full origin-left bg-[#FF4D00]"
                              style={{
                                transform: `scaleX(${metric.score / 100})`,
                              }}
                            />
                          </div>
                          <p className="mt-2 truncate text-[11px] text-black/75">
                            {metric.note}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Claim Verification Modal */}
      <AnimatePresence>
        {activeMatch && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="claim-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setActiveMatch(null)}
              className="absolute inset-0 bg-black/70"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="relative z-10 w-full max-w-lg border-2 border-black bg-white p-6 text-black sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b-2 border-black pb-4">
                <div>
                  <p className="font-mono-tech text-[11px] font-bold uppercase text-[#FF4D00]">
                    OWNERSHIP CHALLENGE
                  </p>
                  <h3
                    id="claim-modal-title"
                    className="font-display mt-1 text-2xl text-black"
                  >
                    VERIFY OWNERSHIP
                  </h3>
                  <p className="mt-1 text-xs text-black/75">
                    Item: {activeMatch.lostReport.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMatch(null)}
                  aria-label="Close modal"
                  className="btn-press border-2 border-black p-1.5 text-black hover:bg-black hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitClaim} className="mt-5 space-y-4">
                <div>
                  <label className="font-mono-tech block text-xs font-bold uppercase text-black">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    value={claimantName}
                    onChange={(e) => setClaimantName(e.target.value)}
                    placeholder="Name matching photo ID"
                    className="mt-1.5 w-full border-2 border-black bg-white px-3.5 py-2 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-mono-tech block text-xs font-bold uppercase text-black">
                    PRIVATE DISTINGUISHING DETAIL *
                  </label>
                  <textarea
                    rows={2}
                    value={distinctiveDetail}
                    onChange={(e) => setDistinctiveDetail(e.target.value)}
                    placeholder="Engravings, hidden pocket contents, lock screen, or keychain tag number"
                    className="mt-1.5 w-full border-2 border-black bg-white px-3.5 py-2 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="font-mono-tech block text-xs font-bold uppercase text-black">
                      SERIAL / PASS SUFFIX
                    </label>
                    <input
                      type="text"
                      value={serialOrIdentifier}
                      onChange={(e) => setSerialOrIdentifier(e.target.value)}
                      placeholder="e.g., Last 4 digits"
                      className="mt-1.5 w-full border-2 border-black bg-white px-3.5 py-2 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-mono-tech block text-xs font-bold uppercase text-black">
                      HANDOVER WINDOW
                    </label>
                    <input
                      type="text"
                      value={preferredWindow}
                      onChange={(e) => setPreferredWindow(e.target.value)}
                      className="mt-1.5 w-full border-2 border-black bg-white px-3.5 py-2 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono-tech block text-xs font-bold uppercase text-black">
                    LOSS CONTEXT OR CONTENTS
                  </label>
                  <input
                    type="text"
                    value={contentsOrContext}
                    onChange={(e) => setContentsOrContext(e.target.value)}
                    placeholder="Where and when it was misplaced"
                    className="mt-1.5 w-full border-2 border-black bg-white px-3.5 py-2 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                {claimError && (
                  <p className="font-mono-tech text-xs font-bold text-[#FF4D00]">
                    {claimError}
                  </p>
                )}

                <div className="flex justify-end gap-3 border-t-2 border-black pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveMatch(null)}
                    className="font-mono-tech px-4 py-2 text-xs font-bold uppercase text-black/70 hover:text-black"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="btn-press rounded-full border-2 border-black bg-[#FF4D00] px-6 py-2.5 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
                  >
                    SUBMIT CLAIM
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
