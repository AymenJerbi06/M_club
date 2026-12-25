import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { board } from "@/content/ui";
import { boardData } from "@/lib/board-data";
import { meta } from "@/lib/meta";
import { Next, PageHero } from "@/components/Parts";
import Plan from "@/components/Plan";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.classes, lang); return meta(lang, "/classes", p.meta, p.desc); }

export default async function Classes({ params }: P) {
  const { lang } = await params, p = pick(pages.classes, lang);
  return (
    <>
      <PageHero film="classes" title={p.title} line={p.line} facts={p.facts} edge="tape" />
      <Plan lang={lang} d={boardData(lang)} board={pick(board, lang)} parts={pick(board.parts, lang)} mood={p.mood} t={p.plan} />
      <Next lang={lang} id="coaching" />
    </>
  );
}
