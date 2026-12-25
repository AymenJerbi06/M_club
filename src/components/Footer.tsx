import Link from "next/link";
import { colon, LANGS, langName, pick, type Lang } from "@/content/lang";
import { areas, contact, ui } from "@/content/ui";
import { pages } from "@/content/pages";
import { href } from "@/lib/href";
import Icon from "./Icon";
import OpenNow from "./OpenNow";

export default function Footer({ lang }: { lang: Lang }) {
  const u = pick(ui, lang), h = pick(pages.contact.hours, lang);
  return (
    <footer className="ft rubber dark">
      <div className="wrap">
        <div className="ft-top">
          <p className="ft-motto" lang="fr" dir="ltr">Toujours<br />la famille.</p>
          <div className="ft-now"><OpenNow lang={lang} open={h.open} closed={h.closed} /><p>{u.footLine}</p>
            <div className="ft-call"><a className="btn yel" href={contact.phoneHref}><Icon n="phone" s={21} /><span className="ltr">{contact.phone}</span></a><a className="btn line" href={`https://wa.me/${contact.whatsapp}`}><Icon n="chat" s={21} />WhatsApp</a></div>
          </div>
        </div>
        <div className="ft-cols">
          <nav aria-label={u.footAreas}><h2>{u.footAreas}</h2><ul>{pick(areas, lang).map((a) => <li key={a.id}><Link href={href(lang, a.href)}>{a.name}</Link></li>)}</ul></nav>
          <nav aria-label={u.footClub}><h2>{u.footClub}</h2><ul>{[["/membership", u.membership], ["/classes", u.planning], ["/coaches", u.coaches], ["/events", u.events], ["/about", u.about]].map(([p, n]) => <li key={p}><Link href={href(lang, p)}>{n}</Link></li>)}</ul></nav>
          <div><h2>{u.footContact}</h2><ul>
            <li><a href={contact.map} target="_blank" rel="noopener">{u.address}</a></li>
            <li>{u.reception}{colon(lang)} <a href={contact.phoneHref} className="ltr">{contact.phone}</a> / <a href={contact.mobileHref} className="ltr">{contact.mobile}</a></li>
            <li>{u.spa}{colon(lang)} <a href={contact.spaPhoneHref} className="ltr">{contact.spaPhone}</a></li>
            <li><a href={contact.instagram} target="_blank" rel="noopener" className="ltr">{contact.instagramName}</a></li>
          </ul></div>
        </div>
        <div className="ft-end"><span className="ltr">M Club Fitness &amp; Spa, Sfax</span><nav aria-label={u.language}>{LANGS.map((l) => <a key={l} href={href(l, "/")} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>{langName[l]}</a>)}</nav></div>
      </div>
    </footer>
  );
}
