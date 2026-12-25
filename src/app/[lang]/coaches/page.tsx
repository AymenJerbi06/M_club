import { pick, type Lang } from "@/content/lang";
import { coachList } from "@/content/coaches";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { meta } from "@/lib/meta";
import Goals from "@/components/Goals";
import { Next, PageHero } from "@/components/Parts";
import Wall from "@/components/Wall";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.coaches, lang); return meta(lang, "/coaches", p.meta, p.desc); }

export default async function Coaches({ params }: P) {
  const { lang } = await params, p = pick(pages.coaches, lang), list = coachList(lang);
  return (
    <>
      <PageHero film="coaching" title={p.title} line={p.line} facts={p.facts} edge="lanyard" />
      <section className="sec locker" id="wall"><div className="wrap"><Wall lang={lang} t={p.wall} list={list} ask={p.one.cta} message={p.one.message} close={ui.close[lang]} /></div></section>
      <section className="sec light"><div className="wrap"><Goals t={p.one} numbers={Object.fromEntries(list.map((c) => [c.name, c.n]))} /></div></section>
      <Next lang={lang} id="kids" />
    </>
  );
}
