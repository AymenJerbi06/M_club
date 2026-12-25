"use client";
import { useEffect, useRef } from "react";
import type { Lang } from "@/content/lang";
import { href } from "@/lib/href";
import Film from "./Film";
import { Arrow } from "./Icon";

type T = { title: string; text: string; hint: string; cta: string; from: string };

/** The hammam's window: steam on the glass, the title written in it with a finger, and the visitor's hand to wipe it. */
export default function Fog({ lang, t }: { lang: Lang; t: T }) {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!, c = cv.current!, x = c.getContext("2d"); if (!x) { el.classList.add("plain"); return; }
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, rtl = lang === "ar", mist = document.createElement("canvas"), text = document.createElement("canvas");
    let W = 0, H = 0, S = 1, seen = false, raf = 0, last = 0, tick = 0, wiped = 0; const drips: { x: number; y: number; v: number; r: number; end: number; wait: number }[] = [], hand = new Map<number, { x: number; y: number }>();
    const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
    const build = () => {
      const b = el.getBoundingClientRect(); S = Math.min(devicePixelRatio || 1, 2) * (b.width < 760 ? 0.6 : 0.5); W = c.width = mist.width = text.width = Math.round(b.width * S); H = c.height = mist.height = text.height = Math.round(b.height * S);
      // steam: a pale sheet with slow clouds and thousands of tiny drops
      const m = mist.getContext("2d")!; m.fillStyle = "rgba(222,217,205,.93)"; m.fillRect(0, 0, W, H);
      for (let i = 0; i < 46; i++) { const r = (0.1 + rnd() * 0.32) * Math.max(W, H), px = rnd() * W, py = rnd() * H, g = m.createRadialGradient(px, py, 0, px, py, r), w = rnd() > 0.5; g.addColorStop(0, w ? "rgba(247,244,236,.30)" : "rgba(150,140,120,.16)"); g.addColorStop(1, "rgba(200,195,180,0)"); m.fillStyle = g; m.fillRect(px - r, py - r, 2 * r, 2 * r); }
      for (let i = 0; i < W * H / 260; i++) { const r = (0.35 + rnd() * rnd() * 1.6) * S * 1.3, px = rnd() * W, py = rnd() * H; m.fillStyle = rnd() > 0.45 ? "rgba(255,255,252,.42)" : "rgba(110,100,82,.20)"; m.beginPath(); m.arc(px, py, r, 0, 7); m.fill(); }
      // the title, cut in the steam
      const k = text.getContext("2d")!, phone = b.width < 760, words = t.title.split(" "), font = getComputedStyle(el).fontFamily; k.clearRect(0, 0, W, H); k.textAlign = "center"; k.textBaseline = "alphabetic"; k.direction = rtl ? "rtl" : "ltr"; k.lineJoin = k.lineCap = "round";
      const lines = phone ? (words.length > 2 ? [words.slice(0, 1).join(" "), words.slice(1).join(" ")] : words) : [t.title]; let size = 400; k.font = `800 ${size}px ${font}`;
      const wide = Math.max(...lines.map((l) => k.measureText(rtl ? l : l.toUpperCase()).width)); size = Math.min((W * (phone ? 0.86 : 0.8) / wide) * size, H * (phone ? 0.17 : 0.3)); k.font = `800 ${size}px ${font}`;
      const top = H * (phone ? 0.2 : 0.36), step = size * (rtl ? 1.25 : 0.98); k.fillStyle = k.strokeStyle = "#000"; k.lineWidth = size * 0.035; k.shadowColor = "#000"; k.shadowBlur = size * 0.03;
      lines.forEach((l, i) => { const s = rtl ? l : l.toUpperCase(); k.fillText(s, W / 2, top + step * (i + 0.72)); k.strokeText(s, W / 2, top + step * (i + 0.72)); });
      const low = top + step * (lines.length - 0.28), half = (k.measureText(rtl ? lines[lines.length - 1] : lines[lines.length - 1].toUpperCase()).width) / 2; drips.length = 0;
      for (let i = 0; i < (phone ? 6 : 11); i++) drips.push({ x: W / 2 + (rnd() * 2 - 1) * half * 0.95, y: low - size * 0.04, v: 0, r: (1.1 + rnd() * 1.5) * S * 1.5, end: low + size * (0.25 + rnd() * 1.1), wait: rnd() * 5000 });
      x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; x.clearRect(0, 0, W, H); x.drawImage(mist, 0, 0); x.globalCompositeOperation = "destination-out"; x.drawImage(text, 0, 0); if (calm) return;
      if (wiped === 0) sweep = 0;
    };
    const wipe = (ax: number, ay: number, bx: number, by: number, r: number) => { x.globalCompositeOperation = "destination-out"; x.globalAlpha = 1; const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / (r * 0.22))); for (let i = 1; i <= n; i++) { const px = ax + ((bx - ax) * i) / n, py = ay + ((by - ay) * i) / n, g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, "rgba(0,0,0,.62)"); g.addColorStop(0.62, "rgba(0,0,0,.36)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(px - r, py - r, 2 * r, 2 * r); } };
    let sweep = -1; // one wipe by itself, to show how it works
    const loop = (now: number) => {
      raf = 0; const dt = Math.min(50, now - last); last = now; tick += dt;
      if (tick > 90) { tick = 0; x.globalCompositeOperation = "source-over"; x.globalAlpha = 0.022; x.drawImage(mist, 0, 0); x.globalCompositeOperation = "destination-out"; x.globalAlpha = 0.09; x.drawImage(text, 0, 0); x.globalAlpha = 1; }
      x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,.75)";
      for (const d of drips) { if ((d.wait -= dt) > 0 || d.y > d.end) continue; d.v = Math.min(0.09, d.v + 0.0006 * dt * rnd()) * (rnd() > 0.985 ? 0.1 : 1); const y = d.y + d.v * dt * S; x.beginPath(); x.arc(d.x, y, d.r, 0, 7); x.fill(); x.fillRect(d.x - d.r * 0.7, d.y, d.r * 1.4, y - d.y); d.y = y; }
      if (sweep >= 0 && sweep < 1 && !wiped) { const a = sweep; sweep = Math.min(1, sweep + dt / 1500); const at = (q: number) => [W * (0.2 + 0.6 * q), H * (0.76 + 0.05 * Math.sin(q * 9))]; const p = at(a), q = at(sweep); wipe(p[0], p[1], q[0], q[1], 34 * S); if (hint) hint.style.transform = `translate(${q[0] / S}px, ${q[1] / S}px)`; if (sweep === 1) el.classList.add("told"); }
      if (seen) raf = requestAnimationFrame(loop);
    };
    const hint = el.querySelector<HTMLElement>(".fog-hand");
    const go = () => { if (!raf && seen && !calm) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const pos = (e: PointerEvent) => { const b = el.getBoundingClientRect(); return { x: (e.clientX - b.left) * S, y: (e.clientY - b.top) * S }; };
    const move = (e: PointerEvent) => { const p = pos(e), q = hand.get(e.pointerId); hand.set(e.pointerId, p); if (!q) return; wiped++; el.classList.add("told"); wipe(q.x, q.y, p.x, p.y, (e.pointerType === "mouse" ? 58 : 44) * S); if (rnd() > 0.965) drips.push({ x: p.x, y: p.y + 20 * S, v: 0, r: (1 + rnd()) * S * 1.4, end: p.y + (60 + rnd() * 120) * S, wait: 300 }); if (drips.length > 40) drips.splice(0, 8); go(); };
    const down = (e: PointerEvent) => { hand.set(e.pointerId, pos(e)); if (e.pointerType !== "mouse") { const p = pos(e); wipe(p.x - 1, p.y, p.x, p.y, 40 * S); } }, off = (e: PointerEvent) => hand.delete(e.pointerId);
    const font = getComputedStyle(el).fontFamily; let dead = false; const ready = () => { if (!dead) { build(); go(); } }; document.fonts.load(`800 60px ${font}`, t.title).then(ready, ready);
    let w0 = innerWidth; const size = () => { if (innerWidth !== w0) { w0 = innerWidth; build(); } }; addEventListener("resize", size);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }, { threshold: 0.2 }); io.observe(el);
    el.addEventListener("pointermove", move); el.addEventListener("pointerdown", down); el.addEventListener("pointerup", off); el.addEventListener("pointercancel", off); el.addEventListener("pointerleave", off);
    return () => { dead = true; cancelAnimationFrame(raf); raf = 1; io.disconnect(); removeEventListener("resize", size); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", off); el.removeEventListener("pointercancel", off); el.removeEventListener("pointerleave", off); };
  }, [lang, t]);
  return (
    <section className="fog dark" aria-label={t.title}>
      <div className="fog-glass" ref={box}>
        <Film name="hammam-l" className="wide-only" /><Film name="steam" className="tall-only" />
        <canvas ref={cv} aria-hidden="true" /><h2 className="fog-title">{t.title}</h2>
        <span className="fog-hand" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="#1d1b16" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"><path fill="#fbfbf8" d="M18 27V9.500a3.500 3.500 0 0 1 7 0V21l10.500 2.200a5 5 0 0 1 4 5.500l-1.300 9.800a5 5 0 0 1-5 4.500H23.500a6 6 0 0 1-4.700-2.300L9.500 29.200a3.300 3.300 0 0 1 5-4.300z" /></svg></span>
        <div className="fog-card corner"><p>{t.text}</p><div><a className="btn ink" href={href(lang, "/spa")}>{t.cta}<Arrow /></a><b>{t.from}</b></div></div>
      </div>
    </section>
  );
}
