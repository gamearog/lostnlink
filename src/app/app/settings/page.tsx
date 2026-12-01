"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Building2, Database, RotateCcw, Trash2 } from "lucide-react";
import { useLostLink } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const {
    settings,
    updateSettings,
    setDemoMode,
    resetDemoData,
    clearRealData,
    realReports,
    hydrated,
  } = useLostLink();

  const [confirmClear, setConfirmClear] = useState(false);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="h-44 animate-pulse border-2 border-black bg-black/5" />
        <div className="h-44 animate-pulse border-2 border-black bg-black/5" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="border-b-2 border-black pb-5">
        <h2 className="font-display text-3xl text-black">SETTINGS</h2>
        <p className="mt-1 text-sm text-black/75">
          Configure demonstration data, AI matching sensitivity, and institution
          custody identity.
        </p>
      </div>

      {/* DEMO MODE CONTROL (OFF BY DEFAULT) */}
      <section className="border-2 border-black bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="max-w-lg">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-[#FF4D00]" strokeWidth={2.25} />
              <h3 className="font-display text-xl text-black">
                ENABLE DEMO DATA
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-black/80">
              Populate the application with sample users, reports and matching
              scenarios for testing and presentations. Demonstration records are
              isolated from real user submissions.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={settings.demoMode}
            aria-label="Enable Demo Data"
            onClick={() => setDemoMode(!settings.demoMode)}
            className={cn(
              "btn-press relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 border-black transition-colors",
              settings.demoMode ? "bg-[#FF4D00]" : "bg-black"
            )}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 460, damping: 32 }}
              className={cn(
                "inline-block h-5 w-5 rounded-full border border-black bg-white",
                settings.demoMode ? "translate-x-7" : "translate-x-1"
              )}
            />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-black pt-4">
          <span className="font-mono-tech text-xs font-bold uppercase text-black">
            STATUS:{" "}
            <span className="text-[#FF4D00]">
              {settings.demoMode ? "DEMO MODE ON" : "DEMO MODE OFF (DEFAULT)"}
            </span>
          </span>

          {settings.demoMode && (
            <button
              type="button"
              onClick={resetDemoData}
              className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-black px-4 py-1.5 font-mono-tech text-xs font-bold uppercase text-white hover:bg-[#FF4D00] hover:text-black"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>RESET DEMO DATA</span>
            </button>
          )}
        </div>
      </section>

      {/* Institution & Matching Threshold */}
      <section className="space-y-5 border-2 border-black bg-white p-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-[#FF4D00]" strokeWidth={2.25} />
          <h3 className="font-display text-xl text-black">
            INSTITUTION &amp; MATCHING
          </h3>
        </div>

        <div>
          <label
            htmlFor="institution-name"
            className="font-mono-tech block text-xs font-bold uppercase text-black"
          >
            INSTITUTION OR NETWORK NAME
          </label>
          <input
            id="institution-name"
            type="text"
            value={settings.institutionName}
            onChange={(e) => updateSettings({ institutionName: e.target.value })}
            className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm font-medium text-black focus:border-[#FF4D00] focus:outline-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="match-threshold"
              className="font-mono-tech text-xs font-bold uppercase text-black"
            >
              MINIMUM AI COMPATIBILITY THRESHOLD
            </label>
            <span className="font-mono-tech bg-black px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#FF4D00]">
              {settings.matchThreshold}%
            </span>
          </div>
          <input
            id="match-threshold"
            type="range"
            min={35}
            max={85}
            step={5}
            value={settings.matchThreshold}
            onChange={(e) =>
              updateSettings({ matchThreshold: Number(e.target.value) })
            }
            className="mt-3 w-full accent-[#FF4D00]"
          />
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-4 border-t-2 border-black pt-4">
          <div>
            <p className="font-mono-tech text-xs font-bold uppercase text-black">
              INSTANT MATCH ALERTS
            </p>
            <p className="mt-0.5 text-xs text-black/75">
              Create an in-app notification when a new report aligns with an
              existing entry.
            </p>
          </div>
          <input
            type="checkbox"
            checked={settings.instantMatchAlerts}
            onChange={(e) =>
              updateSettings({ instantMatchAlerts: e.target.checked })
            }
            className="h-5 w-5 accent-[#FF4D00]"
          />
        </label>
      </section>

      {/* Live Workspace Clear */}
      <section className="border-2 border-black bg-black p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl text-white">
              LIVE WORKSPACE RECORDS ({realReports.length})
            </h3>
            <p className="mt-1 text-xs text-white/75">
              Remove only user-created reports, claims, and notifications stored
              in this browser.
            </p>
          </div>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              disabled={realReports.length === 0}
              className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-white px-4 py-2 font-mono-tech text-xs font-bold uppercase text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>CLEAR LIVE DATA</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="font-mono-tech px-3 py-1.5 text-xs font-bold uppercase text-white/75 hover:text-white"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={() => {
                  clearRealData();
                  setConfirmClear(false);
                }}
                className="btn-press rounded-full border-2 border-[#FF4D00] bg-[#FF4D00] px-4 py-1.5 font-mono-tech text-xs font-bold uppercase text-black"
              >
                CONFIRM DELETE
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
