"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navigation } from "@/content/site";
import { BrandMark, StitchMark } from "./brand-mark";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 35);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
    const previous = document.body.style.overflow;
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  const close = () => { setOpen(false); opener.current?.focus(); };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-main shell">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}
          </nav>
          <button ref={opener} className="menu-toggle" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}><Menu size={23} strokeWidth={1} /></button>
        </div>
      </header>
      <dialog ref={dialog} id="mobile-navigation" className="mobile-navigation" onCancel={close} onClose={() => setOpen(false)} aria-label="Main navigation">
        <div className="mobile-nav-top"><BrandMark /><button className="icon-button" onClick={close} aria-label="Close navigation"><X strokeWidth={1} /></button></div>
        <nav aria-label="Mobile navigation">{navigation.map(item => <Link href={item.href} key={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}</nav>
        <StitchMark /><p className="eyebrow">THREE DECADES OF CRAFTSMANSHIP</p>
      </dialog>
    </>
  );
}
