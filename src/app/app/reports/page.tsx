"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  CheckSquare,
  FolderSearch,
  MapPin,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useLostLink } from "@/lib/store";
import { cn, formatShortDateTime } from "@/lib/utils";

type FilterTab = "all" | "lost" | "found" | "recovered";

export default function MyReportsPage() {
  const { reports, updateReportStatus, deleteReport, hydrated } = useLostLink();
  const [tab, setTab] = useState<FilterTab>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      if (tab === "lost" && (r.kind !== "lost" || r.status === "recovered"))
        return false;
      if (tab === "found" && (r.kind !== "found" || r.status === "recovered"))
        return false;
      if (tab === "recovered" && r.status !== "recovered") return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          r.title.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.location.label.toLowerCase().includes(q) ||
          r.colour.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [reports, tab, query]);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: "ALL" },
    { id: "lost", label: "LOST" },
    { id: "found", label: "FOUND" },
    { id: "recovered", label: "RECOVERED" },
  ];

  if (!hydrated) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-44 animate-pulse border-2 border-black bg-black/5"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b-2 border-black pb-5 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl text-black">MY REPORTS</h2>
          <p className="mt-1 text-sm text-black/75">
            Track filed lost and found items, photos, and recovery status.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/app/report-lost"
            className="btn-press rounded-full border-2 border-black bg-[#FF4D00] px-4 py-2 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
          >
            REPORT LOST
          </Link>
          <Link
            href="/app/report-found"
            className="btn-press rounded-full border-2 border-black bg-white px-4 py-2 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
          >
            REPORT FOUND
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex border-2 border-black bg-black p-1">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "font-mono-tech relative px-4 py-1.5 text-xs font-bold uppercase transition-colors",
                  active ? "text-black" : "text-white hover:text-[#FF4D00]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="ko-reports-tab"
                    transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
                    className="absolute inset-0 bg-[#FF4D00]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-black" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="FILTER REPORTS"
            aria-label="Filter reports"
            className="font-mono-tech w-full border-2 border-black bg-white py-2 pl-9 pr-3 text-xs font-bold uppercase text-black placeholder:text-black/45 focus:border-[#FF4D00] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border-2 border-black bg-black p-10 text-center text-white">
          <FolderSearch
            className="mx-auto h-8 w-8 text-[#FF4D00]"
            strokeWidth={2}
          />
          <h3 className="font-display mt-4 text-2xl text-white">
            NO MATCHING REPORTS
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/75">
            {reports.length === 0
              ? "You have no filed reports yet. Submit a lost or found item to begin matching."
              : "Clear your filter query or switch tabs."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((rep) => (
            <div
              key={rep.id}
              className="flex flex-col justify-between border-2 border-black bg-white p-5"
            >
              <div className="flex gap-4">
                {rep.photoDataUrl ? (
                  <Image
                    src={rep.photoDataUrl}
                    alt={rep.title}
                    width={112}
                    height={96}
                    unoptimized
                    className="h-24 w-28 shrink-0 border-2 border-black object-cover"
                  />
                ) : (
                  <div className="flex h-24 w-28 shrink-0 items-center justify-center border-2 border-black bg-black text-[#FF4D00]">
                    <FolderSearch className="h-5 w-5" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "font-mono-tech px-2 py-0.5 text-[10px] font-bold uppercase",
                        rep.kind === "lost"
                          ? "bg-[#FF4D00] text-black"
                          : "bg-black text-white"
                      )}
                    >
                      {rep.kind}
                    </span>
                    <span className="font-mono-tech border border-black px-2 py-0.5 text-[10px] font-bold uppercase text-black">
                      {rep.status}
                    </span>
                    {rep.isDemo && (
                      <span className="font-mono-tech border border-black bg-black/5 px-1.5 py-0.5 text-[10px] font-bold uppercase text-black">
                        DEMO
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 truncate text-base font-bold text-black">
                    {rep.title}
                  </h3>
                  <p className="font-mono-tech mt-0.5 text-[11px] uppercase text-black/70">
                    {rep.category} · {rep.colour}
                    {rep.brand ? ` · ${rep.brand}` : ""}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-black/80">
                    {rep.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-black pt-3.5 text-xs">
                <div className="font-mono-tech flex items-center gap-1.5 text-[11px] uppercase text-black/75">
                  <MapPin className="h-3.5 w-3.5 text-[#FF4D00]" />
                  <span>{rep.location.label}</span>
                  <span>·</span>
                  <span className="tabular-nums">
                    {formatShortDateTime(rep.occurredAt)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {rep.status !== "recovered" && (
                    <>
                      <Link
                        href="/app/matches"
                        className="btn-press inline-flex items-center gap-1 rounded-full border-2 border-black px-3 py-1 font-mono-tech text-[11px] font-bold uppercase text-black hover:bg-black hover:text-white"
                      >
                        <Sparkles className="h-3 w-3 text-[#FF4D00]" />
                        <span>MATCHES</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => updateReportStatus(rep.id, "recovered")}
                        className="btn-press inline-flex items-center gap-1 rounded-full border-2 border-black bg-[#FF4D00] px-3 py-1 font-mono-tech text-[11px] font-bold uppercase text-black hover:bg-black hover:text-white"
                      >
                        <CheckSquare className="h-3 w-3" />
                        <span>RECOVERED</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteReport(rep.id)}
                    aria-label={`Remove ${rep.title}`}
                    className="btn-press border-2 border-black p-1.5 text-black hover:bg-black hover:text-[#FF4D00]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
