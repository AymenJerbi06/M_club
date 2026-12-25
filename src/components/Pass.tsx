"use client";
import { useId, useState } from "react";
import { contact } from "@/content/links";
import { fill, wa } from "@/lib/href";
import type { Lang } from "@/content/lang";
import { useKept, useTyped } from "@/lib/kept";
import { wide } from "@/lib/wide";
import { burst } from "@/lib/motion";
import Icon, { Arrow } from "./Icon";

export type PassText = { title: string; sub: string; name: string; what: string; day: string; opts: string[]; anyDay: string; ticket: string; someone: string; send: string; or: string; tear: string; message: string; hello: string; helloName: string };

/** The trial-day ticket: it prints itself while the visitor answers, and tears when they send it. */
export default function Pass({ lang, t, days, title = true }: { lang: Lang; t: PassText; days: string[]; title?: boolean }) {
  const [name, setName] = useKept("name", ""), [what, setWhat] = useState(0), [day, setDay] = useState(-1), [torn, setTorn] = useState(false), id = useId();
  useTyped(`${id}n`, setName);
  const who = name.trim(), link = wa(contact.whatsapp, fill(t.message, { bonjour: who ? fill(t.helloName, { nom: who }) : t.hello, quoi: t.opts[what], jour: day < 0 ? t.anyDay : days[day] }));
  const send = (e: React.MouseEvent) => { const k = e.currentTarget.closest(".pass")?.querySelector(".tk-stub"); setTimeout(() => burst(k ?? null, 16, 0.8), 300); setTorn(true); setTimeout(() => setTorn(false), 2600); };
  return (
    <div className="pass">
      <div className="pass-form">
        {title && <h2 className="h2">{t.title}</h2>}
        <p className="lead">{t.sub}</p>
        <label className="field" htmlFor={`${id}n`}><span>{t.name}</span><input id={`${id}n`} value={name} maxLength={18} autoComplete="given-name" onChange={(e) => setName(e.target.value)} /></label>
        <fieldset><legend>{t.what}</legend><div className="pills">{t.opts.map((o, i) => <button type="button" key={o} className="pill" aria-pressed={what === i} onClick={() => setWhat(i)}>{o}</button>)}</div></fieldset>
        <fieldset><legend>{t.day}</legend><div className="pills days">{[t.anyDay, ...days].map((o, i) => <button type="button" key={o} className="pill" aria-pressed={day === i - 1} onClick={() => setDay(i - 1)}>{o}</button>)}</div></fieldset>
        <div className="pass-go"><a className="btn ink" href={link} target="_blank" rel="noopener" onClick={send}><Icon n="chat" s={22} />{t.send}<Arrow /></a><p>{t.or} <a href={contact.phoneHref} className="ltr">{contact.phone}</a></p></div>
      </div>
      <div className={`ticket${torn ? " torn" : ""}`} data-stage aria-hidden="true">
        <div className="tk-main">
          <div className="tk-top"><img src="/shield.svg" alt="" width={46} height={46} /><span className="ltr">M CLUB<br />SFAX</span></div>
          <p className="tk-for">{t.ticket}</p>
          <p className="tk-name" key={who ? "n" : "v"} style={{ ["--n" as string]: Math.max(4, wide(who || t.someone)) }}>{who || t.someone}</p>
          <dl><div key={`w${what}`}><dd>{t.opts[what]}</dd></div><div key={`d${day}`}><dd>{day < 0 ? t.anyDay : days[day]}</dd></div></dl>
        </div>
        <div className="tk-stub"><i /><span>{t.tear}</span></div>
      </div>
    </div>
  );
}
