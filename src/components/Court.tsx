"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/content/lang";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import { hour } from "@/lib/clock";
import { burst } from "@/lib/motion";
import { usePosters } from "@/lib/posters";
import type { BoardData } from "./Board";
import Film from "./Film";
import Icon, { Arrow } from "./Icon";

type S = { id: string; cls: string[]; name: string; text: string; film: string };
type T = { title: string; when: string; ask: string; onAsk: string; message: string; list: S[] };
const LINES: Record<string, string[]> = {
  basket: ["M60 40H940V520H60z", "M500 40V520", "M500 210a70 70 0 1 0 0 140 70 70 0 0 0 0-140", "M60 190H250V370H60M250 210a70 70 0 0 1 0 140", "M60 76H170C380 76 380 484 170 484H60", "M940 190H750V370H940M750 210a70 70 0 0 0 0 140", "M940 76H830C620 76 620 484 830 484H940", "M118 250v60M882 250v60"],
  volley: ["M110 70H890V490H110z", "M500 30V530", "M370 70V490", "M630 70V490", "M486 30V530M514 30V530"],
  box: ["M240 50H760V510H240z", "M262 72H738V488H262z", "M284 94H716V466H284z", "M240 50l44 44M760 50l-44 44M240 510l44-44M760 510l-44-44", "M500 232a48 48 0 1 0 0 96 48 48 0 0 0 0-96"],
  karate: ["M200 40H800V520H200z", "M290 112H710V448H290z", "M455 200v60M545 200v60", "M455 300v60M545 300v60", "M500 120v24M500 416v24"],
  self: ["M500 60a220 220 0 1 0 0 440 220 220 0 0 0 0-440", "M500 130a150 150 0 1 0 0 300 150 150 0 0 0 0-300", "M500 210a70 70 0 1 0 0 140 70 70 0 0 0 0-140"],
  cross: ["M60 90H940M60 470H940", "M60 185H940M60 280H940M60 375H940", "M200 90V470M340 90V470M480 90V470M620 90V470M760 90V470M900 90V470"],
};
/** One floor, six sports: the lines redraw themselves, and the floor answers when you touch it. */
export default function Court({ lang, t, d }: { lang: Lang; t: T; d: BoardData }) {
  const [at, setAt] = useState(0), s = t.list[at], box = useRef<HTMLDivElement>(null), ball = useRef<HTMLDivElement>(null), pos = useRef({ x: 50, y: 62 }), hasBall = s.id === "basket" || s.id === "volley";
  const slots = useMemo(() => d.week.filter((w) => s.cls.includes(w[4])).sort((a, b) => a[0] - b[0] || a[2].localeCompare(b[2])), [d, s]);
  usePosters(t.list);
  const shoot = (x: number, y: number) => {
    const b = ball.current; if (!b || matchMedia("(prefers-reduced-motion: reduce)").matches) return 0; const o = pos.current, w = box.current!.clientWidth, h = box.current!.clientHeight, dx = ((x - o.x) / 100) * w, dy = ((y - o.y) / 100) * h, far = Math.min(1, Math.hypot(dx, dy) / (w * 0.6)), up = -(0.28 + 0.4 * far) * h, T = 620 + 380 * far; pos.current = { x, y };
    const at = (q: number, lift: number) => `translate(${(o.x / 100) * w + dx * q}px, ${(o.y / 100) * h + dy * q}px) translateY(${lift}px)`, frames: Keyframe[] = [{ transform: `${at(0, 0)} scale(1)`, offset: 0 }, { transform: `${at(0, 7)} scale(1.2, .74)`, offset: 0.07 }]; // it squashes before it goes
    for (let i = 0; i <= 12; i++) { const q = i / 12; frames.push({ transform: `${at(q, 4 * up * q * (1 - q))} scale(${1 + 0.5 * 4 * q * (1 - q) * far}) rotate(${q * 540 * Math.sign(dx || 1)}deg)`, offset: 0.1 + q * 0.6 }); }
    [[0.26, 0.79], [0, 0.86], [0.08, 0.93], [0, 1]].forEach(([l, off]) => frames.push({ transform: `${at(1, up * l)} scale(1${l ? "" : ", .86"}) rotate(${540 * Math.sign(dx || 1)}deg)`, offset: off })); frames[frames.length - 1].transform = `${at(1, 0)} rotate(${540 * Math.sign(dx || 1)}deg)`;
    b.getAnimations().forEach((a) => a.cancel()); b.animate(frames, { duration: T / 0.7, easing: "linear", fill: "forwards" }); const sh = b.nextElementSibling as HTMLElement; sh.getAnimations().forEach((a) => a.cancel()); sh.animate([{ transform: at(0, 0) }, { transform: at(0, 0), offset: 0.14 }, { transform: `${at(0.5, 0)} scale(.6)`, opacity: 0.35, offset: 0.57 }, { transform: at(1, 0) }], { duration: T, fill: "forwards" }); return T;
  };
  const tap = (e: React.PointerEvent) => { const r = box.current!.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100; if (hasBall) { const hoop = s.id === "basket" && y > 34 && y < 66 && (x < 18 || x > 82), rim = innerWidth < 760 ? 6 : 13, X = hoop ? (x < 50 ? rim : 100 - rim) : Math.max(6, Math.min(94, x)), Y = hoop ? 50 : Math.max(16, Math.min(90, y)), T = shoot(X, Y); if (hoop && T) setTimeout(() => { const q = box.current?.getBoundingClientRect(); if (!q) return; navigator.vibrate?.(24); burst({ x: q.left + (q.width * X) / 100, y: q.top + (q.height * Y) / 100 }, 24, 1); }, T - 30);  return; } const i = document.createElement("i"); i.className = "ct-hit"; i.style.left = `${x}%`; i.style.top = `${y}%`; box.current!.firstElementChild!.append(i); setTimeout(() => i.remove(), 800); };
  useEffect(() => { if (!hasBall) return; const id = setTimeout(() => { pos.current = { x: 50, y: 74 }; shoot(s.id === "basket" ? 84 : 28, 48); }, 900); return () => clearTimeout(id); }, [s.id, hasBall]);
  return (
    <div className="ct">
      <div className="head" data-stage><h2 className="h2">{t.title}</h2><div className="pills scroll" role="radiogroup" aria-label={t.title}>{t.list.map((x, i) => <button key={x.id} className="pill" role="radio" aria-checked={i === at} onClick={() => setAt(i)}>{x.name}</button>)}</div></div>
      <div className="ct-in">
        <div className={`ct-floor ${s.id}`} ref={box} onPointerDown={tap}>
          <div className="ct-skin"><svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet" key={s.id} aria-hidden="true">{LINES[s.id].map((p, i) => <path key={i} d={p} pathLength={1} style={{ ["--i" as string]: i }} />)}</svg></div>
          {hasBall && <><div className={`ct-ball ${s.id}`} ref={ball} key={s.id}><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" />{s.id === "basket" ? <path d="M1 30h58M30 1v58M10 9c12 12 12 30 0 42M50 9c-12 12-12 30 0 42" /> : <path d="M30 30C20 18 22 8 30 1M30 30c-15 4-24 0-28-8M30 30c5 14 0 24-9 27M30 30c15-4 22-14 21-20M30 30c10 12 20 14 28 8" />}</svg></div><i className="ct-shadow" key={`${s.id}s`} /></>}
        </div>
        <div className="ct-card" key={s.id}>
          <div className="ct-pic corner"><Film name={s.film} alt={s.name} /></div>
          <div><h3 className="h2">{s.name}</h3><p>{s.text}</p>
            {slots.length > 0 ? <><b className="ct-when">{t.when}</b><ul>{slots.map((w, i) => <li key={i}><b>{d.short[w[0]]} <span className="ltr">{hour(w[2], lang)}</span></b> {d.names[w[4]]}</li>)}</ul></> : <p>{t.onAsk}</p>}
            <a className="btn yel" target="_blank" rel="noopener" href={wa(contact.whatsapp, fill(t.message, { sport: s.name }))}><Icon n="chat" s={21} />{t.ask}<Arrow /></a></div>
        </div>
      </div>
    </div>
  );
}
