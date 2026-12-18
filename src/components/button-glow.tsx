"use client";

import { useEffect } from "react";

export function ButtonGlow() {
  useEffect(() => {
    const moveGlow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const button = target.closest<HTMLElement>(".button:not(:disabled)");
      if (!button) return;

      const bounds = button.getBoundingClientRect();
      button.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
      button.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
    };

    document.addEventListener("pointermove", moveGlow, { passive: true });
    return () => document.removeEventListener("pointermove", moveGlow);
  }, []);

  return null;
}
