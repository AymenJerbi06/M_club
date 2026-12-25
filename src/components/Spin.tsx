"use client";
import { useEffect, useRef } from "react";
/** Turns what it holds with the scroll of the page, like a plate rolling along the floor. */
export default function Spin({ children, className = "", by = 0.22 }: { children: React.ReactNode; className?: string; by?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; let on = false, id = 0, cur = NaN;
    const tick = () => { const b = el.parentElement!.getBoundingClientRect(), to = (innerHeight / 2 - b.top - b.height / 2) * by; cur = Number.isNaN(cur) ? to : cur + (to - cur) * 0.12; el.style.transform = `rotate(${cur.toFixed(2)}deg)`; id = on ? requestAnimationFrame(tick) : 0; };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) id = requestAnimationFrame(tick); }); io.observe(el.parentElement!); return () => { on = false; io.disconnect(); cancelAnimationFrame(id); };
  }, [by]);
  return <div ref={ref} className={className}>{children}</div>;
}
