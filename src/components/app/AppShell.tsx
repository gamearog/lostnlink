"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  FilePlus2,
  FolderSearch,
  LayoutDashboard,
  Menu,
  Plus,
  SearchCheck,
  Settings,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useLostLink } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/app", label: "OVERVIEW", icon: LayoutDashboard },
  { href: "/app/report-lost", label: "REPORT LOST", icon: FilePlus2 },
  { href: "/app/report-found", label: "REPORT FOUND", icon: SearchCheck },
  { href: "/app/reports", label: "MY REPORTS", icon: FolderSearch },
  { href: "/app/matches", label: "AI MATCHES", icon: Sparkles },
  { href: "/app/claims", label: "CLAIMS", icon: ShieldCheck },
  { href: "/app/notifications", label: "NOTIFICATIONS", icon: Bell },
  { href: "/app/settings", label: "SETTINGS", icon: Settings },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { settings, matches, unreadCount, claims, hydrated } = useLostLink();

  const pendingClaimsCount = claims.filter(
    (c) => c.status === "pending_review" || c.status === "verification_approved"
  ).length;

  const currentItem =
    NAV_ITEMS.find((item) =>
      item.href === "/app"
        ? pathname === "/app"
        : pathname.startsWith(item.href)
    ) ?? NAV_ITEMS[0];

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="Workspace navigation" className="flex flex-col gap-1.5">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/app"
            ? pathname === "/app"
            : pathname.startsWith(item.href);

        const badge =
          item.href === "/app/matches" && matches.length > 0
            ? matches.length
            : item.href === "/app/notifications" && unreadCount > 0
              ? unreadCount
              : item.href === "/app/claims" && pendingClaimsCount > 0
                ? pendingClaimsCount
                : null;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "btn-press font-mono-tech flex h-10 items-center justify-between border-2 px-3 text-xs font-bold uppercase tracking-wider transition-[background-color,color,transform] duration-150",
              active
                ? "border-[#FF4D00] bg-[#FF4D00] text-black"
                : "border-transparent text-white hover:translate-x-1 hover:border-white/30 hover:bg-white/10"
            )}
          >
            <span className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span>{item.label}</span>
            </span>
            {badge !== null && (
              <span
                className={cn(
                  "px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
                  active ? "bg-black text-[#FF4D00]" : "bg-[#FF4D00] text-black"
                )}
              >
                {badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-white text-black lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      {/* Desktop Brutalist Black Sidebar */}
      <aside className="hidden border-r-2 border-black bg-black px-4 py-5 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="mb-6 flex items-center justify-between border-b-2 border-white/20 pb-5">
            <Link href="/" className="btn-press">
              <BrandMark inverted />
            </Link>
          </div>

          {renderNavLinks()}
        </div>

        <div className="space-y-4 border-t-2 border-white/20 pt-5">
          <div className="border-2 border-white/25 bg-black p-3.5">
            <p className="font-mono-tech text-[11px] font-bold uppercase text-[#FF4D00]">
              {settings.institutionName}
            </p>
            <p className="font-mono-tech mt-1.5 text-[11px] uppercase text-white/75">
              {hydrated && settings.demoMode
                ? "DEMO DATASET ACTIVE"
                : "LIVE WORKSPACE // DEMO OFF"}
            </p>
            {hydrated && settings.demoMode && (
              <Link
                href="/app/settings"
                className="font-mono-tech mt-2 inline-block text-[11px] font-bold uppercase text-[#FF4D00] underline"
              >
                MANAGE DEMO MODE
              </Link>
            )}
          </div>

          <Link
            href="/"
            className="font-mono-tech block text-xs font-bold uppercase tracking-wider text-white/70 hover:text-[#FF4D00]"
          >
            ← PUBLIC STORY
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-col bg-white">
        {/* Top Sharp Utility Header */}
        <header className="sticky top-0 z-30 border-b-2 border-black bg-white px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
                className="btn-press inline-flex h-9 w-9 items-center justify-center border-2 border-black bg-black text-white lg:hidden"
              >
                <Menu className="h-4 w-4" strokeWidth={2.25} />
              </button>
              <div className="flex items-center gap-3">
                <h1 className="font-display text-xl text-black sm:text-2xl">
                  {currentItem.label}
                </h1>
                {hydrated && settings.demoMode && (
                  <Link
                    href="/app/settings"
                    className="font-mono-tech border-2 border-black bg-[#FF4D00] px-2.5 py-0.5 text-[11px] font-bold uppercase text-black"
                  >
                    DEMO DATA
                  </Link>
                )}
              </div>
            </div>

            <Link
              href="/app/report-lost"
              className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#FF4D00] px-4 py-2 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>REPORT AN ITEM</span>
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileNavOpen(false)}
                className="fixed inset-0 z-50 bg-black/60 lg:hidden"
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between border-r-2 border-black bg-black p-5 text-white lg:hidden"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between border-b-2 border-white/20 pb-4">
                    <Link href="/" onClick={() => setMobileNavOpen(false)}>
                      <BrandMark inverted />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileNavOpen(false)}
                      aria-label="Close navigation menu"
                      className="btn-press border-2 border-white/30 p-1.5 text-white hover:bg-white hover:text-black"
                    >
                      <X className="h-4 w-4" strokeWidth={2.25} />
                    </button>
                  </div>
                  {renderNavLinks(() => setMobileNavOpen(false))}
                </div>

                <Link
                  href="/"
                  onClick={() => setMobileNavOpen(false)}
                  className="font-mono-tech border-t-2 border-white/20 pt-4 text-xs font-bold uppercase text-white/75 hover:text-[#FF4D00]"
                >
                  ← PUBLIC STORY
                </Link>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
