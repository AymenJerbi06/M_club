"use client";
import { useEffect, useRef } from "react";

/** One of the club's films: silent, loads and plays only while it is on screen, and stays a photo for visitors who save data or avoid motion. */
export default function Film({ name, alt = "", className = "", when = true, eager = false }: { name: string; alt?: string; className?: string; when?: boolean; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm || !when) { v.pause(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!v.src) v.src = `/film/${name}.mp4`; v.play().catch(() => {}); } else v.pause(); }, { rootMargin: "80px" });
    io.observe(v); return () => { io.disconnect(); v.pause(); };
  }, [name, when]);
  return <video ref={ref} className={`film ${className}`} poster={`/film/${name}.webp`} muted loop playsInline preload="none" aria-label={alt || undefined} aria-hidden={alt ? undefined : true} disablePictureInPicture data-eager={eager || undefined} />;
}
