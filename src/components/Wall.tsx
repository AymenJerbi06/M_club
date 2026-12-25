"use client";
import { useEffect, useRef, useState } from "react";
import type { Coach } from "@/content/coaches";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import { hour } from "@/lib/clock";
import Icon from "./Icon";
import Jersey from "./Jersey";

type T = { title: string; sub: string; none: string; all: string; groups: Record<string, string> };
/** The club's locker room: every coach has a jersey with the number of the timetable; take one down to see their week. */
export default function Wall({ lang, t, list, ask, message, close }: { lang: string; t: T; list: Coach[]; ask: string; message: string; close: string }) {
  const [g, setG] = useState("all"), [sel, setSel] = useState<string | null>(null), card = useRef<HTMLDivElement>(null), c = list.find((x) => x.name === sel);
  useEffect(() => { const q = new URLSearchParams(location.search).get("c"); if (q && list.some((x) => x.name === q)) setSel(q); else if (innerWidth > 999) setSel(list[1].name); }, [list]);
  useEffect(() => { if (!sel) return; const k = (e: KeyboardEvent) => { if (e.key === "Escape" && innerWidth < 1000) setSel(null); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [sel]);
  return (
    <div className="wl">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className="pills scroll" role="group">{["all", ...Object.keys(t.groups)].map((k) => <button key={k} className="pill" aria-pressed={g === k} onClick={() => setG(k)}>{k === "all" ? t.all : t.groups[k]}</button>)}</div>
      <div className="wl-in">
        <ul className="wl-grid" data-stage>{list.map((x, i) => { const on = g === "all" || x.groups.includes(g); return <li key={x.name} className={on ? undefined : "out"} style={{ ["--i" as string]: (i % 7) + Math.floor(i / 7) }}><button onClick={() => setSel(sel === x.name && innerWidth < 1000 ? null : x.name)} aria-pressed={sel === x.name} tabIndex={on ? undefined : -1} aria-label={`${x.name}${x.n !== null ? `, ${x.n}` : ""}`}><i className="hang" /><Jersey n={x.n} name={x.name} kit={i} /></button></li>; })}</ul>
        {c && (
          <div className="wl-card" ref={card} key={c.name} role="region" aria-label={c.name}>
            <button className="bd-x" onClick={() => setSel(null)} aria-label={close}><Icon n="close" s={20} /></button>
            <div className="wl-js"><Jersey n={c.n} name={c.name} kit={list.indexOf(c)} /></div>
            <div><h3 className="h2">{c.name}</h3><p>{c.does}</p>
              {c.slots.length > 0 ? <ul>{c.slots.slice(0, 9).map((s, i) => <li key={i}><b>{s.day} <span className="ltr">{hour(s.from, lang)}</span></b>{s.name}</li>)}</ul> : <p className="wl-none">{t.none}</p>}
              <a className="btn yel" target="_blank" rel="noopener" href={wa(contact.whatsapp, fill(message, { but: "…", coach: c.name }))}><Icon n="chat" s={21} />{ask}</a></div>
          </div>
        )}
      </div>
    </div>
  );
}
