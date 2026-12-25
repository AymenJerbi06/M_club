"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Film from "./Film";
import Icon, { Arrow } from "./Icon";

export type Story = { film: string; name: string; text: string; kind?: string };

/** Short films of the club, opened full screen like the stories of a phone. */
export default function Stories({ list, open, close, prev, next, rtl }: { list: Story[]; open: string; close: string; prev: string; next: string; rtl: boolean }) {
  const [at, setAt] = useState(-1), [held, setHeld] = useState(false), dlg = useRef<HTMLDialogElement>(null), row = useRef<HTMLUListElement>(null), t0 = useRef({ x: 0, y: 0, t: 0 });
  const show = at >= 0, go = useCallback((d: number) => setAt((i) => (i + d < 0 ? 0 : i + d >= list.length ? -1 : i + d)), [list.length]);
  useEffect(() => { const d = dlg.current!; if (show && !d.open) d.showModal(); if (!show && d.open) d.close(); document.documentElement.classList.toggle("locked", show); return () => document.documentElement.classList.remove("locked"); }, [show]);
  useEffect(() => { if (!show) return; const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(rtl ? -1 : 1); if (e.key === "ArrowLeft") go(rtl ? 1 : -1); if (e.key === " ") { e.preventDefault(); setHeld((h) => !h); } }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [show, go, rtl]);
  const slide = (d: number) => { const r = row.current!, w = r.firstElementChild!.getBoundingClientRect().width + 14; r.scrollBy({ left: d * (rtl ? -1 : 1) * w * Math.max(1, Math.floor(r.clientWidth / w) - 1), behavior: "smooth" }); };
  const s = list[Math.max(0, at)];
  return (
    <>
      <div className="st">
        <ul ref={row} data-stage>{list.map((x, i) => <li key={x.film} style={{ ["--i" as string]: Math.min(i, 5) }}><button className="st-card corner" onClick={() => setAt(i)} aria-label={`${open}: ${x.name}`}><Film name={x.film} /><span>{x.kind && <small>{x.kind}</small>}<b>{x.name}</b></span><i><Icon n="play" s={22} w={2.2} /></i></button></li>)}</ul>
        <div className="st-nav"><button className="hc-b" onClick={() => slide(-1)} aria-label={prev}><Arrow /></button><button className="hc-b nx" onClick={() => slide(1)} aria-label={next}><Arrow /></button></div>
      </div>
      <dialog className="sv" ref={dlg} aria-label={s.name} onClose={() => setAt(-1)} onClick={(e) => { if (e.target === dlg.current) setAt(-1); }}>
        {show && (
          <div className={`sv-in${held ? " held" : ""}`} onPointerDown={(e) => { t0.current = { x: e.clientX, y: e.clientY, t: performance.now() }; setHeld(true); }} onPointerUp={(e) => { setHeld(false); const o = t0.current, dx = e.clientX - o.x, dy = e.clientY - o.y; if ((e.target as HTMLElement).closest("button")) return; if (dy > 80 && dy > Math.abs(dx)) return setAt(-1); if (Math.abs(dx) > 45) return go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1)); if (performance.now() - o.t < 320) { const b = e.currentTarget.getBoundingClientRect(), left = (e.clientX - b.left) / b.width < 0.32; go(left === !rtl ? -1 : 1); } }} onPointerCancel={() => setHeld(false)}>
            <Film key={s.film} name={s.film} className="sv-film" />
            <div className="sv-bars" aria-hidden="true">{list.map((x, i) => <i key={x.film} className={i < at ? "past" : i === at ? "cur" : ""}>{i === at && <b key={at} onAnimationEnd={() => go(1)} />}</i>)}</div>
            <button className="sv-x" onClick={() => setAt(-1)} aria-label={close}><Icon n="close" s={25} w={2} /></button>
            <div className="sv-txt" key={`t${at}`}>{s.kind && <small>{s.kind}</small>}<h3 className="h2">{s.name}</h3><p>{s.text}</p></div>
            <button className="sv-nav p" onClick={() => go(-1)} aria-label={prev} disabled={at === 0}><Arrow /></button><button className="sv-nav n" onClick={() => go(1)} aria-label={next}><Arrow /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
