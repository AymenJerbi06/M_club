"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/content/lang";
import { contact } from "@/content/links";
import { fill, href, wa } from "@/lib/href";
import { clubNow, hour } from "@/lib/clock";
import { useKept } from "@/lib/kept";
import { stretch } from "@/lib/motion";
import Icon, { Arrow } from "./Icon";

export type Row = [day: number, lane: "p" | "f", from: string, to: string, cls: string, who: "m" | "w" | "a" | "k", coaches?: number[]];
export type BoardData = { week: Row[]; names: Record<string, string>; coaches: Record<number, string>; days: string[]; short: string[]; hours: [string, string][]; period: string };
type T = { title: string[]; sub: string; note: string; lanes: { p: string; f: string }; who: Record<"m" | "w" | "a" | "k", string>; now: string; closed: string; led: string; book: string; full: string; pickDay: string; none: string; message: string };
type Slot = { id: number; day: number; lane: "p" | "f"; a: number; b: number; from: string; to: string; cls: string; who: Row[5]; coaches: string[]; name: string };
const mins = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));

export const toSlots = (d: BoardData): Slot[] => d.week.map(([day, lane, from, to, cls, who, c], id) => ({ id, day, lane, from, to, a: mins(from), b: mins(to), cls, who, coaches: (c ?? []).map((n) => d.coaches[n]), name: d.names[cls] }));

/** Busy hours get more room than empty ones, so an evening with nine classes can still be read. */
function scale(list: Slot[], open: [string, string]) {
  const a = Math.min(mins(open[0]), ...list.map((s) => s.a)), b = Math.max(mins(open[1]), ...list.map((s) => s.b)), cut: number[] = [a];
  for (let h = Math.floor(a / 60) + 1; h * 60 < b; h++) cut.push(h * 60); cut.push(b);
  const w = cut.slice(1).map((e, i) => ((e - cut[i]) / 60) * (0.5 + 0.27 * Math.min(4, list.filter((s) => s.cls !== "nage" && s.a < e && s.b > cut[i]).length)));
  const sum = w.reduce((x, y) => x + y, 0), at = [0]; w.forEach((x, i) => at.push(at[i] + x / sum));
  return { a, b, cut, x: (m: number) => { const i = Math.max(0, Math.min(w.length - 1, cut.findIndex((c, k) => m < (cut[k + 1] ?? Infinity) && m >= c))); return at[i] + ((m - cut[i]) / (cut[i + 1] - cut[i])) * (at[i + 1] - at[i]); } };
}
const WIDE = 0.074; // no class is narrower than its name
function pack(list: Slot[], x: (m: number) => number) {
  const ends: number[] = [], row = new Map<number, number>();
  for (const s of [...list].sort((p, q) => p.a - q.a || q.b - p.b)) { const a = x(s.a); let r = ends.findIndex((e) => e <= a + 1e-6); if (r < 0) r = ends.length; ends[r] = Math.max(x(s.b), a + WIDE); row.set(s.id, r); }
  return { row, n: Math.max(1, ends.length) };
}

/** A day at the club in two lanes, the water and the floor, from the club's own timetable. */
export default function Board({ lang, d, t, parts, full = false, only, heading = "h2" }: { lang: Lang; d: BoardData; t: T; parts: string[]; full?: boolean; only?: string[] | null; heading?: "h2" | "none" }) {
  const slots = useMemo(() => toSlots(d), [d]), router = useRouter();
  const [day, setDay] = useState(0), [now, setNow] = useState<{ day: number; min: number } | null>(null), [part, setPart] = useState(2), [pick, setPick] = useState<Slot | null>(null), [kept, setWho] = useKept("who", "all"), [hit, setHit] = useState<string[] | null>(null);
  const box = useRef<HTMLDivElement>(null), days = useRef<HTMLDivElement>(null), tabs = useRef<HTMLDivElement>(null), pop = useRef<HTMLDivElement>(null), [spot, setSpot] = useState({ x: 0, y: 0, up: false });
  const want = only ?? hit, who = full ? kept : "all";

  useEffect(() => {
    const n = clubNow(), q = new URLSearchParams(location.search).get("c"); setNow(n); setDay(n.day); setPart(n.min < 690 ? 0 : n.min < 990 ? 1 : 2);
    if (full && q && d.names[q]) { setHit([q]); const s = [...slots].filter((x) => x.cls === q).sort((x, y) => (((x.day - n.day + 7) % 7) * 1440 + x.a) - (((y.day - n.day + 7) % 7) * 1440 + y.a))[0]; if (s) { setDay(s.day); setPart(s.a < 720 ? 0 : s.a < 1035 ? 1 : 2); } }
    const id = setInterval(() => setNow(clubNow()), 30000); return () => clearInterval(id);
  }, [full, d, slots]);
  // when a mood is chosen above, go to the first day that has it
  useEffect(() => { if (!only?.length) return; const n = clubNow(), s = slots.filter((x) => only.includes(x.cls)).sort((x, y) => (((x.day - n.day + 7) % 7) * 1440 + x.a) - (((y.day - n.day + 7) % 7) * 1440 + y.a)); const on = s.find((x) => x.day !== n.day || x.a > n.min) ?? s[0]; if (on) { setDay(on.day); setPart(on.a < 720 ? 0 : on.a < 1035 ? 1 : 2); } }, [only, slots]);
  useEffect(() => setPick(null), [day, part, who, want]);
  useEffect(() => stretch(days.current?.querySelector(":scope > i") ?? null), [day]);
  useEffect(() => stretch(tabs.current?.querySelector(":scope > i") ?? null), [part]);
  useEffect(() => {
    if (!pick) return; const off = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !pop.current?.contains(e.target as Node) && !(e.target as HTMLElement).closest(".bk")) setPick(null); };
    addEventListener("keydown", off); addEventListener("pointerdown", off); return () => { removeEventListener("keydown", off); removeEventListener("pointerdown", off); };
  }, [pick]);

  const today = slots.filter((s) => s.day === day && (who === "all" || (who === "m" ? s.who === "m" : who === "k" ? s.who === "k" || s.who === "a" : s.who === who)));
  const S = scale(slots.filter((s) => s.day === day), d.hours[day]), inPart = (s: Slot) => (part === 0 ? s.a < 720 : part === 1 ? s.a >= 720 && s.a < 1035 : s.a >= 1035), live = now?.day === day ? now.min : null;
  const lit = (s: Slot) => !want || want.includes(s.cls), pct = (x: number) => `${(x * 100).toFixed(2)}%`;
  const choose = (s: Slot, el: HTMLElement) => { const a = box.current!.getBoundingClientRect(), b = el.getBoundingClientRect(), W = 330; setSpot({ x: Math.max(0, Math.min(a.width - W, b.left - a.left + b.width / 2 - W / 2)), y: b.bottom - a.top + 10, up: b.bottom + 300 > innerHeight && b.top > 340 }); if (b.bottom + 300 > innerHeight && b.top > 340) setSpot((q) => ({ ...q, y: b.top - a.top - 10, up: true })); setPick(pick?.id === s.id ? null : s); };
  const chip = (s: Slot, style?: React.CSSProperties) => (
    <button key={s.id} className={`bk ${s.who}${lit(s) ? "" : " dim"}${pick?.id === s.id ? " on" : ""}${live !== null && live >= s.a && live < s.b ? " live" : ""}`} style={style} onClick={(e) => choose(s, e.currentTarget)} aria-label={`${s.name}, ${hour(s.from, lang)} – ${hour(s.to, lang)}, ${t.who[s.who]}`}>
      <small>{hour(s.from, lang)}</small><b>{s.name}</b>{s.coaches.length > 0 && <span>{s.coaches.join(", ")}</span>}
    </button>
  );
  const lane = (l: "p" | "f") => {
    const list = today.filter((s) => s.lane === l && s.cls !== "nage"), free = today.filter((s) => s.cls === "nage" && s.lane === l), P = pack(list, S.x);
    return (
      <div className={`bd-lane ${l}`} style={{ ["--n" as string]: P.n }}>
        <div className="bd-name"><Icon n={l === "p" ? "pool" : "gym"} s={26} /><b>{t.lanes[l]}</b></div>
        <div className="bd-track">
          {free.map((s) => <i className="bd-water" key={s.id} style={{ insetInlineStart: pct(S.x(s.a)), width: pct(S.x(s.b) - S.x(s.a)) }}><span>{s.name}</span></i>)}
          {list.map((s, i) => chip(s, { insetInlineStart: pct(S.x(s.a)), width: pct(Math.max(WIDE, S.x(s.b) - S.x(s.a))), ["--r" as string]: P.row.get(s.id), ["--i" as string]: i }))}
          {live !== null && live > S.a && live < S.b && <i className="bd-now" style={{ insetInlineStart: pct(S.x(live)) }}>{l === "p" && <span>{t.now}</span>}</i>}
        </div>
      </div>
    );
  };
  const mine = today.filter(inPart), times = [...new Set(mine.filter((s) => s.cls !== "nage").map((s) => s.a))].sort((x, y) => x - y);
  const waters = mine.filter((s) => s.cls === "nage"), allTimes = [...new Set([...times, ...waters.map((s) => s.a)])].sort((x, y) => x - y);
  const others = pick ? slots.filter((s) => s.cls === pick.cls && s.id !== pick.id && s.who === pick.who) : [];

  return (
    <div className={`bd${pick ? " picking" : ""}`} ref={box}>
      <div className="bd-head">
        {heading === "h2" && <h2 className="h2" key={day}><span className="up">{t.title[day]}</span></h2>}
        <div className="bd-days" ref={days} role="radiogroup" aria-label={t.pickDay} style={{ ["--d" as string]: day }}>
          <i aria-hidden="true"><i /></i>
          {d.short.map((n, i) => <button key={n} role="radio" aria-checked={i === day} aria-label={d.days[i]} onClick={() => setDay(i)} className={now?.day === i ? "today" : undefined}>{n}</button>)}
        </div>
      </div>
      {heading === "h2" && !full && <p className="lead">{t.sub}</p>}
      {full && <div className="pills scroll bd-who" role="group">{[["all", parts[3]], ["m", t.who.m], ["w", t.who.w], ["k", t.who.k]].map(([k, n]) => <button key={k} className={`pill ${k}`} aria-pressed={who === k} onClick={() => setWho(k)}>{n}</button>)}{hit && !only && <button className="pill hit" aria-pressed="true" onClick={() => { setHit(null); router.replace(location.pathname, { scroll: false }); }}>{d.names[hit[0]]}<Icon n="close" s={15} w={3} /></button>}</div>}

      <div data-stage>
      <div className="bd-wide" key={`w${day}${who}`}>
        <div className="bd-hours" aria-hidden="true">{S.cut.slice(0, -1).reduce<{ c: number; x: number }[]>((l, c) => { const x = S.x(c); if (!l.length || x - l[l.length - 1].x > 0.036) l.push({ c, x }); return l; }, []).map(({ c, x }) => <span key={c} style={{ insetInlineStart: pct(x) }}>{hour(`${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`, lang)}</span>)}</div>
        {lane("p")}{lane("f")}
      </div>

      <div className="bd-tall" key={`t${day}${part}${who}`}>
        <div className="bd-parts" ref={tabs} role="tablist">{parts.slice(0, 3).map((n, i) => <button key={n} role="tab" aria-selected={part === i} onClick={() => setPart(i)}>{n}</button>)}<i style={{ ["--p" as string]: part }} /></div>
        <div className="bd-zip">
          <div className="bd-tops"><b><Icon n="pool" s={21} />{t.lanes.p}</b><b><Icon n="gym" s={21} />{t.lanes.f}</b></div>
          {allTimes.length === 0 && <p className="bd-none">{day === 3 && part === 0 ? t.closed : t.none}</p>}
          {allTimes.map((a, i) => { const at = mine.filter((s) => s.a === a), f = at.find((s) => s.cls === "nage"), w = waters.some((s) => s.a <= a && s.b > a); return (
            <div className="bd-row" key={a} style={{ ["--i" as string]: i }}>
              <div className={`p${w ? " wet" : ""}`}>{f && <em>{f.name}<small>{hour(f.from, lang)}–{hour(f.to, lang)}</small></em>}{at.filter((s) => s.lane === "p" && s.cls !== "nage").map((s) => chip(s))}</div>
              <time className={live !== null && live >= a && live < (allTimes[i + 1] ?? a + 60) ? "now" : undefined}>{hour(at[0].from, lang)}</time>
              <div className="f">{at.filter((s) => s.lane === "f").map((s) => chip(s))}</div>
            </div>); })}
        </div>
      </div>

      </div>

      {day === 3 && <p className="bd-closed"><Icon n="pool" s={22} />{t.closed}</p>}
      <div className="bd-foot">
        <ul className="bd-key">{(["m", "w", "k", "a"] as const).map((k) => <li key={k} className={k}>{t.who[k]}</li>)}</ul>
        <p>{d.period}. {t.note}</p>
        {!full && <a className="btn ink" href={href(lang, "/classes")}>{t.full}<Arrow /></a>}
      </div>

      {pick && (
        <div className={`bd-pop${spot.up ? " up" : ""}`} ref={pop} role="dialog" aria-label={pick.name} style={{ left: spot.x, top: spot.y }} key={pick.id}>
          <button className="bd-x" onClick={() => setPick(null)} aria-label="×"><Icon n="close" s={20} /></button>
          <h3 className="h3">{pick.name}</h3>
          <p>{d.days[day]}, <span className="ltr">{hour(pick.from, lang)} – {hour(pick.to, lang)}</span></p>
          <p className="bd-meta"><span className={`tag ${pick.who}`}>{t.who[pick.who]}</span>{pick.coaches.length > 0 && <span>{t.led} {pick.coaches.join(", ")}</span>}</p>
          {others.length > 0 && <div className="bd-also">{others.slice(0, 8).map((s) => <button key={s.id} onClick={() => { setDay(s.day); setPart(s.a < 720 ? 0 : s.a < 1035 ? 1 : 2); if (full) setHit([s.cls]); }}>{d.short[s.day]} {hour(s.from, lang)}</button>)}</div>}
          <a className="btn yel" target="_blank" rel="noopener" href={wa(contact.whatsapp, fill(t.message, { cours: pick.name, jour: d.days[day], de: hour(pick.from, lang), a: hour(pick.to, lang) }))}><Icon n="chat" s={21} />{t.book}</a>
        </div>
      )}
    </div>
  );
}
