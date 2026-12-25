"use client";
import { useRef, useState } from "react";
import { usePosters } from "@/lib/posters";
import Media from "./Media";

type T = { title: string; ask: string; list: { min: number; name: string; text: string; film?: string; photo?: string }[] };
/** How long have you got? A dish that is also a clock: turn the minutes, and the dish changes. */
export default function Dish({ t, unit, few }: { t: T; unit: string; few: string }) {
  const [at, setAt] = useState(0), box = useRef<HTMLDivElement>(null), held = useRef(false), x = t.list[at];
  usePosters(t.list);
  const turn = (e: React.PointerEvent) => { const b = box.current!.getBoundingClientRect(), a = (Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) * 180) / Math.PI, min = ((a + 360) % 360) / 6 || 60; let k = 0; t.list.forEach((q, i) => { const far = (v: number) => Math.min(Math.abs(v - min), 60 - Math.abs(v - min)); if (far(q.min) < far(t.list[k].min)) k = i; }); setAt(k); };
  return (
    <div className="ds" data-stage>
      <div className="ds-txt"><h2 className="h2">{t.title}</h2><div className="ds-list" role="radiogroup" aria-label={t.title}>{t.list.map((q, i) => <button key={q.min} role="radio" aria-checked={i === at} onClick={() => setAt(i)}><b className="ltr">{q.min}</b><span>{q.min <= 10 ? few : unit}</span></button>)}</div>
        <div className="ds-say" key={x.min} aria-live="polite"><h3 className="h2">{x.name}</h3><p>{x.text}</p></div><p className="ds-ask">{t.ask}</p></div>
      <div className="ds-plate" ref={box} style={{ ["--m" as string]: x.min }} onPointerDown={(e) => { held.current = true; e.currentTarget.setPointerCapture(e.pointerId); turn(e); }} onPointerMove={(e) => { if (held.current) turn(e); }} onPointerUp={() => { held.current = false; }} onPointerCancel={() => { held.current = false; }}>
        <svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="178" className="ds-ring" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M200 12v15" transform={`rotate(${i * 30} 200 200)`} />)}<circle cx="200" cy="200" r="178" pathLength="60" className="ds-arc" transform="rotate(-90 200 200)" /></svg>
        <div className="ds-food" key={x.min}><Media film={x.film} photo={x.photo} alt={x.name} /></div>
        <i className="ds-hand" aria-hidden="true"><i /></i>
      </div>
    </div>
  );
}
