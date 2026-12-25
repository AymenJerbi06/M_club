"use client";
import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/content/lang";
import { href } from "@/lib/href";
import { clubNow, hour } from "@/lib/clock";
import { usePosters } from "@/lib/posters";
import type { BoardData } from "./Board";
import Media from "./Media";
import { Arrow } from "./Icon";

type Lane = { id: string; cls: string[]; name: string; text: string; film?: string; photo?: string };
/** The pool seen from above: choose a lane, a swimmer sets off, and its real times appear. */
export default function Lanes({ lang, t, d, full }: { lang: Lang; t: { title: string; sub: string; when: string; women: string; list: Lane[] }; d: BoardData; full: string }) {
  const [at, setAt] = useState(0), [today, setToday] = useState(-1), l = t.list[at];
  useEffect(() => setToday(clubNow().day), []);
  usePosters(t.list);
  const times = useMemo(() => d.days.map((_, i) => d.week.filter((w) => w[0] === i && l.cls.includes(w[4]))), [d, l]);
  return (
    <div className="ln-w">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className="ln-grid">
        <div className="ln-pool corner" data-stage role="radiogroup" aria-label={t.title}>
          {t.list.map((x, i) => (
            <button key={x.id} className="lane" style={{ ["--i" as string]: i }} role="radio" aria-checked={i === at} onClick={() => setAt(i)}>
              <i className="ln-block">{i + 1}</i><b>{x.name}</b>{i === at && <i className="ln-swim" key={at} aria-hidden="true"><i /></i>}
            </button>
          ))}
        </div>
        <div className="ln-card" key={l.id}>
          <div className="ln-pic corner"><Media film={l.film} photo={l.photo} alt={l.name} /></div>
          <div className="ln-txt"><h3 className="h2">{l.name}</h3><p>{l.text}</p>
            <ul className="ln-times">{times.map((s, i) => s.length > 0 && <li key={i} className={i === today ? "today" : undefined}><b>{d.short[i]}</b>{s.map((w, k) => <span key={k}>{hour(w[2], lang)}{l.id === "nage" ? ` – ${hour(w[3], lang)}` : ""}{w[5] === "w" ? <em> {t.women}</em> : null}</span>)}</li>)}</ul>
            <a className="btn ink" href={href(lang, `/classes?c=${l.cls[0]}#plan`)}>{full}<Arrow /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
