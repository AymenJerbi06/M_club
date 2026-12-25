"use client";
import { useState } from "react";
import Icon from "./Icon";
/** Google's map is asked for only when the visitor wants it. */
export default function MapBox({ src, title, show, note }: { src: string; title: string; show: string; note: string }) {
  const [on, setOn] = useState(false);
  return <div className="mp corner">{on ? <iframe src={src} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /> : <button onClick={() => setOn(true)}><i className="mp-road" aria-hidden="true" /><span className="mp-pin"><img src="/shield.svg" alt="" width={64} height={64} /></span><b className="btn yel"><Icon n="pin" s={20} />{show}</b><small>{note}</small></button>}</div>;
}
