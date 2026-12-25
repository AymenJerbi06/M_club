"use client";
import { useMemo, useRef, useState } from "react";
import type { Lang } from "@/content/lang";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import { hour } from "@/lib/clock";
import { fly } from "@/lib/motion";
import type { BoardData } from "./Board";
import Icon, { Arrow } from "./Icon";

type T = { title: string; sub: string; empty: string; clash: string; send: string; message: string; acts: { id: string; cls: string[]; name: string }[] };
const ICON: Record<string, string> = { swim: "swim", psy: "psy", gym: "rings", karate: "karate", self: "self", ballet: "ballet", zumba: "zumba", basket: "sports", drama: "drama" };
const m = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
/** Activities dropped on the puzzle mat of the week: which day to bring the child, and when two of them collide. */
export default function KidsWeek({ lang, t, d }: { lang: Lang; t: T; d: BoardData }) {
  const [on, setOn] = useState<string[]>(["swim", "gym"]), [mat, setMat] = useState<string[]>(["swim", "gym"]), floor = useRef<HTMLDivElement>(null);
  const flip = (id: string, from: Element) => {
    navigator.vibrate?.(10); if (on.includes(id)) { setOn((l) => l.filter((x) => x !== id)); setMat((l) => l.filter((x) => x !== id)); return; } setOn((l) => [...l, id]);
    const a = t.acts.find((x) => x.id === id)!, days = [...new Set(d.week.filter((w) => a.cls.includes(w[4])).map((w) => w[0]))], dot = from.querySelector("i"), color = getComputedStyle(from).getPropertyValue("--k");
    Promise.all(days.map((k) => fly(dot, floor.current?.children[k] ?? null, { color, size: 26, ms: 440 }))).then(() => setMat((l) => (l.includes(id) ? l : [...l, id])));
  };
  const week = useMemo(() => d.days.map((_, day) => d.week.filter((w) => w[0] === day).flatMap((w) => { const a = t.acts.find((x) => mat.includes(x.id) && x.cls.includes(w[4])); return a ? [{ id: a.id, name: a.id === "swim" ? a.name : d.names[w[4]], from: w[2], to: w[3] }] : []; }).sort((x, y) => m(x.from) - m(y.from))), [d, mat, t.acts]);
  const hits = (l: (typeof week)[number], i: number) => l.some((x, k) => k !== i && x.id !== l[i].id && m(x.from) < m(l[i].to) && m(l[i].from) < m(x.to)), clash = week.some((l) => l.some((_, i) => hits(l, i)));
  return (
    <div className="kw">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className="kw-acts" data-stage role="group" aria-label={t.sub}>{t.acts.map((a, i) => <button key={a.id} style={{ ["--i" as string]: i }} className={`kw-a ${a.id}`} aria-pressed={on.includes(a.id)} onClick={(e) => flip(a.id, e.currentTarget)}><i><Icon n={ICON[a.id]} s={28} w={1.9} /></i><b>{a.name}</b></button>)}</div>
      <div className="kw-mat" ref={floor}>{week.map((l, i) => <div key={i} className="kw-day"><b>{d.days[i]}</b><ul>{l.map((x, k) => <li key={x.id + x.from + x.name} className={`${x.id}${hits(l, k) ? " hit" : ""}`}><small className="ltr">{hour(x.from, lang)}</small>{x.name}</li>)}</ul></div>)}</div>
      <div className="kw-end" aria-live="polite"><p>{on.length === 0 ? t.empty : clash ? <><i className="kw-warn">!</i>{t.clash}</> : null}</p>{on.length > 0 && <a className="btn ink" target="_blank" rel="noopener" href={wa(contact.whatsapp, fill(t.message, { liste: on.map((id) => t.acts.find((a) => a.id === id)!.name).join(", ") }))}><Icon n="chat" s={21} />{t.send}<Arrow /></a>}</div>
    </div>
  );
}
