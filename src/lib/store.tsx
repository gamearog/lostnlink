"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { createDemoSeedData } from "./demo-data";
import { computeAllMatches } from "./matching";
import type {
  AppNotification,
  AppSettings,
  ClaimStatus,
  ItemReport,
  MatchCandidate,
  OwnershipClaim,
  ReportStatus,
} from "./types";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: "default" | "success" | "warning" | "error";
}

interface LostLinkContextValue {
  hydrated: boolean;

  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  setDemoMode: (enabled: boolean) => void;
  resetDemoData: () => void;
  clearRealData: () => void;

  reports: ItemReport[];
  realReports: ItemReport[];
  matches: MatchCandidate[];
  isMatching: boolean;
  refreshMatches: () => Promise<void>;

  claims: OwnershipClaim[];
  notifications: AppNotification[];
  unreadCount: number;

  addReport: (
    report: Omit<ItemReport, "id" | "createdAt" | "status" | "isDemo">
  ) => Promise<ItemReport>;
  updateReportStatus: (id: string, status: ReportStatus) => void;
  deleteReport: (id: string) => void;

  submitClaim: (
    claim: Omit<OwnershipClaim, "id" | "status" | "createdAt" | "updatedAt" | "isDemo">
  ) => OwnershipClaim;
  updateClaimStatus: (
    claimId: string,
    status: ClaimStatus,
    reviewerNote?: string
  ) => void;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  toasts: ToastItem[];
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEYS = {
  SETTINGS: "lostlink_ko_settings_v1",
  REAL_REPORTS: "lostlink_real_reports_v1",
  REAL_CLAIMS: "lostlink_real_claims_v1",
  REAL_NOTIFS: "lostlink_real_notifs_v1",
  DEMO_REPORTS: "lostlink_ko_demo_reports_v1",
  DEMO_CLAIMS: "lostlink_ko_demo_claims_v1",
  DEMO_NOTIFS: "lostlink_ko_demo_notifs_v1",
} as const;

const DEFAULT_SETTINGS: AppSettings = {
  demoMode: false, // Strictly OFF by default
  institutionName: "CENTRAL TRANSIT & CAMPUS NETWORK",
  matchThreshold: 55,
  emailDigest: true,
  instantMatchAlerts: true,
};

const LostLinkContext = createContext<LostLinkContextValue | null>(null);

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function LostLinkProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const [realReports, setRealReports] = useState<ItemReport[]>([]);
  const [realClaims, setRealClaims] = useState<OwnershipClaim[]>([]);
  const [realNotifs, setRealNotifs] = useState<AppNotification[]>([]);

  const [demoReports, setDemoReports] = useState<ItemReport[]>([]);
  const [demoClaims, setDemoClaims] = useState<OwnershipClaim[]>([]);
  const [demoNotifs, setDemoNotifs] = useState<AppNotification[]>([]);

  const [matches, setMatches] = useState<MatchCandidate[]>([]);
  const [isMatching, setIsMatching] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      const savedSettings = safeRead<AppSettings>(
        STORAGE_KEYS.SETTINGS,
        DEFAULT_SETTINGS
      );
      const normalizedSettings: AppSettings = {
        ...DEFAULT_SETTINGS,
        ...savedSettings,
        demoMode: Boolean(savedSettings.demoMode),
      };

      const rReports = safeRead<ItemReport[]>(STORAGE_KEYS.REAL_REPORTS, []);
      const rClaims = safeRead<OwnershipClaim[]>(STORAGE_KEYS.REAL_CLAIMS, []);
      const rNotifs = safeRead<AppNotification[]>(STORAGE_KEYS.REAL_NOTIFS, []);

      setSettings(normalizedSettings);
      setRealReports(rReports);
      setRealClaims(rClaims);
      setRealNotifs(rNotifs);

      if (normalizedSettings.demoMode) {
        const seed = createDemoSeedData();
        setDemoReports(
          safeRead<ItemReport[]>(STORAGE_KEYS.DEMO_REPORTS, seed.reports)
        );
        setDemoClaims(
          safeRead<OwnershipClaim[]>(STORAGE_KEYS.DEMO_CLAIMS, seed.claims)
        );
        setDemoNotifs(
          safeRead<AppNotification[]>(
            STORAGE_KEYS.DEMO_NOTIFS,
            seed.notifications
          )
        );
      }

      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const reports = useMemo(() => {
    return settings.demoMode ? [...realReports, ...demoReports] : realReports;
  }, [settings.demoMode, realReports, demoReports]);

  const claims = useMemo(() => {
    return settings.demoMode ? [...realClaims, ...demoClaims] : realClaims;
  }, [settings.demoMode, realClaims, demoClaims]);

  const notifications = useMemo(() => {
    const list = settings.demoMode ? [...realNotifs, ...demoNotifs] : realNotifs;
    return [...list].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [settings.demoMode, realNotifs, demoNotifs]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const refreshMatches = useCallback(async () => {
    if (!hydrated) return;
    if (reports.length < 2) {
      setMatches([]);
      return;
    }
    setIsMatching(true);
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reports,
          threshold: settings.matchThreshold,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { matches: MatchCandidate[] };
        setMatches(data.matches ?? []);
      } else {
        setMatches(computeAllMatches(reports, settings.matchThreshold));
      }
    } catch {
      setMatches(computeAllMatches(reports, settings.matchThreshold));
    } finally {
      setIsMatching(false);
    }
  }, [hydrated, reports, settings.matchThreshold]);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) void refreshMatches();
    });
    return () => {
      active = false;
    };
  }, [refreshMatches]);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      safeWrite(STORAGE_KEYS.SETTINGS, next);
      return next;
    });
  }, []);

  const setDemoMode = useCallback(
    (enabled: boolean) => {
      if (enabled) {
        const seed = createDemoSeedData();
        const existingDemoReports = safeRead<ItemReport[]>(
          STORAGE_KEYS.DEMO_REPORTS,
          seed.reports
        );
        const existingDemoClaims = safeRead<OwnershipClaim[]>(
          STORAGE_KEYS.DEMO_CLAIMS,
          seed.claims
        );
        const existingDemoNotifs = safeRead<AppNotification[]>(
          STORAGE_KEYS.DEMO_NOTIFS,
          seed.notifications
        );
        safeWrite(STORAGE_KEYS.DEMO_REPORTS, existingDemoReports);
        safeWrite(STORAGE_KEYS.DEMO_CLAIMS, existingDemoClaims);
        safeWrite(STORAGE_KEYS.DEMO_NOTIFS, existingDemoNotifs);
        setDemoReports(existingDemoReports);
        setDemoClaims(existingDemoClaims);
        setDemoNotifs(existingDemoNotifs);
        updateSettings({ demoMode: true });
        pushToast({
          title: "DEMO DATA ENABLED",
          description:
            "Sample reports, AI matches, and claims loaded in isolation.",
          tone: "success",
        });
      } else {
        updateSettings({ demoMode: false });
        pushToast({
          title: "DEMO DATA DISABLED",
          description: "Showing only your live workspace records.",
        });
      }
    },
    [updateSettings, pushToast]
  );

  const resetDemoData = useCallback(() => {
    const seed = createDemoSeedData();
    safeWrite(STORAGE_KEYS.DEMO_REPORTS, seed.reports);
    safeWrite(STORAGE_KEYS.DEMO_CLAIMS, seed.claims);
    safeWrite(STORAGE_KEYS.DEMO_NOTIFS, seed.notifications);
    setDemoReports(seed.reports);
    setDemoClaims(seed.claims);
    setDemoNotifs(seed.notifications);
    pushToast({
      title: "DEMO SCENARIO RESET",
      description: "Sample dataset restored to initial baseline.",
      tone: "success",
    });
  }, [pushToast]);

  const clearRealData = useCallback(() => {
    safeWrite(STORAGE_KEYS.REAL_REPORTS, []);
    safeWrite(STORAGE_KEYS.REAL_CLAIMS, []);
    safeWrite(STORAGE_KEYS.REAL_NOTIFS, []);
    setRealReports([]);
    setRealClaims([]);
    setRealNotifs([]);
    pushToast({
      title: "LIVE WORKSPACE CLEARED",
      description: "All user-created reports, claims, and alerts removed.",
    });
  }, [pushToast]);

  const addReport = useCallback(
    async (
      input: Omit<ItemReport, "id" | "createdAt" | "status" | "isDemo">
    ): Promise<ItemReport> => {
      const nowIso = new Date().toISOString();
      const newReport: ItemReport = {
        ...input,
        id: `rep_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        status: "active",
        createdAt: nowIso,
        isDemo: false,
      };

      const nextRealReports = [newReport, ...realReports];
      setRealReports(nextRealReports);
      safeWrite(STORAGE_KEYS.REAL_REPORTS, nextRealReports);

      const combinedForMatch = settings.demoMode
        ? [newReport, ...realReports, ...demoReports]
        : nextRealReports;
      const newMatches = computeAllMatches(
        combinedForMatch,
        settings.matchThreshold
      ).filter(
        (m) =>
          m.lostReport.id === newReport.id || m.foundReport.id === newReport.id
      );

      const newNotifs: AppNotification[] = [
        {
          id: `notif_${Date.now()}_created`,
          type: "report_created",
          title: `${newReport.kind.toUpperCase()} REPORT INDEXED`,
          message: `${newReport.title} (${newReport.location.label}) is now active in the matching index.`,
          href: "/app/reports",
          read: false,
          createdAt: nowIso,
          isDemo: false,
        },
      ];

      if (newMatches.length > 0 && settings.instantMatchAlerts) {
        const top = newMatches[0];
        newNotifs.unshift({
          id: `notif_${Date.now()}_match`,
          type: "match_found",
          title: `MATCH CANDIDATE DETECTED (${top.breakdown.overallScore}%)`,
          message: `${top.foundReport.title} aligns with ${top.lostReport.title}. Verify ownership before claiming.`,
          href: "/app/matches",
          read: false,
          createdAt: nowIso,
          isDemo: false,
        });
      }

      const nextNotifs = [...newNotifs, ...realNotifs];
      setRealNotifs(nextNotifs);
      safeWrite(STORAGE_KEYS.REAL_NOTIFS, nextNotifs);

      return newReport;
    },
    [
      realReports,
      demoReports,
      settings.demoMode,
      settings.matchThreshold,
      settings.instantMatchAlerts,
      realNotifs,
    ]
  );

  const updateReportStatus = useCallback(
    (id: string, status: ReportStatus) => {
      if (id.startsWith("demo_")) {
        setDemoReports((prev) => {
          const next = prev.map((r) => (r.id === id ? { ...r, status } : r));
          safeWrite(STORAGE_KEYS.DEMO_REPORTS, next);
          return next;
        });
      } else {
        setRealReports((prev) => {
          const next = prev.map((r) => (r.id === id ? { ...r, status } : r));
          safeWrite(STORAGE_KEYS.REAL_REPORTS, next);
          return next;
        });
      }
      pushToast({ title: "REPORT STATUS UPDATED", tone: "success" });
    },
    [pushToast]
  );

  const deleteReport = useCallback(
    (id: string) => {
      if (id.startsWith("demo_")) {
        setDemoReports((prev) => {
          const next = prev.filter((r) => r.id !== id);
          safeWrite(STORAGE_KEYS.DEMO_REPORTS, next);
          return next;
        });
      } else {
        setRealReports((prev) => {
          const next = prev.filter((r) => r.id !== id);
          safeWrite(STORAGE_KEYS.REAL_REPORTS, next);
          return next;
        });
      }
      pushToast({ title: "REPORT REMOVED" });
    },
    [pushToast]
  );

  const submitClaim = useCallback(
    (
      input: Omit<OwnershipClaim, "id" | "status" | "createdAt" | "updatedAt" | "isDemo">
    ): OwnershipClaim => {
      const nowIso = new Date().toISOString();
      const isDemoMatch =
        input.lostReportId.startsWith("demo_") &&
        input.foundReportId.startsWith("demo_");

      const newClaim: OwnershipClaim = {
        ...input,
        id: `${isDemoMatch ? "demo_" : ""}claim_${Date.now()}`,
        status: "pending_review",
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: isDemoMatch,
      };

      if (isDemoMatch) {
        const nextClaims = [newClaim, ...demoClaims];
        setDemoClaims(nextClaims);
        safeWrite(STORAGE_KEYS.DEMO_CLAIMS, nextClaims);
        const nextReports = demoReports.map((r) =>
          r.id === input.lostReportId || r.id === input.foundReportId
            ? { ...r, status: "claimed" as const }
            : r
        );
        setDemoReports(nextReports);
        safeWrite(STORAGE_KEYS.DEMO_REPORTS, nextReports);
      } else {
        const nextClaims = [newClaim, ...realClaims];
        setRealClaims(nextClaims);
        safeWrite(STORAGE_KEYS.REAL_CLAIMS, nextClaims);
        const nextReports = realReports.map((r) =>
          r.id === input.lostReportId || r.id === input.foundReportId
            ? { ...r, status: "claimed" as const }
            : r
        );
        setRealReports(nextReports);
        safeWrite(STORAGE_KEYS.REAL_REPORTS, nextReports);
      }

      const notif: AppNotification = {
        id: `notif_${Date.now()}_claim`,
        type: "claim_submitted",
        title: "OWNERSHIP CLAIM SUBMITTED",
        message: `Private verification clues for ${input.itemTitle} are awaiting custodian review.`,
        href: "/app/claims",
        read: false,
        createdAt: nowIso,
        isDemo: isDemoMatch,
      };

      if (isDemoMatch) {
        const nextN = [notif, ...demoNotifs];
        setDemoNotifs(nextN);
        safeWrite(STORAGE_KEYS.DEMO_NOTIFS, nextN);
      } else {
        const nextN = [notif, ...realNotifs];
        setRealNotifs(nextN);
        safeWrite(STORAGE_KEYS.REAL_NOTIFS, nextN);
      }

      pushToast({
        title: "OWNERSHIP CLAIM SUBMITTED",
        description: "Private verification evidence attached.",
        tone: "success",
      });

      return newClaim;
    },
    [
      demoClaims,
      demoReports,
      demoNotifs,
      realClaims,
      realReports,
      realNotifs,
      pushToast,
    ]
  );

  const updateClaimStatus = useCallback(
    (claimId: string, status: ClaimStatus, reviewerNote?: string) => {
      const nowIso = new Date().toISOString();
      const isDemo = claimId.startsWith("demo_");
      const targetList = isDemo ? demoClaims : realClaims;
      const targetClaim = targetList.find((c) => c.id === claimId);
      if (!targetClaim) return;

      const updatedList = targetList.map((c) =>
        c.id === claimId
          ? {
              ...c,
              status,
              reviewerNote: reviewerNote ?? c.reviewerNote,
              updatedAt: nowIso,
            }
          : c
      );

      if (isDemo) {
        setDemoClaims(updatedList);
        safeWrite(STORAGE_KEYS.DEMO_CLAIMS, updatedList);
      } else {
        setRealClaims(updatedList);
        safeWrite(STORAGE_KEYS.REAL_CLAIMS, updatedList);
      }

      if (status === "recovered") {
        const markRecovered = (list: ItemReport[]) =>
          list.map((r) =>
            r.id === targetClaim.lostReportId ||
            r.id === targetClaim.foundReportId
              ? { ...r, status: "recovered" as const }
              : r
          );

        setRealReports((prev) => {
          const next = markRecovered(prev);
          safeWrite(STORAGE_KEYS.REAL_REPORTS, next);
          return next;
        });
        setDemoReports((prev) => {
          const next = markRecovered(prev);
          safeWrite(STORAGE_KEYS.DEMO_REPORTS, next);
          return next;
        });
      }

      const labelMap: Record<ClaimStatus, string> = {
        pending_review: "PENDING REVIEW",
        verification_approved: "VERIFICATION APPROVED",
        handover_scheduled: "HANDOVER SCHEDULED",
        recovered: "RECOVERY CONFIRMED",
        declined: "CLAIM DECLINED",
      };

      const notif: AppNotification = {
        id: `notif_${Date.now()}_cupdate`,
        type: status === "recovered" ? "item_recovered" : "claim_updated",
        title: `${labelMap[status]} — ${targetClaim.itemTitle}`,
        message:
          reviewerNote || `Claim status moved to ${labelMap[status]}.`,
        href: "/app/claims",
        read: false,
        createdAt: nowIso,
        isDemo,
      };

      if (isDemo) {
        const nextN = [notif, ...demoNotifs];
        setDemoNotifs(nextN);
        safeWrite(STORAGE_KEYS.DEMO_NOTIFS, nextN);
      } else {
        const nextN = [notif, ...realNotifs];
        setRealNotifs(nextN);
        safeWrite(STORAGE_KEYS.REAL_NOTIFS, nextN);
      }

      pushToast({
        title: labelMap[status],
        description: targetClaim.itemTitle,
        tone: status === "declined" ? "warning" : "success",
      });
    },
    [demoClaims, realClaims, demoNotifs, realNotifs, pushToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setRealNotifs((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
      safeWrite(STORAGE_KEYS.REAL_NOTIFS, next);
      return next;
    });
    setDemoNotifs((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
      safeWrite(STORAGE_KEYS.DEMO_NOTIFS, next);
      return next;
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setRealNotifs((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      safeWrite(STORAGE_KEYS.REAL_NOTIFS, next);
      return next;
    });
    setDemoNotifs((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      safeWrite(STORAGE_KEYS.DEMO_NOTIFS, next);
      return next;
    });
  }, []);

  const value: LostLinkContextValue = {
    hydrated,
    settings,
    updateSettings,
    setDemoMode,
    resetDemoData,
    clearRealData,
    reports,
    realReports,
    matches,
    isMatching,
    refreshMatches,
    claims,
    notifications,
    unreadCount,
    addReport,
    updateReportStatus,
    deleteReport,
    submitClaim,
    updateClaimStatus,
    markNotificationRead,
    markAllNotificationsRead,
    toasts,
    pushToast,
    dismissToast,
  };

  return (
    <LostLinkContext.Provider value={value}>{children}</LostLinkContext.Provider>
  );
}

export function useLostLink() {
  const ctx = useContext(LostLinkContext);
  if (!ctx) {
    throw new Error("useLostLink must be used inside LostLinkProvider");
  }
  return ctx;
}
