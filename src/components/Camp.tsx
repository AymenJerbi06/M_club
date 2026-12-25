"use client";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import { burst, fly } from "@/lib/motion";
import Icon, { Arrow } from "./Icon";

type T = { title: string; sub: string; snack: string; full: string; left: string; acts: string[]; ask: string; message: string };
/** A day at camp: five pieces to choose, a snack in the middle, and a child who sleeps well. */
export default function Camp({ t, from, to }: { t: T; from: string; to: string }) {
  const [day, setDay] = useState<number[]>([0]), [air, setAir] = useState<number[]>([]), full = day.length === 5, row = useRef<HTMLDivElement>(null), first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } if (full) burst(row.current, 34, 1.5); }, [full]);
  const flip = (i: number, from?: Element) => { if (day.includes(i)) { setDay((l) => l.filter((x) => x !== i)); return; } const at = day.length + air.length; if (at >= 5 || air.includes(i)) return; setAir((l) => [...l, i]); fly(from ?? null, row.current?.querySelectorAll(".cp-p")[at] ?? null, { size: 30, ms: 420 }).then(() => { setDay((l) => (l.includes(i) || l.length >= 5 ? l : [...l, i])); setAir((l) => l.filter((x) => x !== i)); }); };
  const piece = (k: number) => { const a = day[k]; return <button key={k} className={`cp-p${a === undefined ? " none" : ""}`} onClick={() => a !== undefined && flip(a)} disabled={a === undefined} aria-label={a === undefined ? fill(t.left, { n: String(5 - day.length) }) : t.acts[a]} style={{ ["--k" as string]: k }}>{a !== undefined && <span key={a}>{t.acts[a]}</span>}</button>; };
  return (
    <div className="cp">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className={`cp-day${full ? " full" : ""}`} data-stage><b className="ltr">{from}</b><div className="cp-row" ref={row}>{[0, 1, 2].map(piece)}<div className="cp-snack">{t.snack}</div>{[3, 4].map(piece)}</div><b className="ltr">{to}</b></div>
      <p className="cp-say" aria-live="polite" key={day.length}>{full ? t.full : fill(t.left, { n: String(5 - day.length) })}</p>
      <div className="pills">{t.acts.map((a, i) => <button key={a} className="pill" aria-pressed={day.includes(i) || air.includes(i)} disabled={full && !day.includes(i)} onClick={(e) => flip(i, e.currentTarget)}>{a}</button>)}</div>
      <a className="btn yel" target="_blank" rel="noopener" href={wa(contact.whatsapp, t.message)}><Icon n="chat" s={21} />{t.ask}<Arrow /></a>
    </div>
  );
}
