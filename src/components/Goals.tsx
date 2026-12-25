"use client";
import { useState } from "react";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import Icon, { Arrow } from "./Icon";
import Jersey from "./Jersey";

type T = { title: string; sub: string; goals: { id: string; name: string; who: string[]; text: string }[]; packs: string; cta: string; with: string; message: string };
/** Say your goal, and the coaches for it walk out of the locker room. */
export default function Goals({ t, numbers }: { t: T; numbers: Record<string, number | null> }) {
  const [at, setAt] = useState(0), g = t.goals[at];
  return (
    <div className="gl">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className="gl-in">
        <div className="gl-list" role="radiogroup" aria-label={t.sub}>{t.goals.map((x, i) => <button key={x.id} role="radio" aria-checked={i === at} onClick={() => setAt(i)}><span>{x.name}</span><Arrow /></button>)}</div>
        <div className="gl-card corner" key={g.id} aria-live="polite">
          <div className="gl-js">{g.who.map((n, i) => <div key={n} style={{ ["--i" as string]: i }}><Jersey n={numbers[n] ?? null} name={n} kit={i} /></div>)}</div>
          <p className="gl-txt">{g.text}</p><p className="gl-pack">{t.packs}</p>
          <a className="btn ink" target="_blank" rel="noopener" href={wa(contact.whatsapp, fill(t.message, { but: g.name, coach: g.who.join(" / ") }))}><Icon n="chat" s={21} />{t.cta}<Arrow /></a>
        </div>
      </div>
    </div>
  );
}
