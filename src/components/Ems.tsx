"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { contact } from "@/content/links";
import { wa } from "@/lib/href";
import { burst } from "@/lib/motion";
import Icon, { Arrow } from "./Icon";

type T = { title: string; text: string; hold: string; running: string; done: string; again: string; zones: string[]; listTitle: string; list: string[]; packs: string; care: string; cta: string; message: string };
/** The parts of the suit, front and back. Each belongs to one of the six zones: arms, chest, abs, back, glutes, thighs. */
const FRONT: [zone: number, d: string][] = [
  [0, "M46 92c-9 3-14 12-16 26l-5 34c0 6 14 9 17 3l10-30c3-11 3-24 0-32-2-2-4-2-6-1z"], [0, "M114 92c9 3 14 12 16 26l5 34c0 6-14 9-17 3l-10-30c-3-11-3-24 0-32 2-2 4-2 6-1z"],
  [1, "M55 92c8-3 16-3 22-1v33c-8 4-17 3-22-3-3-9-3-21 0-29z"], [1, "M105 92c-8-3-16-3-22-1v33c8 4 17 3 22-3 3-9 3-21 0-29z"],
  [2, "M60 130c5 2 11 3 17 2v14c-6 1-11 0-15-1z"], [2, "M100 130c-5 2-11 3-17 2v14c6 1 11 0 15-1z"], [2, "M62 150c5 1 10 2 15 1v14c-5 1-10 0-14-1z"], [2, "M98 150c-5 1-10 2-15 1v14c5 1 10 0 14-1z"], [2, "M64 169c4 1 9 2 13 1v15c-5-1-10-4-13-8z"], [2, "M96 169c-4 1-9 2-13 1v15c5-1 10-4 13-8z"],
  [5, "M58 190c7 4 13 7 19 8l-3 62c-7 3-14 2-18-1-3-24-2-48 2-69z"], [5, "M102 190c-7 4-13 7-19 8l3 62c7 3 14 2 18-1 3-24 2-48-2-69z"],
];
const BACK: [number, string][] = [
  [0, "M46 92c-9 3-14 12-16 26l-5 34c0 6 14 9 17 3l10-30c3-11 3-24 0-32-2-2-4-2-6-1z"], [0, "M114 92c9 3 14 12 16 26l5 34c0 6-14 9-17 3l-10-30c-3-11-3-24 0-32 2-2 4-2 6-1z"],
  [3, "M56 90c8-4 15-4 21-2v36c-8 5-16 3-21-4-3-10-3-21 0-30z"], [3, "M104 90c-8-4-15-4-21-2v36c8 5 16 3 21-4 3-10 3-21 0-30z"], [3, "M60 130c5 3 11 4 17 2v33c-6 1-10 0-14-2-2-11-3-22-3-33z"], [3, "M100 130c-5 3-11 4-17 2v33c6 1 10 0 14-2 2-11 3-22 3-33z"],
  [4, "M58 172c7-3 13-3 19-1v31c-8 5-17 3-21-4 0-9 0-18 2-26z"], [4, "M102 172c-7-3-13-3-19-1v31c8 5 17 3 21-4 0-9 0-18-2-26z"], [5, "M57 208c6 4 13 5 19 4l-3 48c-7 3-13 2-17-1-1-17-1-35 1-51z"], [5, "M103 208c-6 4-13 5-19 4l3 48c7 3 13 2 17-1 1-17 1-35-1-51z"],
];
const BODY = "M80 20c-13 0-20 10-20 23 0 11 5 20 11 25v9c-3 6-13 8-23 11-15 4-22 14-25 31l-9 52c-1 9 2 20 4 27 2 5 9 4 9-2l2-24 16-42 3 28c-3 14-4 30-2 48l1 66c1 9 5 34 6 48 1 9 17 9 18 0 2-18 3-40 4-60l5-52 5 52c1 20 2 42 4 60 1 9 17 9 18 0 1-14 5-39 6-48l1-66c2-18 1-34-2-48l3-28 16 42 2 24c0 6 7 7 9 2 2-7 5-18 4-27l-9-52c-3-17-10-27-25-31-10-3-20-5-23-11v-9c6-5 11-14 11-25 0-13-7-23-20-23z";
const TOTAL = 1200, SPAN = 7200; // twenty minutes told in about seven seconds

/** Twenty minutes in the suit: keep the button pressed and the zones fire, four seconds on, four seconds off, as in a session. */
export default function Ems({ t, minutes }: { t: T; minutes: string }) {
  const box = useRef<HTMLDivElement>(null), run = useRef({ on: false, at: 0, last: 0, id: 0 }), [state, setState] = useState<"idle" | "run" | "hold" | "done">("idle");
  const paint = useCallback(() => {
    const s = run.current, el = box.current!, p = s.at / SPAN, left = Math.max(0, Math.round(TOTAL * (1 - p))), beat = Math.floor(s.at / 420), live = s.on && beat % 2 === 0;
    el.style.setProperty("--p", p.toFixed(4)); el.querySelector(".em-t")!.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
    const lit = Math.min(6, Math.floor(p * 7.2) + (s.at > 0 ? 1 : 0)); el.querySelectorAll<SVGPathElement>("[data-z]").forEach((x) => { const z = Number(x.dataset.z); x.setAttribute("class", z >= lit ? "" : live && (beat / 2 + z) % 3 < 2 ? "fire" : "warm"); });
    el.querySelectorAll<HTMLElement>(".em-zones li").forEach((x, i) => x.classList.toggle("on", i < lit)); el.classList.toggle("buzz", live);
  }, []);
  const loop = useCallback((now: number) => { const s = run.current; if (!s.on) return; s.at += Math.min(50, now - s.last); s.last = now; if (s.at >= SPAN) { s.at = SPAN; s.on = false; paint(); setState("done"); navigator.vibrate?.([40, 60, 40]); burst(box.current!.querySelector(".em-btn"), 40, 1.7); return; } paint(); s.id = requestAnimationFrame(loop); }, [paint]);
  const start = () => { const s = run.current; if (s.on) return; if (s.at >= SPAN) s.at = 0; s.on = true; s.last = performance.now(); setState("run"); navigator.vibrate?.(20); s.id = requestAnimationFrame(loop); };
  const stop = () => { const s = run.current; if (!s.on) return; s.on = false; cancelAnimationFrame(s.id); setState("hold"); paint(); };
  useEffect(() => { const s = run.current; return () => { s.on = false; cancelAnimationFrame(s.id); }; }, []);
  const fig = (parts: [number, string][]) => <svg viewBox="0 0 160 345" aria-hidden="true"><path d={BODY} className="em-body" />{parts.map(([z, d]) => <path key={d} d={d} data-z={z} />)}</svg>;
  return (
    <div className="em" ref={box}>
      <div className="em-show" onContextMenu={(e) => e.preventDefault()}>
        <div className="em-figs">{fig(FRONT)}{fig(BACK)}</div>
        <button className={`em-btn ${state}`} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); start(); }} onPointerUp={stop} onPointerCancel={stop} onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); if (run.current.on) stop(); else start(); } }} aria-label={t.hold}>
          <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" /><circle cx="100" cy="100" r="90" pathLength="1" className="em-arc" /></svg><b className="em-t ltr">20:00</b><small>{minutes}</small>
        </button>
        <p className="em-say" aria-live="polite">{state === "run" ? t.running : state === "done" ? t.done : t.hold}</p>
      </div>
      <div className="em-txt">
        <h2 className="h2">{t.title}</h2><p className="lead">{t.text}</p>
        <ul className="em-zones">{t.zones.map((z) => <li key={z}>{z}</li>)}</ul>
        <h3 className="h3">{t.listTitle}</h3><ul className="ticks">{t.list.map((x) => <li key={x}><Icon n="check" s={19} w={3} />{x}</li>)}</ul>
        <p>{t.packs}</p><p className="em-care">{t.care}</p>
        <a className="btn yel" target="_blank" rel="noopener" href={wa(contact.whatsapp, t.message)}><Icon n="chat" s={21} />{t.cta}<Arrow /></a>
      </div>
    </div>
  );
}
