"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Motion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".hero-copy > *", { opacity: 0, y: 23, duration: 1.35, stagger: 0.13, ease: "power2.out", delay: 0.15, clearProps: "all" });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el => {
          gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: "power2.out", clearProps: "all", scrollTrigger: { trigger: el, start: "top 93%", once: true } });
        });
      }, ref);
      return () => context.revert();
    });
    return () => mm.revert();
  }, [pathname]);
  return <div ref={ref}>{children}</div>;
}
