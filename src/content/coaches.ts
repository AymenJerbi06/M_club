import { t, type Lang, type T3 } from "./lang";
import { CLASSES, COACH_NUMBERS, DAYS_SHORT, WEEK } from "./planning";

/** What a coach does besides the week's group classes (from the club's catalogue). */
const MORE: Record<string, T3> = {
  Ahmed: t("Force, hybride, coaching personnel", "Strength, hybrid, personal coaching", "قوّة وهايبرد وتدريب شخصي"),
  Sirine: t("EMS, coaching personnel, karaté", "EMS, personal coaching, karate", "EMS وتدريب شخصي وكاراتيه"),
  Amine: t("EMS, hybride, circuits", "EMS, hybrid, circuits", "EMS وهايبرد ودوائر تدريبية"),
  Yassine: t("Leçons particulières de natation", "Private swimming lessons", "دروس سباحة خاصّة"),
  Makki: t("Boxe, MMA, arts martiaux", "Boxing, MMA, martial arts", "ملاكمة وMMA وفنون قتالية"),
  Oussema: t("CrossFit, coaching personnel", "CrossFit, personal coaching", "كروسفيت وتدريب شخصي"),
  Wael: t("Coaching personnel, hybride", "Personal coaching, hybrid", "تدريب شخصي وهايبرد"),
  Mehdi: t("Gymnastique, enfants et juniors", "Gymnastics, kids and juniors", "جمباز الأطفال والناشئين"),
  Hana: t("Zumba, danse orientale", "Zumba, oriental dance", "زومبا ورقص شرقي"),
  Med: t("Yoga, au sol et dans les airs", "Yoga, on the floor and in the air", "يوغا على الأرض وفي الهواء"),
};
const GROUP: Record<string, string> = Object.fromEntries(Object.entries({
  water: "aquagym aquabike watfit aquadyn aquamob app4 academy", power: "circuit circuithiit cross trx sculpt hiitstep hiitride workout military caf cardiohiit cardio cardiotr cardiomix cardiostep spinning cycling minceur",
  body: "yoga yogaflow yogaair pilates gymball", dance: "oriental zumba cardiodance freestyle ballet1 ballet2 zumbak", fight: "martial kard kara selfd",
}).flatMap(([g, l]) => l.split(" ").map((c) => [c, g])));
const EXTRA: Record<string, string[]> = { Wael: ["power"], Mehdi: ["kids"], Hana: ["dance"], Ahmed: ["power"], Amine: ["power"], Oussema: ["power"], Yassine: ["water"] };

export type Coach = { n: number | null; name: string; groups: string[]; does: string; slots: { day: string; from: string; name: string }[] };
export function coachList(lang: Lang): Coach[] {
  const all: [number | null, string][] = [...Object.entries(COACH_NUMBERS).map(([n, name]) => [Number(n), name] as [number, string]), [null, "Wael"], [null, "Mehdi"], [null, "Hana"]];
  return all.map(([n, name]) => {
    const mine = WEEK.filter((w) => n !== null && w[6]?.includes(n)).sort((a, b) => a[0] - b[0] || a[2].localeCompare(b[2])), groups = new Set(EXTRA[name] ?? []);
    for (const w of mine) { const g = GROUP[w[4]]; if (g) groups.add(g); if (w[5] === "k" || w[5] === "a") groups.add("kids"); }
    return { n, name, groups: [...groups], does: MORE[name]?.[lang] ?? [...new Set(mine.map((w) => CLASSES[w[4]][lang]))].slice(0, 3).join(", "), slots: mine.map((w) => ({ day: DAYS_SHORT[w[0]][lang], from: w[2], name: CLASSES[w[4]][lang] })) };
  });
}
