"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/content/lang";
import { contact } from "@/content/links";
import { fill, href, wa } from "@/lib/href";
import { burst, fly, stretch } from "@/lib/motion";
import Icon, { Arrow } from "./Icon";

type Item = { id: string; need: string; name: string; plate: string };
export type BuilderText = { title: string; sub: string; items: Item[]; empty: string; access: Record<"fit" | "pool" | "all" | "add", string>; why: Record<"fit" | "pool" | "all" | "add", string>; plus: string; terms: { id: string; name: string; price: number }[]; term: string; ask: string; priceNote: string; send: string; more: string; message: string; clear: string; lift: string };

/** Pick what you want to do: the plates slide on the bar and the right membership comes out. */
export default function LoadBar({ lang, t, dt, month, from, link = true, bare = false }: { lang: Lang; t: BuilderText; dt: string; month: string; from: string; link?: boolean; bare?: boolean }) {
  const [on, setOn] = useState<string[]>(["gym"]), [bar, setBar] = useState<string[]>(["gym"]), [term, setTerm] = useState(0), rig = useRef<HTMLDivElement>(null), pick = useRef<HTMLDivElement>(null), terms = useRef<HTMLDivElement>(null);
  useEffect(() => stretch(terms.current?.querySelector("i") ?? null), [term]);
  const chosen = useMemo(() => on.map((id) => t.items.find((i) => i.id === id)!), [on, t.items]);
  const fit = chosen.some((i) => i.need === "fit"), pool = chosen.some((i) => i.need === "pool"), key = fit && pool ? "all" : fit ? "fit" : pool ? "pool" : chosen.length ? "add" : null, extra = chosen.filter((i) => i.need === "add");
  const play = (c: string, ms: number) => { const r = rig.current; if (!r) return; r.classList.remove("clank", "lift"); void r.offsetWidth; r.classList.add(c); setTimeout(() => r.classList.remove(c), ms); };
  const flip = (id: string) => {
    navigator.vibrate?.(12);
    if (on.includes(id)) { setOn((l) => l.filter((x) => x !== id)); setBar((l) => l.filter((x) => x !== id)); setTimeout(() => play("clank", 520), 60); return; }
    setOn((l) => [...l, id]); const b = pick.current?.querySelector(`[data-id="${id}"] > span`) ?? null, c = getComputedStyle(pick.current!.querySelector(`[data-id="${id}"] .dot`)!).getPropertyValue("--c") || undefined;
    const ends = rig.current ? [...rig.current.querySelectorAll(".bb-collar")] : [];
    Promise.all(ends.map((e) => fly(b, e, { color: c, size: innerWidth < 900 ? 24 : 38, ms: 370 }))).then(() => { setBar((l) => (l.includes(id) ? l : [...l, id])); setTimeout(() => { play("clank", 520); rig.current?.classList.add("dust"); setTimeout(() => rig.current?.classList.remove("dust"), 700); }, 350); });
  };
  const lift = () => { play("lift", 1750); navigator.vibrate?.([14, 900, 30]); setTimeout(() => { const r = rig.current; if (!r) return; r.querySelectorAll(".rig-post").forEach((x) => { const q = x.getBoundingClientRect(); burst({ x: q.left + q.width / 2, y: q.top + 34 }, 9, 0.42); }); }, 1400); };
  const side = (s: "l" | "r") => (
    <div className={`bb-side ${s}`} style={{ ["--m" as string]: bar.length }}>
      <i className="bb-sleeve" />
      {t.items.map((it) => { const k = bar.indexOf(it.id); return <i key={it.id} className={`bb-plate ${it.id}${k < 0 ? " off" : ""}`} style={{ ["--k" as string]: k < 0 ? 0 : k }}><span>{it.plate}</span></i>; })}
      <i className="bb-collar" />
    </div>
  );
  return (
    <div className="lb">
      {!bare && <div className="head two" data-stage><h2 className="h2">{t.title}</h2><p className="lead">{t.sub}</p></div>}
      <div className="rig" data-stage ref={rig} style={{ ["--load" as string]: bar.length }} onClick={lift} role="button" tabIndex={0} aria-label={t.lift} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lift(); } }}>
        <i className="rig-post l" /><i className="rig-post r" />
        <div className="bb"><i className="bb-shaft" />{side("l")}{side("r")}</div>
      </div>
      <div className="lb-grid">
        <div className="lb-pick" ref={pick} role="group" aria-label={t.sub}>
          {t.items.map((it) => <button key={it.id} data-id={it.id} className="lb-item" aria-pressed={on.includes(it.id)} onClick={() => flip(it.id)}><i className={`dot ${it.id}`} /><Icon n={it.id} s={25} /><b>{it.name}</b><span aria-hidden="true"><Icon n={on.includes(it.id) ? "check" : "plus"} s={17} w={3} /></span></button>)}
        </div>
        <div className="lb-out corner" aria-live="polite">
          {key ? (
            <>
              <h3 className="h2" key={key}><span className="up">{t.access[key]}</span></h3>
              <p>{t.why[key]}</p>
              {key !== "add" && extra.length > 0 && <p className="lb-plus">{t.plus} {extra.map((e) => e.name.toLocaleLowerCase(lang)).join(", ").replace(/ems/, "EMS")}</p>}
              {key !== "add" && <div className="lb-terms" ref={terms} role="radiogroup" aria-label={t.term} style={{ ["--t" as string]: term }}><i />{t.terms.map((x, i) => <button key={x.id} role="radio" aria-checked={term === i} onClick={() => setTerm(i)}>{x.name}</button>)}</div>}
              {key === "fit" ? <p className="lb-price" key={term}><small>{from}</small><b className="ltr">{t.terms[term].price}</b><span>{dt} {month}</span></p> : <p className="lb-ask">{t.ask}</p>}
              {key === "fit" && <p className="lb-note">{t.priceNote}</p>}
              <div className="lb-go"><a className="btn ink" target="_blank" rel="noopener" href={wa(contact.whatsapp, fill(t.message, { acces: t.access[key], duree: key === "add" ? "–" : t.terms[term].name, liste: chosen.map((c) => c.name).join(", ") }))}><Icon n="chat" s={21} />{t.send}</a>{link && <a className="btn line" href={href(lang, "/membership")}>{t.more}<Arrow /></a>}</div>
            </>
          ) : <p className="lb-empty">{t.empty}</p>}
        </div>
      </div>
    </div>
  );
}
