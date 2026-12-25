import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { contact, ui } from "@/content/ui";
import { wa } from "@/lib/href";
import { meta } from "@/lib/meta";
import Icon, { Arrow } from "@/components/Icon";
import { Next, PageHero } from "@/components/Parts";
import Stories from "@/components/Stories";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.events, lang); return meta(lang, "/events", p.meta, p.desc); }

export default async function Events({ params }: P) {
  const { lang } = await params, p = pick(pages.events, lang), u = pick(ui, lang);
  return (
    <>
      <PageHero photo="team" title={p.title} line={p.line} facts={p.facts} edge="flags" />
      <section className="sec paper"><div className="wrap"><div className="head two" data-stage><h2 className="h2">{p.wall.title}</h2><p className="lead">{p.wall.sub}</p></div><Stories list={p.wall.list} open={u.discover} close={u.close} prev={u.prev} next={u.next} rtl={lang === "ar"} /></div></section>
      <section className="sec soon rubber"><div className="wrap"><h2 className="h2">{p.soon.title}</h2><p className="lead">{p.soon.text}</p><div className="btns"><a className="btn yel" href={contact.instagram} target="_blank" rel="noopener"><Icon n="insta" s={22} />{p.soon.insta}<Arrow /></a><a className="btn" href={wa(contact.whatsapp, p.soon.message)} target="_blank" rel="noopener"><Icon n="chat" s={22} />{p.soon.ask}</a></div></div></section>
      <Next lang={lang} id="pool" />
    </>
  );
}
