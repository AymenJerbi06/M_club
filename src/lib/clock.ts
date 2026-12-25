import { HOURS } from "@/content/planning";
/** The time it is at the club, wherever the visitor is: day 0 = Monday, minutes since midnight. */
export function clubNow(at = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Tunis", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(at).map((x) => [x.type, x.value]));
  return { day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday), min: (Number(p.hour) % 24) * 60 + Number(p.minute) };
}
const m = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
/** Is the training floor open now, and until or from when. */
export function openNow() {
  const { day, min } = clubNow(), [a, b] = HOURS[day];
  if (min >= m(a) && min < m(b)) return { open: true, at: b, day };
  return { open: false, at: min < m(a) ? a : HOURS[(day + 1) % 7][0], day };
}
/** 18:30 is written 18h30 in French, 6:30 pm in English, 18:30 in Arabic. */
export function hour(s: string, lang: string) {
  if (lang === "fr") return s.replace(/^0/, "").replace(":", "h").replace(/h00$/, "h");
  if (lang === "en") { const h = Number(s.slice(0, 2)), r = s.slice(3); return `${h % 12 || 12}${r === "00" ? "" : ":" + r} ${h < 12 ? "am" : "pm"}`; }
  return s;
}
