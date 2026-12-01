"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorMode = "default" | "pointer" | "inspect" | "hidden";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const attrEl = target.closest<HTMLElement>("[data-cursor]");
      if (attrEl) {
        setMode((attrEl.dataset.cursor as CursorMode) || "default");
        setLabel(attrEl.dataset.cursorLabel || "");
        return;
      }

      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select"
      );
      if (interactive) {
        setMode("pointer");
        setLabel("");
      } else {
        setMode("default");
        setLabel("");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, visible, rawX, rawY]);

  if (!enabled || !visible || mode === "hidden") return null;

  const isInspect = mode === "inspect" && label;
  const isPointer = mode === "pointer";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
    >
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          width: isInspect ? 88 : isPointer ? 34 : 18,
          height: isInspect ? 88 : isPointer ? 34 : 18,
          marginLeft: isInspect ? -44 : isPointer ? -17 : -9,
          marginTop: isInspect ? -44 : isPointer ? -17 : -9,
        }}
        transition={{ type: "spring", duration: 0.22, bounce: 0.1 }}
        className="absolute flex items-center justify-center rounded-full border-2 border-black bg-[#FF4D00]/90 mix-blend-normal"
      >
        {isInspect ? (
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-black">
            {label}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-black" />
        )}
      </motion.div>
    </div>
  );
}
