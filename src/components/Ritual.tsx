"use client";
import { useRef, useState } from "react";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import Media from "./Media";
import Icon, { Arrow } from "./Icon";

type Step = { id: string; name: string; text: string; film?: string; photo?: string };
type T = { title: string; sub: string; steps: Step[]; packs: { id: string; name: string; price: string; from: boolean; steps: string[]; note: string }[]; valid: string; book: string; message: string };
/** The rituals of the hammam: choose one, and only its own arches open, in the order you will walk them. */
export default function Ritual({ t, dt, from }: { t: T; dt: string; from: string }) {
  const [at, setAt] = useState(0), p = t.packs[at], row = useRef<HTMLOListElement>(null), steps = p.steps.map((id) => t.steps.find((s) => s.id === id)!);
  return (
    <div className="rt">
      <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>
      <div className="rt-packs" role="radiogroup" aria-label={t.sub}>
        {t.packs.map((x, i) => <button key={x.id} role="radio" aria-checked={i === at} onClick={() => { setAt(i); row.current?.scrollTo({ left: 0 }); }}><b>{x.name}</b><span>{x.from && <small>{from} </small>}<em className="ltr">{x.price}</em> {dt}</span></button>)}
      </div>
      <div data-stage><ol className="rt-row" ref={row} key={p.id} style={{ ["--c" as string]: steps.length }}>
        {steps.map((s, i) => <li key={s.id} style={{ ["--i" as string]: i }}><div className="arch"><Media film={s.film} photo={s.photo} alt="" /></div><h3>{s.name}</h3><p>{s.text}</p></li>)}
      </ol></div>
      <div className="rt-end"><p><b>{p.note}.</b> {t.valid}</p><a className="btn ink" target="_blank" rel="noopener" href={wa(contact.spaWhatsapp, fill(t.message, { rituel: p.name }))}><Icon n="chat" s={21} />{t.book}<Arrow /></a></div>
    </div>
  );
}
