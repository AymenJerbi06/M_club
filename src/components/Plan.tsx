"use client";
import { useEffect, useMemo, useState } from "react";
import { arCount, colon, type Lang } from "@/content/lang";
import { fill, wa } from "@/lib/href";
import { clubNow, hour } from "@/lib/clock";
import { usePosters } from "@/lib/posters";
import Board, { toSlots, type BoardData } from "./Board";
import Media from "./Media";
import Swap from "./Swap";
import Icon, { Arrow } from "./Icon";

type Mood = { title: string; list: { id: string; name: string; cls: string[]; text: string; wide?: string; film?: string; photo?: string }[]; count: string; next: string; see: string };
type PlanT = { title: string; all: string; forWho: string; family: string; familyText: string; people: { id: string; name: string }[]; found: string; nothing: string; two: string; share: string; floor: string };
type Props = { lang: Lang; d: BoardData; board: React.ComponentProps<typeof Board>["t"]; parts: string[]; mood: Mood; t: PlanT };

const mins = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));

/** The classes page: a mood that picks the classes, the whole week, and a mode that finds an hour for the family. */
export default function Plan({ lang, d, board, parts, mood, t }: Props) {
  const [at, setAt] = useState(0), [only, setOnly] = useState<string[] | null>(null), [fam, setFam] = useState(false), [who, setWho] = useState<string[]>(["k", "w"]), [now, setNow] = useState<{ day: number; min: number } | null>(null);
  const slots = useMemo(() => toSlots(d), [d]), m = mood.list[at];
  usePosters(mood.list);
  useEffect(() => { setNow(clubNow()); if (location.hash === "#famille") { setFam(true); document.getElementById("plan")?.scrollIntoView(); } }, []);
  const mine = slots.filter((s) => m.cls.includes(s.cls)), wait = (s: { day: number; a: number }) => { const n = now ?? { day: 0, min: 0 }; return ((s.day - n.day) * 1440 + s.a - n.min + 10080) % 10080; }, soon = now ? [...mine].sort((a, b) => wait(a) - wait(b))[0] : null;

  // family mode: start from a class of the first person, and give everyone else something that starts at most half an hour apart
  const plans = useMemo(() => {
    const fits = (p: string) => (s: (typeof slots)[number]) => p === "k" ? s.who === "k" || s.who === "a" : p === "w" ? (s.who === "m" || s.who === "w") && s.cls !== "nage" : p === "h" ? s.who === "m" && s.cls !== "nage" : s.lane === "p" && (s.who === "m" || s.who === "w");
    const open = (day: number, a: number) => a >= mins(d.hours[day][0]) && a + 60 <= mins(d.hours[day][1]);
    const lead = who.includes("k") ? "k" : who.includes("w") ? "w" : who[0], rest = who.filter((x) => x !== lead); if (who.length < 2) return [];
    const best = new Map<string, { day: number; a: number; score: number; rows: { p: string; name: string; from: string }[] }>();
    for (const s of slots.filter(fits(lead))) {
      const rows = [{ p: lead, name: s.name, from: s.from }], used = new Set([s.id]); let score = 0, ok = true;
      for (const p of rest) {
        const o = slots.filter((x) => x.day === s.day && !used.has(x.id) && fits(p)(x) && (x.cls === "nage" ? x.a <= s.a && x.b >= s.a + 45 : Math.abs(x.a - s.a) <= 30)).sort((x, y) => Math.abs(x.cls === "nage" ? 8 : x.a - s.a) - Math.abs(y.cls === "nage" ? 8 : y.a - s.a) || (p === "w" ? Number(y.who === "w") - Number(x.who === "w") : 0))[0];
        if (!o) { if (p !== "s" && open(s.day, s.a)) { rows.push({ p, name: t.floor, from: s.from }); score += 40; continue; } ok = false; break; } used.add(o.id); rows.push({ p, name: o.name, from: o.cls === "nage" ? s.from : o.from }); score += o.cls === "nage" ? 6 : Math.abs(o.a - s.a);
      }
      if (!ok) continue; const key = `${s.day}-${s.a}`, had = best.get(key); if (!had || score < had.score) best.set(key, { day: s.day, a: s.a, score, rows });
    }
    return [...best.values()].sort((x, y) => x.score - y.score || x.day - y.day || x.a - y.a).slice(0, 6).sort((x, y) => x.day - y.day || x.a - y.a);
  }, [slots, who, d.hours, t.floor]);
  const name = (id: string) => t.people.find((p) => p.id === id)!.name;

  return (
    <>
      <section className="mood dark"><Swap className="mood-pic" id={m.id}><Media wide={m.wide} film={m.film} photo={m.photo} /></Swap>
        <div className="wrap mood-in">
          <h2>{mood.title}</h2>
          <div className="mood-list" role="radiogroup" aria-label={mood.title}>{mood.list.map((x, i) => <button key={x.id} role="radio" aria-checked={i === at} onClick={() => setAt(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setAt(i); }}>{x.name}</button>)}</div>
          <div className="mood-txt" key={`t${m.id}`}><p>{m.text}</p><p><b>{fill(mood.count, { n: lang === "ar" ? arCount(mine.length, ["مرّة واحدة", "مرّتان", "مرّات", "مرّة"]) : String(mine.length) })}.</b> {soon && <>{mood.next}{colon(lang)} {d.days[soon.day]} <span className="ltr">{hour(soon.from, lang)}</span>, {soon.name}</>}</p>
            <button className="btn yel" onClick={() => { setOnly(m.cls); setFam(false); document.getElementById("plan")?.scrollIntoView({ behavior: "smooth" }); }}>{mood.see}<Arrow /></button></div>
        </div>
      </section>
      <section className="sec light" id="plan"><div className="wrap">
        <div className="pl-top"><h2 className="h2">{fam ? t.family : t.title}</h2>
          <button className="pl-fam" role="switch" aria-checked={fam} onClick={() => setFam((v) => !v)}><i><i /></i><span><b>{t.family}</b><small>{t.familyText}</small></span></button></div>
        {fam ? (
          <div className="fam">
            <div className="fam-who" role="group" aria-label={t.familyText}>{t.people.map((p) => <button key={p.id} aria-pressed={who.includes(p.id)} onClick={() => setWho((l) => (l.includes(p.id) ? l.filter((x) => x !== p.id) : [...l, p.id]))}><Icon n={{ k: "kids", w: "classes", h: "gym", s: "pool" }[p.id]!} s={30} /><b>{p.name}</b></button>)}</div>
            <p className="fam-say" aria-live="polite">{who.length < 2 ? t.two : plans.length ? t.found : t.nothing}</p>
            <ul className="fam-out" key={who.join("")}>{plans.map((p, i) => <li key={`${p.day}${p.a}`} className="corner" style={{ ["--i" as string]: i }}><b>{d.days[p.day]}<span className="ltr">{hour(p.rows[0].from, lang)}</span></b><ul>{p.rows.map((r) => <li key={r.p}><small>{name(r.p)}</small><span>{r.name}{r.from !== p.rows[0].from && <em className="ltr"> {hour(r.from, lang)}</em>}</span></li>)}</ul><a href={wa("", `${d.days[p.day]} ${hour(p.rows[0].from, lang)}, M Club: ${p.rows.map((r) => `${name(r.p)} → ${r.name}`).join(", ")}`)} target="_blank" rel="noopener"><Icon n="chat" s={19} />{t.share}</a></li>)}</ul>
          </div>
        ) : (
          <>{only && <button className="pill hit pl-only" onClick={() => setOnly(null)}>{mood.list.find((x) => x.cls === only)?.name}<Icon n="close" s={15} w={3} /></button>}<Board lang={lang} d={d} t={board} parts={parts} full only={only} heading="none" /></>
        )}
      </div></section>
    </>
  );
}
