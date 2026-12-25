import Link from "next/link";
import { pick, type Lang } from "@/content/lang";
import { areas, contact, ui } from "@/content/ui";
import { href } from "@/lib/href";
import Film from "./Film";
import Icon, { Arrow } from "./Icon";
import Spin from "./Spin";

/** The edge of a page's first screen, cut from the material of that area: lane rope, hammam mosaic, puzzle mat, lanyard, bunting… */
export type Material = "rope" | "mosaic" | "mat" | "lanyard" | "flags" | "line" | "rubber" | "tape" | "napkin";
export function Edge({ kind }: { kind: Material }) {
  if (kind === "mat") return <svg className="edge mat" aria-hidden="true" height="34"><defs><pattern id="matp" width="68" height="34" patternUnits="userSpaceOnUse"><path d="M0 34.500V21h23c2.500 0 2-3.500 0-6.500a11.500 11.500 0 1 1 22 0c-2 3-2.500 6.500 0 6.500h23v13.500z" fill="var(--next, #f4f1eb)" /></pattern></defs><rect width="100%" height="34" fill="url(#matp)" /></svg>;
  if (kind === "flags") return <svg className="edge flags" aria-hidden="true" height="64"><defs><pattern id="flagp" width="168" height="64" patternUnits="userSpaceOnUse"><path d="M0 7Q84 15 168 7" stroke="#f4f1eb" strokeWidth="3" fill="none" /><path d="M8 9h44L30 58z" fill="#ffd000" /><path d="M62 12h44L84 61z" fill="#f4f1eb" /><path d="M116 10h44l-22 49z" fill="#38342a" /></pattern></defs><rect width="100%" height="64" fill="url(#flagp)" /></svg>;
  if (kind === "lanyard") return <div className="edge lanyard" aria-hidden="true"><b>{"M CLUB   COACH   ".repeat(26)}</b></div>;
  return <div className={`edge ${kind}`} aria-hidden="true" />;
}

type HeroProps = { film?: string; photo?: string; title: string; line: string; facts: { v: string; l: string }[]; edge: Material; children?: React.ReactNode; quiet?: boolean };
/** First screen of the inner pages: the club's own film, one word, and what to know. */
export function PageHero({ film, photo, title, line, facts, edge, children, quiet }: HeroProps) {
  return (
    <section className={`ph dark${quiet ? " quiet" : ""}`} data-first>
      <div className="ph-film" aria-hidden="true">
        {film ? <><Film name={`${film}-l`} className="wide-only" /><Film name={`${film}-p`} className="tall-only" /></> : <img className="film" src={`/photo/${photo}.webp`} alt="" />}
      </div>
      <div className="ph-in wrap">
        <h1 className="ph-t" style={{ ["--w" as string]: Math.max(...title.split(" ").map((w) => w.length)), ["--c" as string]: title.length }}><span>{title}</span></h1>
        <p className="ph-line">{line}</p>{children}
        {facts.length > 0 && <ul className="ph-facts">{facts.map((f) => <li key={f.l}><b className={/^[\d+−–%/:. h]+$/.test(f.v) ? "ltr" : undefined}>{f.v}</b><span>{f.l}</span></li>)}</ul>}
      </div>
      <Edge kind={edge} />
    </section>
  );
}

export function Faq({ lang, list }: { lang: Lang; list: { q: string; a: string }[] }) {
  const u = pick(ui, lang);
  return (
    <section className="sec paper faq"><div className="wrap faq-in">
      <div><h2 className="h2">{u.faq}</h2><p className="lead">{u.faqMore}</p><a className="btn" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener"><Icon n="chat" s={21} />WhatsApp</a></div>
      <div>{list.map((f, i) => <details key={f.q} open={i === 0} name="faq"><summary><span>{f.q}</span><i><Icon n="plus" s={20} w={2.6} /></i></summary><p>{f.a}</p></details>)}</div>
    </div></section>
  );
}

/** How wide a word is in capitals, counted in ordinary letters: an M takes more room than an I. */
const wide = (s: string) => [...s].reduce((n, c) => n + (/[mw]/i.test(c) ? 1.45 : /[il .'’]/i.test(c) ? 0.55 : 1), 0);

/** The way out of a page is the way into the next area, seen through the middle of a plate. */
export function Next({ lang, id }: { lang: Lang; id: string }) {
  const u = pick(ui, lang), a = pick(areas, lang).find((x) => x.id === id)!;
  const film: Record<string, string> = { gym: "gym-p", pool: "pool-p", hammam: "steam", classes: "dance", coaching: "coaching-p", kids: "gymkids", sports: "basket", cantine: "cantine-p" };
  return (
    <section className="nx-a"><Link href={href(lang, a.href)} className="wrap">
      <span className="nx-txt"><small>{u.nextArea}</small><b className="h1" style={{ ["--c" as string]: wide(a.name) }}>{a.name}</b><span>{a.line}</span><i className="btn ink">{a.go}<Arrow /></i></span>
      <span className="nx-plate" aria-hidden="true"><Spin className="nx-ring"><img src="/tex/plate.webp" alt="" width={900} height={900} loading="lazy" /></Spin><span className="nx-eye"><Film name={film[id]} /></span></span>
    </Link></section>
  );
}
