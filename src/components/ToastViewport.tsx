"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, CheckSquare, Info, X } from "lucide-react";
import { useLostLink } from "@/lib/store";

export function ToastViewport() {
  const { toasts, dismissToast } = useLostLink();

  return (
    <div
      aria-live="polite"
      aria-label="System notifications"
      className="pointer-events-none fixed bottom-5 right-5 z-[90] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon =
            toast.tone === "success"
              ? CheckSquare
              : toast.tone === "warning" || toast.tone === "error"
                ? AlertTriangle
                : Info;

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="pointer-events-auto flex items-start gap-3 border-2 border-black bg-white p-4 text-black"
            >
              <Icon
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]"
                strokeWidth={2.25}
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wide text-black">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="mt-1 text-xs leading-relaxed text-black/75">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="btn-press p-1 text-black hover:bg-black hover:text-white"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.25} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
