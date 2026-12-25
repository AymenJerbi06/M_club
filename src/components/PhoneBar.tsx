"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { Lang } from "@/content/lang";
import { href } from "@/lib/href";
import { stretch } from "@/lib/motion";
import Icon from "./Icon";

/** The glass bar of phones. A small weight plate rolls under the chosen item. */
export default function PhoneBar({ lang, items }: { lang: Lang; items: { id: string; href: string; name: string }[] }) {
  const path = usePathname() ?? "", here = "/" + path.split("/").slice(2).join("/"), at = items.findIndex((i) => i.href === here);
  const bar = useRef<HTMLElement>(null), [sel, setSel] = useState(at);
  useEffect(() => setSel(at), [at]);
  useEffect(() => stretch(bar.current?.querySelector(".bar-plate") ?? null), [sel]);
  useEffect(() => {
    let last = scrollY, turn = scrollY;
    const on = () => {
      const y = Math.max(0, scrollY), el = bar.current; if (!el) return;
      const first = document.querySelector<HTMLElement>("[data-first]"), low = first ? first.offsetHeight * 0.72 : 0;
      if ((y > last) !== (last > turn)) turn = last;
      const end = innerHeight + y > document.documentElement.scrollHeight - 40;
      if (y < low) el.classList.add("away"); else if (turn - y > 20 || y < low + 60 || end) el.classList.remove("away"); else if (y - turn > 60) el.classList.add("away");
      last = y;
    };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, [path]);
  return (
    <nav className="bar" ref={bar} style={{ ["--at" as string]: Math.max(0, sel) }} data-none={sel < 0 || undefined}>
      <i className="bar-plate" aria-hidden="true"><i /></i>
      {items.map((it, i) => (
        <Link key={it.id} href={href(lang, it.href)} aria-current={i === at ? "page" : undefined} className={i === sel ? "sel" : undefined} data-pass={it.id === "ticket" || undefined} onClick={() => { if (it.id !== "ticket") setSel(i); }}>
          <Icon n={it.id} s={23} /><span>{it.name}</span>
        </Link>
      ))}
    </nav>
  );
}
