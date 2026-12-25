import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { meta } from "@/lib/meta";
import { Faq, Next, PageHero } from "@/components/Parts";
import Ritual from "@/components/Ritual";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.spa, lang); return meta(lang, "/spa", p.meta, p.desc); }

export default async function Spa({ params }: P) {
  const { lang } = await params, p = pick(pages.spa, lang), u = pick(ui, lang);
  return (
    <div className="quiet">
      <PageHero quiet film="hammam" title={p.title} line={p.line} facts={p.facts} edge="mosaic" />
      <section className="sec warm"><div className="wrap"><Ritual t={p.ritual} dt={u.dt} from={u.from} /></div></section>
      <section className="alone"><div className="wrap"><h2 className="h2">{p.alone.title}</h2><ul>{p.alone.list.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
      <Faq lang={lang} list={p.faq} />
      <Next lang={lang} id="classes" />
    </div>
  );
}
