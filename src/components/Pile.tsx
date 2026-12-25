"use client";
import { useEffect, useRef } from "react";
/** The club's album: photos you can pick up, throw and turn over. */
export default function Pile({ list }: { list: { photo: string; cap: string }[] }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, li = [...el.children] as HTMLElement[]; let z = li.length, cur: null | { k: HTMLElement; id: number; x: number; y: number; ox: number; oy: number; lx: number; ly: number; vx: number; vy: number; t: number } = null;
    const get = (k: HTMLElement, n: string) => parseFloat(k.style.getPropertyValue(n) || "0"), put = (k: HTMLElement, x: number, y: number) => { const w = el.clientWidth * 0.46, h = el.clientHeight * 0.4; k.style.setProperty("--x", `${Math.max(-w, Math.min(w, x))}px`); k.style.setProperty("--y", `${Math.max(-h, Math.min(h, y))}px`); };
    const down = (e: PointerEvent) => { const k = (e.target as HTMLElement).closest<HTMLElement>(".pl-p"); if (!k || !el.contains(k)) return; k.style.zIndex = String(++z); k.classList.add("up"); k.setPointerCapture(e.pointerId); cur = { k, id: e.pointerId, x: e.clientX, y: e.clientY, ox: get(k, "--x"), oy: get(k, "--y"), lx: e.clientX, ly: e.clientY, vx: 0, vy: 0, t: performance.now() }; };
    const move = (e: PointerEvent) => { if (!cur || cur.id !== e.pointerId) return; const n = performance.now(), dt = Math.max(8, n - cur.t); cur.vx = cur.vx * 0.6 + ((e.clientX - cur.lx) / dt) * 0.4; cur.vy = cur.vy * 0.6 + ((e.clientY - cur.ly) / dt) * 0.4; cur.lx = e.clientX; cur.ly = e.clientY; cur.t = n; put(cur.k, cur.ox + e.clientX - cur.x, cur.oy + e.clientY - cur.y); cur.k.style.setProperty("--t", `${Math.max(-12, Math.min(12, cur.vx * 9))}deg`); };
    const up = (e: PointerEvent) => { if (!cur || cur.id !== e.pointerId) return; const c = cur; cur = null; c.k.classList.remove("up"); c.k.style.setProperty("--t", "0deg"); if (performance.now() - c.t < 70) put(c.k, get(c.k, "--x") + c.vx * 130, get(c.k, "--y") + c.vy * 130); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
  }, []);
  return <div className="pl-box" ref={box}>{list.map((p, i) => <figure key={p.photo} className={`pl-p p${i}`}><img src={`/photo/${p.photo}.webp`} alt={p.cap} draggable={false} loading="lazy" /><figcaption>{p.cap}</figcaption></figure>)}</div>;
}
