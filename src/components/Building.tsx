"use client";
import { useState } from "react";
import Film from "./Film";

type W = { film: string; name: string; who: string };
/** The club's building on a Wednesday at 17:30: one lit window for each of the family. */
export default function Building({ time, list, foot }: { time: string; list: W[]; foot: W }) {
  const [at, setAt] = useState(-1), win = (w: W, i: number, k = "") => <button key={w.film} className={`bw ${k}${at === i ? " on" : ""}`} style={{ ["--i" as string]: Math.min(i, 4) }} onClick={() => setAt(at === i ? -1 : i)} aria-pressed={at === i}><Film name={w.film} alt="" /><span><small>{w.who}</small><b>{w.name}</b></span></button>;
  return (
    <div className="bg-h"><div className="bg-sign"><img src="/shield.svg" alt="" width={74} height={74} /><b className="ltr">{time}</b></div><div className="bg-w" data-stage>{list.map((w, i) => win(w, i))}{win(foot, 9, "wide")}</div><i className="bg-door" aria-hidden="true" /></div>
  );
}
