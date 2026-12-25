"use client";
import { useEffect, useState } from "react";
import { clubNow, hour } from "@/lib/clock";
/** Opening hours, with today in front of your eyes. */
export default function Week({ lang, days, hours, today }: { lang: string; days: string[]; hours: [string, string][]; today: string }) {
  const [d, setD] = useState(-1); useEffect(() => setD(clubNow().day), []);
  return <ul className="wk">{days.map((x, i) => <li key={x} className={i === d ? "on" : undefined}><b>{x}{i === d && <small>{today}</small>}</b><span className="ltr">{hour(hours[i][0], lang)} – {hour(hours[i][1], lang)}</span></li>)}</ul>;
}
