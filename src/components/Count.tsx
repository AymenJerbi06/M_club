"use client";
import { useEffect, useRef } from "react";
/** Numbers that climb once, when they come into view. */
export default function Count({ list }: { list: { v: number; l: string }[] }) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = ref.current!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; let id = 0; const b = [...el.querySelectorAll("b")];
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now(), tick = (n: number) => { const p = Math.min(1, (n - t0) / 1300), q = 1 - Math.pow(1 - p, 4); b.forEach((x, i) => { x.textContent = String(Math.round(list[i].v * q)); }); if (p < 1) id = requestAnimationFrame(tick); }; id = requestAnimationFrame(tick); }, { threshold: 0.4 }); io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(id); };
  }, [list]);
  return <ul className="cn" ref={ref}>{list.map((x) => <li key={x.l}><b className="ltr">{x.v}</b><span>{x.l}</span></li>)}</ul>;
}
