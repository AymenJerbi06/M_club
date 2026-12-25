"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LANGS, langName, langShort, type Lang } from "@/content/lang";
import { contact } from "@/content/links";
import { href } from "@/lib/href";
import Icon, { Arrow } from "./Icon";

type Item = { href: string; name: string; more?: string; also?: string };
type Props = {
  lang: Lang; areas: { id: string; href: string; name: string }[]; club: Item[]; find: { pages: Item[]; classes: Item[]; coaches: Item[] };
  u: Record<"menu" | "close" | "language" | "find" | "findHint" | "findNone" | "areas" | "trial" | "call" | "address" | "club" | "home" | "whatsapp" | "directions", string> & { found: { pages: string; classes: string; coaches: string } };
};
const POSTER: Record<string, string> = { gym: "/film/gym-l", pool: "/film/pool-l", hammam: "/photo/hammam", classes: "/film/classes-l", coaching: "/film/coaching-l", kids: "/film/kids-l", sports: "/film/sports-l", cantine: "/film/cantine-l" };

/** "Yôga", "yoga", "ioga": accents, capitals and one slip of the finger are forgiven. */
const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0652]/g, "").replace(/\u00a0/g, " ").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
function close(a: string, b: string) {
  if (b.startsWith(a)) return 0; if (a.length < 4) return 9;
  const w = b.slice(0, a.length + 1), d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(w.length).fill(0)]);
  for (let j = 1; j <= w.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= w.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === w[j - 1] ? 0 : 1));
  return Math.min(...d[a.length]);
}
function search(list: Item[], q: string) {
  const words = plain(q).split(/\s+/).filter(Boolean); if (!words.length) return [];
  return list.map((it) => {
    const name = plain(it.name).split(/[\s,()'’«».]+/), also = plain(it.also ?? "").split(" ").filter(Boolean), more = plain(it.more ?? "");
    let s = 0;
    for (const w of words) { const d = Math.min(...name.map((n) => close(w, n))); const g = also.length ? Math.min(...also.map((n) => close(w, n))) : 9; if (d <= (w.length > 6 ? 2 : 1)) s += d; else if (g <= 1) s += g + 0.5; else if (w.length > 2 && more.includes(w)) s += 2.5; else return null; }
    return { it, s };
  }).filter((x): x is { it: Item; s: number } => !!x).sort((a, b) => a.s - b.s).map((x) => x.it);
}

export default function Header({ lang, u, areas, club, find }: Props) {
  const path = usePathname() ?? `/${lang}`, here = "/" + path.split("/").slice(2).join("/");
  const [open, setOpen] = useState(false), [q, setQ] = useState("");
  const bar = useRef<HTMLElement>(null), menu = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null), btn = useRef<HTMLButtonElement>(null);

  // glass once the page has moved; on phones it steps aside on the way down and returns on the way up
  useEffect(() => {
    let last = scrollY, turn = scrollY;
    const on = () => {
      const y = Math.max(0, scrollY), el = bar.current; if (!el) return;
      if ((y > last) !== (last > turn)) turn = last;
      el.toggleAttribute("data-on", y > 24); if (y < 80 || turn - y > 24) el.removeAttribute("data-away"); else if (y - turn > 46) el.setAttribute("data-away", ""); last = y;
    };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const m = menu.current; if (!m) return; m.inert = !open; document.documentElement.classList.toggle("locked", open);
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
      if (e.key === "Tab") { const f = [btn.current!, ...m.querySelectorAll<HTMLElement>("a,button,input")]; const i = f.indexOf(document.activeElement as HTMLElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
    };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [open]);
  const got = useMemo(() => q.trim() ? { pages: search(find.pages, q).slice(0, 5), classes: search(find.classes, q).slice(0, 6), coaches: search(find.coaches, q).slice(0, 5) } : null, [q, find]);
  const none = got && !got.pages.length && !got.classes.length && !got.coaches.length;
  const show = (f: boolean) => { setOpen(true); if (f) setTimeout(() => input.current?.focus({ preventScroll: true }), 60); };
  const keep = (l: Lang) => { document.cookie = `mclub_lang=${l};path=/;max-age=31536000;samesite=lax`; };

  const langs = (
    <div className="langs" role="group" aria-label={u.language}>
      {LANGS.map((l) => <a key={l} href={href(l, here === "/" ? "/" : here)} hrefLang={l} lang={l} aria-label={langName[l]} aria-current={l === lang ? "true" : undefined} onClick={() => keep(l)}>{langShort[l]}</a>)}
      <i aria-hidden="true" style={{ ["--n" as string]: LANGS.indexOf(lang) }} />
    </div>
  );
  return (
    <>
      <header className={`hd${open ? " open" : ""}`} ref={bar}>
        <div className="hd-in">
          <Link className="brand" href={href(lang, "/")} aria-label={`M Club, ${u.home}`}><span className="disc"><img src="/shield.svg" alt="" width={34} height={34} /></span><b className="ltr">M CLUB</b></Link>
          <nav className="hd-nav" aria-label={u.areas}>
            {[...areas.filter((a) => ["gym", "pool", "hammam", "classes", "kids"].includes(a.id)), { id: "card", ...club[1] }].map((a) => <Link key={a.id} href={href(lang, a.href)} aria-current={here === a.href ? "page" : undefined}>{a.name}</Link>)}
          </nav>
          <div className="hd-act">
            <button className="hd-ic wide" onClick={() => show(true)} aria-label={u.find}><Icon n="search" s={22} /></button>
            {langs}
            <a className="btn yel hd-try" href={href(lang, "/#essai")} data-pass>{u.trial}</a>
            <button ref={btn} className="hd-menu" onClick={() => (open ? setOpen(false) : show(false))} aria-expanded={open} aria-controls="menu" aria-label={open ? u.close : u.menu}><i /><i /><i /></button>
          </div>
        </div>
      </header>
      <div id="menu" className={`menu rubber dark${open ? " open" : ""}`} ref={menu} role="dialog" aria-modal="true" aria-label={u.menu}>
        <div className="menu-in wrap">
          <form className="find" role="search" onSubmit={(e) => { e.preventDefault(); (menu.current?.querySelector(".found a") as HTMLElement | null)?.click(); }}>
            <Icon n="search" s={24} /><input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={u.findHint} aria-label={u.find} enterKeyHint="search" autoComplete="off" spellCheck={false} />
            {q && <button type="button" onClick={() => { setQ(""); input.current?.focus(); }} aria-label={u.close}><Icon n="close" s={20} /></button>}
          </form>
          {got ? (
            <div className="found" aria-live="polite">
              {none && <p className="none">{u.findNone}</p>}
              {(["pages", "classes", "coaches"] as const).map((k) => got[k].length > 0 && (
                <section key={k}><h2>{u.found[k]}</h2><ul>{got[k].map((x) => <li key={x.href}><a href={href(lang, x.href)}><b>{x.name}</b>{x.more && <span>{x.more}</span>}<Arrow /></a></li>)}</ul></section>
              ))}
            </div>
          ) : (
            <div className="menu-grid">
              <ul className="menu-areas">
                {areas.map((a, i) => (
                  <li key={a.id} style={{ ["--i" as string]: i }}><Link href={href(lang, a.href)} className="tile corner" aria-current={here === a.href ? "page" : undefined}><img src={`${POSTER[a.id]}.webp`} alt="" loading="lazy" /><span><Icon n={a.id} s={28} />{a.name}</span></Link></li>
                ))}
              </ul>
              <div className="menu-side">
                <ul>{club.map((c, i) => <li key={c.href} style={{ ["--i" as string]: i + 3 }}><Link href={href(lang, c.href)} aria-current={here === c.href ? "page" : undefined}>{c.name}<Arrow /></Link></li>)}</ul>
                <div className="menu-call"><a href={contact.phoneHref}><Icon n="phone" s={22} /><span className="ltr">{contact.phone}</span></a><a href={`https://wa.me/${contact.whatsapp}`}><Icon n="chat" s={22} /><span className="ltr">{contact.mobile}</span></a><a href={contact.instagram}><Icon n="insta" s={22} />Instagram</a></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
