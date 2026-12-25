import Link from "next/link";
import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { CLASSES, HOURS, WEEK, weeklyCount } from "@/content/planning";
import { areas, board } from "@/content/ui";
import { hour } from "@/lib/clock";
import { href } from "@/lib/href";
import { meta } from "@/lib/meta";
import Building from "@/components/Building";
import Count from "@/components/Count";
import { Arrow } from "@/components/Icon";
import { PageHero } from "@/components/Parts";
import Pile from "@/components/Pile";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.about, lang); return meta(lang, "/about", p.meta, p.desc); }
const mins = (a: string, b: string) => Number(b.slice(0, 2)) * 60 + Number(b.slice(3)) - Number(a.slice(0, 2)) * 60 - Number(a.slice(3));

export default async function About({ params }: P) {
  const { lang } = await params, p = pick(pages.about, lang), c = p.count.list;
  const numbers = [
    { v: weeklyCount, l: c.classes }, { v: Math.floor(HOURS.reduce((s, [a, b]) => s + mins(a, b), 0) / 60), l: c.hours },
    { v: new Set(WEEK.flatMap((w) => w[6] ?? [])).size, l: c.people }, { v: Math.round(WEEK.filter((w) => w[4] === "nage").reduce((s, w) => s + mins(w[2], w[3]), 0) / 60), l: c.swim },
  ];
  return (
    <>
      <PageHero photo="members" title={p.title} line={p.line} facts={p.facts} edge="rubber" />
      <section className="sec light"><div className="wrap bld">
        <div className="bld-txt"><h2 className="h2">{p.story.title}</h2><p className="lead">{p.story.text}</p><Link className="btn ink" href={href(lang, "/classes#plan")}>{p.story.sign}<Arrow /></Link></div>
        <Building time={hour("17:30", lang)} list={[{ film: "kidswim", name: CLASSES.academy[lang], who: p.story.who[0] }, { film: "kids-p", name: CLASSES.kard[lang], who: p.story.who[1] }, { film: "dance", name: CLASSES.cardiodance[lang], who: p.story.who[2] }, { film: "gym-p", name: board.lanes.f[lang], who: p.story.who[3] }]} foot={{ film: "cantine-l", name: p.story.after, who: hour("18:30", lang) }} />
      </div></section>
      <section className="sec dark rubber"><div className="wrap"><div className="head" data-stage><h2 className="h2">{p.count.title}</h2></div><Count list={numbers} /></div></section>
      <section className="sec paper"><div className="wrap"><div className="head two" data-stage><h2 className="h2">{p.pile.title}</h2><p className="lead">{p.pile.sub}</p></div><Pile list={p.pile.list} /></div></section>
      <section className="sec light"><div className="wrap"><div className="head" data-stage><h2 className="h2">{p.roofs.title}</h2></div><nav className="rf" aria-label={p.roofs.title}>{pick(areas, lang).map((a) => <Link key={a.id} href={href(lang, a.href)}><b>{a.name}</b><span>{a.line}</span><Arrow /></Link>)}</nav></div></section>
    </>
  );
}
