"use client";
import { useRef, useState } from "react";
/** The academy's four levels as the floor of the pool going down: the child's cap swims from one to the next. */
export default function Levels({ t, rtl }: { t: { title: string; sub: string; list: { name: string; text: string }[] }; rtl: boolean }) {
  const [at, setAt] = useState(0), box = useRef<HTMLDivElement>(null), held = useRef(false), n = t.list.length;
  const to = (x: number) => { const b = box.current!.getBoundingClientRect(), p = (x - b.left) / b.width; setAt(Math.max(0, Math.min(n - 1, Math.floor((rtl ? 1 - p : p) * n)))); };
  return (
    <div className="lv">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className="lv-pool" data-stage ref={box} style={{ ["--a" as string]: at }} onPointerDown={(e) => { held.current = true; to(e.clientX); }} onPointerMove={(e) => { if (held.current || e.pointerType === "mouse") to(e.clientX); }} onPointerUp={() => { held.current = false; }} onPointerCancel={() => { held.current = false; }}>
        <i className="lv-top" aria-hidden="true" /><i className="lv-floor" aria-hidden="true" />
        <div className="lv-kid" aria-hidden="true"><i><svg viewBox="0 0 90 60"><path d="M12 46c4-4 9-4 13 0s9 4 13 0 9-4 13 0 9 4 13 0 9-4 13 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /><circle cx="45" cy="27" r="17" fill="#c98f63" /><path d="M27 26a18 18 0 0 1 36 0c-9-5-27-5-36 0z" fill="#ffd000" /><path d="M45 8v10" stroke="#e6b800" strokeWidth="2.500" /><rect x="32" y="25" width="11" height="8" rx="4" fill="#1d1b16" /><rect x="47" y="25" width="11" height="8" rx="4" fill="#1d1b16" /><path d="M43 28h4" stroke="#1d1b16" strokeWidth="2.500" /></svg></i></div>
        {t.list.map((x, i) => <button key={x.name} className="lv-b" style={{ ["--d" as string]: [0.31, 0.18, 0.07, 0.07][i] ?? 0.07 }} aria-pressed={i === at} onClick={() => setAt(i)} onFocus={() => setAt(i)}><b>{x.name}</b></button>)}
      </div>
      <p className="lv-say" key={at} aria-live="polite"><b>{t.list[at].name}</b><span>{t.list[at].text}</span></p>
    </div>
  );
}
