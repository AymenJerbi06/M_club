import type { Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { dirOf, isLang, LANGS, pick } from "@/content/lang";
import { areas, contact, pass, ui } from "@/content/ui";
import { pages } from "@/content/pages";
import { CLASSES, COACH_NUMBERS, DAYS } from "@/content/planning";
import { href } from "@/lib/href";
import { SITE } from "@/lib/meta";
import Header from "@/components/Header";
import PhoneBar from "@/components/PhoneBar";
import Curtain from "@/components/Curtain";
import Footer from "@/components/Footer";
import PassSheet from "@/components/PassSheet";
import Stage from "@/components/Stage";
import "@/styles/base.css";
import "@/styles/chrome.css";
import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/motion.css";

// Montserrat and Nunito Sans as before, Alexandria for Arabic (open fonts, kept in the project so the site depends on nobody)
const display = localFont({ src: "../../fonts/montserrat.woff2", weight: "600 900", variable: "--font-display", display: "swap" });
const body = localFont({ src: "../../fonts/nunito-sans.woff2", weight: "400 900", variable: "--font-body", display: "swap" });
const arabic = localFont({ src: "../../fonts/alexandria-arabic.woff2", weight: "300 900", variable: "--font-ar-a", display: "swap", preload: false });
const arabicLatin = localFont({ src: "../../fonts/alexandria-latin.woff2", weight: "300 900", variable: "--font-ar-l", display: "swap", preload: false });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1d1b16" };
/** Other ways people write the same thing, in the languages and spellings of Sfax. */
const ALSO: Record<string, string> = {
  "/training": "musculation muscu fitness gym salle sport machine cardio crossfit حديد كمال أجسام رياضة", "/piscine": "natation nager swim swimming piscine pool aqua سباحة مسبح بيسين", "/spa": "hamam hammem hammam spa massage gommage sauna detente relax حمام مساج تدليك", "/classes": "planning horaire horaires cours emploi du temps schedule timetable توقيت حصص جدول", "/coaches": "coach entraineur prof trainer personal مدرب كوتش",
  "/kids": "enfant enfants bebe kids children camp ete club اطفال صغار", "/sports": "basket foot volley boxe mma karate ball رياضة كرة", "/cantine": "cafe restaurant manger food coffee snack cafeteria قهوة أكل مطعم", "/membership": "prix tarif tarifs abonnement abonnements cout promo offre price prices cost membership اشتراك سعر أسعار ثمن", "/events": "evenement fete event soiree competition حفل تظاهرة", "/about": "histoire equipe about club qui نادي", "/contact": "adresse telephone numero tel whatsapp carte map horaires ouvert contact address phone عنوان هاتف خريطة",
};
export const metadata = { metadataBase: new URL(SITE) };
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const u = pick(ui, lang), a = pick(areas, lang), p = pick(pages, lang);
  const club = [
    { href: "/classes", name: u.planning }, { href: "/membership", name: u.membership }, { href: "/coaches", name: u.coaches },
    { href: "/events", name: u.events }, { href: "/about", name: u.about }, { href: "/contact", name: u.visit },
  ];
  const find = {
    pages: [{ href: "/", name: u.home }, ...a.map((x) => ({ href: x.href, name: x.name, more: x.line, also: ALSO[x.href] })), ...club.map((x) => ({ ...x, also: ALSO[x.href] })), { href: "/training#ems", name: "EMS iMotion", more: p.training.ems.title }, { href: "/kids#camp", name: p.kids.camp.title, more: p.kids.camp.sub }]
      .filter((x, i, l) => l.findIndex((y) => y.href === x.href) === i),
    classes: Object.entries(pick(CLASSES, lang)).map(([id, name]) => ({ href: `/classes?c=${id}#plan`, name })),
    coaches: [...new Set([...Object.values(COACH_NUMBERS), "Wael", "Mehdi", "Hana"])].map((name) => ({ href: `/coaches?c=${encodeURIComponent(name)}#wall`, name })),
  };
  const org = {
    "@context": "https://schema.org", "@type": ["ExerciseGym", "HealthClub"], name: "M Club Fitness & Spa", url: SITE + href(lang, "/"), image: `${SITE}/og.jpg`, logo: `${SITE}/shield.svg`,
    telephone: ["+21674217600", "+21620650999"], address: { "@type": "PostalAddress", streetAddress: "Route Lafrane km 6.5, Immeuble Babylone", addressLocality: "Sfax", addressCountry: "TN" }, sameAs: [contact.instagram],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "06:30", closes: "21:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "06:30", closes: "19:30" }, { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "07:00", closes: "19:00" },
    ],
  };
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${display.variable} ${body.variable} ${arabic.variable} ${arabicLatin.variable}`} suppressHydrationWarning>
      <head>
        {/* decides before the first picture whether the opening plays: once per visit, never for people who avoid motion */}
        <script dangerouslySetInnerHTML={{ __html: `try{var d=document.documentElement;d.classList.add('js');setTimeout(function(){window.mclubStage||d.classList.remove('js')},6000);if(!sessionStorage.mclub_in&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!/bot|lighthouse/i.test(navigator.userAgent))d.classList.add('opening')}catch(e){}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body>
        <a className="skip" href="#main">{u.skip}</a>
        <Curtain />
        <Header lang={lang} u={{ menu: u.menu, close: u.close, language: u.language, find: u.find, findHint: u.findHint, findNone: u.findNone, found: u.found, areas: u.areas, trial: u.trial, call: u.call, address: u.address, club: u.about, home: u.home, whatsapp: u.whatsapp, directions: u.directions }} areas={a.map(({ id, href: h, name }) => ({ id, href: h, name }))} club={club} find={find} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer lang={lang} />
        <PhoneBar lang={lang} items={[{ id: "home", href: "/", name: u.home }, { id: "classes", href: "/classes", name: u.planning }, { id: "card", href: "/membership", name: u.membership }, { id: "ticket", href: "/#essai", name: u.trialShort }]} />
        <Stage />
        <PassSheet lang={lang} t={pick(pass, lang)} days={pick(DAYS, lang)} close={u.close} />
      </body>
    </html>
  );
}
