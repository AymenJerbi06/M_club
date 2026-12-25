import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { builder, ui } from "@/content/ui";
import { meta } from "@/lib/meta";
import LoadBar from "@/components/LoadBar";
import { Faq, Next } from "@/components/Parts";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.membership, lang); return meta(lang, "/membership", p.meta, p.desc); }

export default async function Membership({ params }: P) {
  const { lang } = await params, p = pick(pages.membership, lang), u = pick(ui, lang), t = p.table;
  return (
    <>
      <section className="sec dark rubber load mb"><div className="wrap">
        <div className="mb-head"><h1 className="h1">{p.title}</h1><p className="ph-line">{p.line}</p></div>
        <LoadBar bare link={false} lang={lang} t={pick(builder, lang)} dt={u.dt} month={u.perMonth} from={u.from} />
      </div></section>
      <section className="sec light"><div className="wrap"><div className="head" data-stage><h2 className="h2">{t.title}</h2></div>
        <table className="ac"><colgroup><col /><col /><col /><col /></colgroup><thead><tr><td />{t.cols.map((c) => <th key={c.id} scope="col" className={c.id}>{c.name}</th>)}</tr></thead>
          <tbody>{t.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th>{t.cols.map((c) => <td key={c.id} className={c.id}><span className="vh">{r.on.includes(c.id) ? t.yes : t.no}</span><i className={r.on.includes(c.id) ? "on-p" : "off-p"} aria-hidden="true" /></td>)}</tr>)}</tbody></table>
      </div></section>
      <section className="sec paper"><div className="wrap"><div className="head" data-stage><h2 className="h2">{p.deals.title}</h2></div>
        <ul className="dl">{p.deals.list.map((d) => <li key={d.n} className="corner"><b className="ltr">{d.v}</b><h3>{d.n}</h3><p>{d.d}</p></li>)}</ul><p className="dl-note">{p.deals.note}</p></div></section>
      <Faq lang={lang} list={p.faq} />
      <Next lang={lang} id="gym" />
    </>
  );
}
