"use client";
import { useEffect, useState } from "react";
import { fill } from "@/lib/href";
import { hour, openNow } from "@/lib/clock";
/** A small lamp: open until 9 pm, or closed and back at 6:30 am. */
export default function OpenNow({ lang, open, closed }: { lang: string; open: string; closed: string }) {
  const [s, setS] = useState<{ open: boolean; at: string } | null>(null);
  useEffect(() => { const on = () => setS(openNow()); on(); const id = setInterval(on, 30000); return () => clearInterval(id); }, []);
  return <span className={`lamp${s?.open ? " yes" : ""}`} suppressHydrationWarning><i />{s ? fill(s.open ? open : closed, { h: `\u2068${hour(s.at, lang)}\u2069` }) : "\u00a0"}</span>;
}
