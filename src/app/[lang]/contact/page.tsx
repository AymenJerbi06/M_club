import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { DAYS, HOURS } from "@/content/planning";
import { contact, ui } from "@/content/ui";
import { meta } from "@/lib/meta";
import Icon, { Arrow } from "@/components/Icon";
import MapBox from "@/components/MapBox";
import OpenNow from "@/components/OpenNow";
import Week from "@/components/Week";
import Write from "@/components/Write";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.contact, lang); return meta(lang, "/contact", p.meta, p.desc); }

export default async function Contact({ params }: P) {
  const { lang } = await params, p = pick(pages.contact, lang), u = pick(ui, lang);
  return (
    <>
      <section className="sec dark rubber co"><div className="wrap">
        <h1 className="h1">{p.title}</h1><p className="ph-line">{p.line}</p>
        <div className="co-in">
          <div className="co-call">
            <a href={contact.phoneHref}><Icon n="phone" s={30} /><span><small>{u.reception}</small><b className="ltr">{contact.phone}</b></span><Arrow /></a>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener"><Icon n="chat" s={30} /><span><small>WhatsApp</small><b className="ltr">{contact.mobile}</b></span><Arrow /></a>
            <a href={contact.spaPhoneHref}><Icon n="hammam" s={30} /><span><small>{u.spa}</small><b className="ltr">{contact.spaPhone}</b></span><Arrow /></a>
            <a href={contact.instagram} target="_blank" rel="noopener"><Icon n="insta" s={30} /><span><small>Instagram</small><b className="ltr long">{contact.instagramName}</b></span><Arrow /></a>
          </div>
          <div className="co-h"><h2 className="h3">{p.hours.title}</h2><OpenNow lang={lang} open={p.hours.open} closed={p.hours.closed} /><Week lang={lang} days={pick(DAYS, lang)} hours={HOURS} today={p.hours.today} /><p>{p.hours.note}</p></div>
        </div>
      </div></section>
      <section className="sec light"><div className="wrap"><div className="mp-top"><div><h2 className="h2">{p.map.title}</h2><p className="lead">{u.address}</p></div><a className="btn ink" href={contact.map} target="_blank" rel="noopener"><Icon n="pin" s={21} />{u.directions}<Arrow /></a></div><MapBox src={contact.mapEmbed} title={p.map.title} show={p.map.show} note={p.map.note} /></div></section>
      <section className="sec writing"><div className="wrap"><Write t={p.write} /></div></section>
    </>
  );
}
