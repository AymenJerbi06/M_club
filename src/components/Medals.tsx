"use client";
import { useEffect, useRef } from "react";
type M = { title: string; text: string; list: { m: string; n: string }[]; medal: { g: string; s: string; b: string } };
/** Five real medals on their ribbons. They swing when the page arrives, and when you push them. */
export default function Medals({ t }: { t: M }) {
  const box = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = box.current!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const li = [...el.children] as HTMLElement[], S = li.map(() => ({ a: 0, v: 0 })); let id = 0, last = 0, lx = 0;
    const tick = (now: number) => { const dt = Math.min(0.03, (now - last) / 1000); last = now; let busy = false; S.forEach((s, i) => { s.v += (-52 * s.a - 1.5 * s.v) * dt; s.a += s.v * dt; if (Math.abs(s.a) + Math.abs(s.v) > 0.06) busy = true; li[i].style.setProperty("--w", `${s.a.toFixed(2)}deg`); }); id = busy ? requestAnimationFrame(tick) : 0; };
    const go = () => { if (!id) { last = performance.now(); id = requestAnimationFrame(tick); } };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { S.forEach((s, i) => { s.v += 95 + i * 16; }); go(); } }, { threshold: 0.35 }); io.observe(el);
    const move = (e: PointerEvent) => { const i = li.findIndex((x) => x.contains(e.target as Node)), d = e.clientX - lx; lx = e.clientX; if (i >= 0 && Math.abs(d) < 80) { S[i].v = Math.max(-190, Math.min(190, S[i].v - d * 5)); go(); } }, down = (e: PointerEvent) => { lx = e.clientX; const i = li.findIndex((x) => x.contains(e.target as Node)); if (i >= 0) { S[i].v += 150; go(); } };
    el.addEventListener("pointermove", move); el.addEventListener("pointerdown", down); return () => { io.disconnect(); cancelAnimationFrame(id); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); };
  }, []);
  return (
    <div className="md">
      <ul ref={box}>{t.list.map((x, i) => <li key={i} className={x.m}><div className="md-hang"><i className="md-rib" /><div className="md-disc"><b>{t.medal[x.m as "g" | "s" | "b"]}</b><span>{x.n}</span></div></div></li>)}</ul>
      <div className="md-txt"><h2 className="h2">{t.title}</h2><p className="lead">{t.text}</p></div>
    </div>
  );
}
