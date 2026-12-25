"use client";
import { useEffect, useRef } from "react";

/** The two crossing tapes of the club. They run faster when the page does. */
export default function Tapes({ a, b, tight = false }: { a: string[]; b: string[]; tight?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let on = false, last = scrollY, v = 0, id = 0; const runs = () => el.getAnimations({ subtree: true });
    const tick = () => { const y = scrollY; v += ((Math.abs(y - last)) * 0.16 - v) * 0.16; last = y; for (const r of runs()) r.updatePlaybackRate(1 + Math.min(5, v)); id = on ? requestAnimationFrame(tick) : 0; };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; for (const r of runs()) if (on) r.play(); else r.pause(); if (on && !id) { last = scrollY; id = requestAnimationFrame(tick); } }); io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(id); on = false; };
  }, []);
  const run = (w: string[]) => <div className="tp-run">{[0, 1].map((k) => <div key={k}>{[...w, ...w].map((x, i) => <span key={i}>{x}<i /></span>)}</div>)}</div>;
  return <div className={`tapes${tight ? " tight" : ""}`} ref={ref} aria-hidden="true"><div className="tp w">{run(b)}</div><div className="tp y">{run(a)}</div></div>;
}
