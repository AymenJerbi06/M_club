import { pick, type Lang } from "@/content/lang";
import { areas, board, builder, fog, home, pass, stories, ui } from "@/content/ui";
import { DAYS } from "@/content/planning";
import { boardData } from "@/lib/board-data";
import { meta } from "@/lib/meta";
import Board from "@/components/Board";
import Fog from "@/components/Fog";
import Hero from "@/components/Hero";
import LoadBar from "@/components/LoadBar";
import Pass from "@/components/Pass";
import Stories from "@/components/Stories";
import Tapes from "@/components/Tapes";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, h = pick(home, lang); return meta(lang, "/", h.title, h.desc); }

export default async function Home({ params }: P) {
  const { lang } = await params, h = pick(home, lang), u = pick(ui, lang), a = pick(areas, lang), s = pick(stories, lang);
  return (
    <>
      <Hero lang={lang} title={h.hero.title} about={h.title} sub={h.hero.sub} trial={u.trial} offers={h.hero.offers} roll={u.roll} prev={u.prev} next={u.next} areas={a} />
      <Tapes a={h.tape} b={h.tape2} />
      <section className="sec light day" id="planning"><div className="wrap"><Board lang={lang} d={boardData(lang)} t={pick(board, lang)} parts={pick(board.parts, lang)} /></div></section>
      <section className="sec dark rubber load" id="abonnement"><div className="wrap"><LoadBar lang={lang} t={pick(builder, lang)} dt={u.dt} month={u.perMonth} from={u.from} /></div></section>
      <Fog lang={lang} t={pick(fog, lang)} />
      <section className="sec paper" id="vie"><div className="wrap"><div className="head two" data-stage><h2 className="h2">{s.title}</h2><p className="lead">{s.sub}</p></div><Stories list={s.list} open={s.open} close={u.close} prev={u.prev} next={u.next} rtl={lang === "ar"} /></div></section>
      <section className="sec trial" id="essai"><div className="wrap"><Pass lang={lang} t={pick(pass, lang)} days={pick(DAYS, lang)} /></div></section>
    </>
  );
}
