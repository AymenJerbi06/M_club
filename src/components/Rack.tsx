"use client";
import { useRef, useState } from "react";
import { usePosters } from "@/lib/posters";
import Media from "./Media";
import Swap from "./Swap";
import { Arrow } from "./Icon";

type Zone = { id: string; kg: string; name: string; text: string; wide?: string; film?: string; photo?: string; tags: string[] };
/** The corners of the gym on a dumbbell rack: lift one and that corner opens. */
export default function Rack({ t, prev, next, rtl }: { t: { title: string; sub: string; zones: Zone[] }; prev: string; next: string; rtl: boolean }) {
  const list = [...t.zones].sort((a, b) => Number(a.kg) - Number(b.kg)), [at, setAt] = useState(list.findIndex((z) => z.id === "free")), x0 = useRef(0), z = list[at], go = (d: number) => setAt((i) => (i + d + list.length) % list.length);
  usePosters(t.zones);
  return (
    <div className="rk">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className="rk-view corner" onPointerDown={(e) => { x0.current = e.clientX; }} onPointerUp={(e) => { const d = e.clientX - x0.current; if (Math.abs(d) > 46) go((d < 0 ? 1 : -1) * (rtl ? -1 : 1)); }}>
        <Swap className="rk-pic" id={z.id}><Media wide={z.wide} film={z.film} photo={z.photo} alt={z.name} /></Swap>
        <div className="rk-txt" key={`t${z.id}`} aria-live="polite"><h3 className="h2">{z.name}</h3><p>{z.text}</p><ul>{z.tags.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="rk-nav"><button className="hc-b" onClick={() => go(-1)} aria-label={prev}><Arrow /></button><button className="hc-b nx" onClick={() => go(1)} aria-label={next}><Arrow /></button></div>
      </div>
      <div className="rk-rack" data-stage role="radiogroup" aria-label={t.sub}>
        {list.map((q, i) => <button key={q.id} role="radio" aria-checked={i === at} onClick={() => setAt(i)} style={{ ["--z" as string]: 0.82 + i * 0.05, ["--i" as string]: i }}><i className="hex"><b className="ltr">{q.kg}</b><small className="ltr">KG</small></i><span>{q.name}</span></button>)}
        <i className="rk-rail" aria-hidden="true" />
      </div>
    </div>
  );
}
