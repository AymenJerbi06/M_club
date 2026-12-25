import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { meta } from "@/lib/meta";
import Ems from "@/components/Ems";
import { Faq, Next, PageHero } from "@/components/Parts";
import Rack from "@/components/Rack";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.training, lang); return meta(lang, "/training", p.meta, p.desc); }

export default async function Training({ params }: P) {
  const { lang } = await params, p = pick(pages.training, lang), u = pick(ui, lang);
  return (
    <>
      <PageHero film="gym" title={p.title} line={p.line} facts={p.facts} edge="rubber" />
      <section className="sec light"><div className="wrap"><Rack t={p.rack} prev={u.prev} next={u.next} rtl={lang === "ar"} /></div></section>
      <section className="sec dark ems" id="ems"><div className="wrap"><Ems t={p.ems} minutes={u.minutes} /></div></section>
      <Faq lang={lang} list={p.faq} />
      <Next lang={lang} id="pool" />
    </>
  );
}
