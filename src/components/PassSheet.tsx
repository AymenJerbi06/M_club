"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/content/lang";
import Icon from "./Icon";
import Pass, { type PassText } from "./Pass";

/** The trial ticket within reach on every page: any link marked data-pass opens it instead of leaving the page. */
export default function PassSheet({ lang, t, days, close }: { lang: Lang; t: PassText; days: string[]; close: string }) {
  const ref = useRef<HTMLDialogElement>(null), [ready, setReady] = useState(false);
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("[data-pass]"); if (!a || e.metaKey || e.ctrlKey) return;
      const here = document.getElementById("essai"); // on the home page the ticket is already there: go to it
      e.preventDefault(); e.stopPropagation(); document.documentElement.classList.remove("locked");
      if (here) { document.querySelector<HTMLButtonElement>(".hd.open .hd-menu")?.click(); here.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      setReady(true); requestAnimationFrame(() => ref.current?.showModal());
    };
    document.addEventListener("click", on, true); return () => document.removeEventListener("click", on, true);
  }, []);
  const shut = () => { const d = ref.current; if (!d) return; d.classList.add("bye"); setTimeout(() => { d.classList.remove("bye"); d.close(); }, 260); };
  return (
    <dialog className="sheet" ref={ref} aria-label={t.title} onClick={(e) => { if (e.target === ref.current) shut(); }} onCancel={(e) => { e.preventDefault(); shut(); }}>
      {ready && <div className="sheet-in"><button className="sheet-x" onClick={shut} aria-label={close}><Icon n="close" s={24} /></button><Pass lang={lang} t={t} days={days} /></div>}
    </dialog>
  );
}
