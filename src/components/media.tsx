"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Film } from "@/content/site";

export function EditorialImage({ src, alt, className = "", priority = false, sizes = "(max-width: 760px) 100vw, 50vw" }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const [failed, setFailed] = useState(false);
  return <div className={`editorial-image ${className} ${failed ? "media-unavailable" : ""}`}>
    {!failed ? <Image src={src} alt={alt} fill preload={priority} sizes={sizes} onError={() => setFailed(true)} /> : <span role="img" aria-label={alt}>UPUL’S<span>A STUDY IN CRAFT</span></span>}
  </div>;
}

export function CinematicMedia({ film, priority = false, className = "" }: { film: Film; priority?: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el || !root.current || !enabled) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !userPaused.current && !document.hidden) void el.play().catch(() => setPlaying(false));
      else el.pause();
    }, { threshold: 0.3 });
    const onVisibility = () => { if (document.hidden) el.pause(); };
    observer.observe(root.current);
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); el.pause(); };
  }, [enabled, film.src]);

  return <div ref={root} className={`cinematic-media ${className}`}>
    <EditorialImage src={film.poster} alt={film.alt} priority={priority} sizes="100vw" />
    {film.src && enabled && !failed && <video ref={video} data-cinematic autoPlay muted loop playsInline preload="none" poster={film.poster} onError={() => setFailed(true)} onPlay={() => { document.querySelectorAll<HTMLVideoElement>("video[data-cinematic]").forEach(other => { if (other !== video.current) other.pause(); }); setPlaying(true); }} onPause={() => setPlaying(false)} aria-label={film.alt}><source src={film.src} type="video/mp4" />Your browser does not support background video.</video>}
    {film.src && enabled && !failed && <button className="film-control" aria-label={playing ? "Pause background film" : "Play background film"} onClick={() => { const el = video.current; if (!el) return; userPaused.current = !el.paused; if (el.paused) void el.play().catch(() => setFailed(true)); else el.pause(); }}>{playing ? <Pause size={14} /> : <Play size={14} />}<span>{playing ? "PAUSE FILM" : "PLAY FILM"}</span></button>}
  </div>;
}
