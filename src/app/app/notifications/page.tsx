"use client";

import Link from "next/link";
import {
  Bell,
  CheckCheck,
  CheckSquare,
  FilePlus2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLostLink } from "@/lib/store";
import type { NotificationType } from "@/lib/types";
import { cn, formatRelativeDate } from "@/lib/utils";

const TYPE_ICON: Record<NotificationType, typeof Bell> = {
  report_created: FilePlus2,
  match_found: Sparkles,
  claim_submitted: ShieldCheck,
  claim_updated: ShieldCheck,
  item_recovered: CheckSquare,
};

export default function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    hydrated,
  } = useLostLink();

  if (!hydrated) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-20 animate-pulse border-2 border-black bg-black/5"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-black pb-5">
        <div>
          <h2 className="font-display text-3xl text-black">NOTIFICATIONS</h2>
          <p className="mt-1 text-sm text-black/75">
            Real-time alerts for filed reports, AI matches, claim updates, and
            confirmed recoveries.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#FF4D00] px-4 py-2 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            <span>MARK ALL READ</span>
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="border-2 border-black bg-black p-10 text-center text-white">
          <Bell className="mx-auto h-8 w-8 text-[#FF4D00]" strokeWidth={2} />
          <h3 className="font-display mt-4 text-2xl text-white">
            NO ALERTS YET
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/75">
            Notifications appear automatically when reports are filed, matches
            align, or claims change status.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => {
            const Icon = TYPE_ICON[notif.type] || Bell;
            return (
              <Link
                key={notif.id}
                href={notif.href}
                onClick={() => markNotificationRead(notif.id)}
                className={cn(
                  "btn-press flex items-start justify-between gap-4 border-2 border-black p-4 transition-colors",
                  notif.read
                    ? "bg-white text-black hover:bg-black/5"
                    : "bg-[#FF4D00] text-black"
                )}
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-black text-[#FF4D00]">
                    <Icon className="h-4 w-4" strokeWidth={2.25} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-mono-tech text-xs font-bold uppercase">
                        {notif.title}
                      </p>
                      {!notif.read && (
                        <span className="font-mono-tech bg-black px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#FF4D00]">
                          NEW
                        </span>
                      )}
                      {notif.isDemo && (
                        <span className="font-mono-tech border border-black px-1.5 py-0.5 text-[10px] font-bold uppercase">
                          DEMO
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-black/85">
                      {notif.message}
                    </p>
                  </div>
                </div>
                <span className="font-mono-tech shrink-0 text-[11px] font-bold uppercase tabular-nums text-black/75">
                  {formatRelativeDate(notif.createdAt)}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
