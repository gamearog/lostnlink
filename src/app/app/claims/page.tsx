"use client";

import Link from "next/link";
import {
  CalendarCheck,
  CheckSquare,
  Clock,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useLostLink } from "@/lib/store";
import type { ClaimStatus } from "@/lib/types";
import { cn, formatShortDateTime } from "@/lib/utils";

const STATUS_META: Record<
  ClaimStatus,
  { label: string; className: string }
> = {
  pending_review: {
    label: "PENDING REVIEW",
    className: "border-2 border-black bg-white text-black",
  },
  verification_approved: {
    label: "VERIFICATION APPROVED",
    className: "border-2 border-black bg-[#FF4D00] text-black",
  },
  handover_scheduled: {
    label: "HANDOVER SCHEDULED",
    className: "border-2 border-black bg-[#FF4D00] text-black",
  },
  recovered: {
    label: "RECOVERED",
    className: "border-2 border-black bg-black text-[#FF4D00]",
  },
  declined: {
    label: "DECLINED",
    className: "border-2 border-black bg-black text-white",
  },
};

export default function ClaimsPage() {
  const { claims, updateClaimStatus, hydrated } = useLostLink();

  if (!hydrated) {
    return (
      <div className="h-44 animate-pulse border-2 border-black bg-black/5" />
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b-2 border-black pb-5">
        <h2 className="font-display text-3xl text-black">CLAIMS</h2>
        <p className="mt-1 text-sm text-black/75">
          Submit private verification answers, review custodian decisions, and
          confirm safe recovery.
        </p>
      </div>

      {claims.length === 0 ? (
        <div className="border-2 border-black bg-black p-10 text-center text-white">
          <ShieldCheck
            className="mx-auto h-8 w-8 text-[#FF4D00]"
            strokeWidth={2}
          />
          <h3 className="font-display mt-4 text-2xl text-white">
            NO OWNERSHIP CLAIMS YET
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/75">
            Inspect candidate matches in AI Matches and submit private
            ownership verification to start a claim.
          </p>
          <Link
            href="/app/matches"
            className="btn-press mt-6 inline-flex rounded-full border-2 border-[#FF4D00] bg-[#FF4D00] px-6 py-2.5 font-mono-tech text-xs font-bold uppercase text-black"
          >
            INSPECT AI MATCHES
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {claims.map((claim) => {
            const meta = STATUS_META[claim.status];
            return (
              <div
                key={claim.id}
                className="border-2 border-black bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "font-mono-tech px-3 py-1 text-[11px] font-bold uppercase",
                          meta.className
                        )}
                      >
                        {meta.label}
                      </span>
                      {claim.isDemo && (
                        <span className="font-mono-tech bg-black px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          DEMO
                        </span>
                      )}
                      <span className="font-mono-tech text-[11px] uppercase tabular-nums text-black/65">
                        UPDATED {formatShortDateTime(claim.updatedAt)}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl text-black">
                      {claim.itemTitle}
                    </h3>
                    <p className="font-mono-tech mt-1 text-xs uppercase text-black/75">
                      CLAIMANT: {claim.claimantName} · WINDOW:{" "}
                      {claim.preferredHandoverWindow}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {claim.status === "pending_review" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            updateClaimStatus(
                              claim.id,
                              "verification_approved",
                              "Private verification clue confirmed by custodian."
                            )
                          }
                          className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#FF4D00] px-4 py-2 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
                        >
                          <CheckSquare className="h-3.5 w-3.5" />
                          <span>APPROVE VERIFICATION</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateClaimStatus(
                              claim.id,
                              "declined",
                              "Detail did not match custodian record."
                            )
                          }
                          className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-4 py-2 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>DECLINE</span>
                        </button>
                      </>
                    )}

                    {claim.status === "verification_approved" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateClaimStatus(
                            claim.id,
                            "handover_scheduled",
                            `Handover scheduled for ${claim.preferredHandoverWindow}.`
                          )
                        }
                        className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-4 py-2 font-mono-tech text-xs font-bold uppercase text-black hover:bg-[#FF4D00]"
                      >
                        <CalendarCheck className="h-3.5 w-3.5" />
                        <span>SCHEDULE HANDOVER</span>
                      </button>
                    )}

                    {(claim.status === "verification_approved" ||
                      claim.status === "handover_scheduled") && (
                      <button
                        type="button"
                        onClick={() =>
                          updateClaimStatus(
                            claim.id,
                            "recovered",
                            "Owner signed and confirmed item recovery."
                          )
                        }
                        className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-black px-5 py-2 font-mono-tech text-xs font-bold uppercase text-[#FF4D00] hover:bg-[#FF4D00] hover:text-black"
                      >
                        <CheckSquare className="h-3.5 w-3.5" />
                        <span>CONFIRM RECOVERY</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 border-t-2 border-black pt-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono-tech text-[11px] font-bold uppercase text-[#FF4D00]">
                      PRIVATE DISTINGUISHING CLUE
                    </p>
                    <p className="mt-1 text-sm text-black">
                      {claim.distinctiveDetail}
                    </p>
                    {claim.serialOrIdentifier && (
                      <p className="font-mono-tech mt-1 text-xs font-bold text-black/70">
                        ID: {claim.serialOrIdentifier}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="font-mono-tech text-[11px] font-bold uppercase text-black/60">
                      CUSTODIAN &amp; CONTEXT NOTE
                    </p>
                    <p className="mt-1 text-sm text-black">
                      {claim.reviewerNote || claim.contentsOrContext}
                    </p>
                    <p className="font-mono-tech mt-1 flex items-center gap-1 text-[11px] uppercase text-black/60">
                      <Clock className="h-3 w-3" />
                      <span>SUBMITTED {formatShortDateTime(claim.createdAt)}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
