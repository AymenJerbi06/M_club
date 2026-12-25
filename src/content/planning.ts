import { t, type T3 } from "./lang";

/**
 * The club's own timetable, copied line by line from its poster "Planning M CLUB à partir du 25/01 au 08/02/2026".
 * To bring the site up to date, change PERIOD and the lines of WEEK: nothing else.
 * One line: [day 0 = Monday, lane, start, end, class, for whom, numbers of the coaches on the poster]
 * lane: "p" pool, "f" fitness. For whom: "m" everyone, "w" women only, "a" pool academy, "k" children.
 */
export const PERIOD = t("Planning du 25 janvier au 8 février 2026", "Timetable of 25 January to 8 February 2026", "جدول من 25 جانفي إلى 8 فيفري 2026");

export type Who = "m" | "w" | "a" | "k";
export type Lane = "p" | "f";
type Line = [day: number, lane: Lane, start: string, end: string, cls: string, who: Who, coaches?: number[]];

export const CLASSES: Record<string, T3> = {
  nage: t("Nage libre", "Free swim", "سباحة حرّة"),
  aquagym: t("Aquagym", "Aquagym", "أكوا جيم"),
  aquamob: t("Aqua mobilité", "Aqua mobility", "أكوا للحركة"),
  aquabike: t("Aquabike", "Aquabike", "أكوا بايك"),
  watfit: t("Watfit", "Watfit", "وات فيت"),
  aquadyn: t("Aqua dynamique", "Aqua dynamic", "أكوا ديناميك"),
  app4: t("Apprentissage 4 nages", "Learn the 4 strokes", "تعلّم السباحات الأربع"),
  academy: t("Pool academy", "Pool academy", "أكاديمية السباحة"),
  minceur: t("Parcours minceur", "Slimming circuit", "برنامج التنحيف"),
  caf: t("CAF (cuisses, abdos, fessiers)", "Legs, abs and glutes", "أرداف وبطن وأفخاذ"),
  cardiohiit: t("Cardio HIIT", "Cardio HIIT", "كارديو HIIT"),
  cardio: t("Cardio", "Cardio", "كارديو"),
  yoga: t("Yoga", "Yoga", "يوغا"),
  yogaflow: t("Yoga flow", "Yoga flow", "يوغا فلو"),
  yogaair: t("Yoga aérien, débutants", "Aerial yoga, beginners", "يوغا هوائية للمبتدئين"),
  spinning: t("Spinning", "Spinning", "سبينينغ"),
  cycling: t("Cycling", "Cycling", "سايكلينغ"),
  oriental: t("Danse orientale", "Oriental dance", "رقص شرقي"),
  circuithiit: t("Circuit HIIT", "HIIT circuit", "سيركيت HIIT"),
  circuit: t("Circuit training", "Circuit training", "سيركيت تدريبي"),
  sculpt: t("Full body sculpt", "Full body sculpt", "نحت كامل الجسم"),
  pilates: t("Pilates", "Pilates", "بيلاتس"),
  gymball: t("Gym ball", "Gym ball", "جيم بول"),
  zumba: t("Cardio zumba", "Cardio zumba", "كارديو زومبا"),
  cardiotr: t("Cardio training", "Cardio training", "تمارين كارديو"),
  hiitstep: t("HIIT step", "HIIT step", "HIIT ستيب"),
  martial: t("Arts martiaux", "Martial arts", "فنون قتالية"),
  cardiodance: t("Cardio danse", "Cardio dance", "كارديو رقص"),
  freestyle: t("Freestyle avancé", "Freestyle, advanced", "فري ستايل للمتقدّمين"),
  military: t("Military cardio", "Military cardio", "كارديو عسكري"),
  cardiomix: t("Cardio mix", "Cardio mix", "كارديو ميكس"),
  cross: t("Cross training", "Cross training", "كروس ترينينغ"),
  trx: t("TRX", "TRX", "TRX"),
  hiitride: t("HIIT'n ride", "HIIT'n ride", "HIIT على الدرّاجة"),
  cardiostep: t("Cardio step", "Cardio step", "كارديو ستيب"),
  workout: t("Workout", "Workout", "تمرين كامل"),
  volleys: t("Volley seniors", "Volleyball, seniors", "كرة طائرة للكبار"),
  baskets: t("Basket seniors", "Basketball, seniors", "كرة سلّة للكبار"),
  gymn: t("Gymnastique", "Gymnastics", "جمباز"),
  gymnk: t("Gymnastique kids", "Gymnastics, kids", "جمباز للأطفال"),
  gymnj: t("Gymnastique juniors", "Gymnastics, juniors", "جمباز للناشئين"),
  natsec: t("Natation à sec", "Dry-land swimming", "تمارين السباحة خارج الماء"),
  psycho: t("Psychomotricité", "Motor skills", "النشاط النفسي الحركي"),
  kard: t("Karaté débutants", "Karate, beginners", "كاراتيه للمبتدئين"),
  kara: t("Karaté avancés", "Karate, advanced", "كاراتيه للمتقدّمين"),
  ballet1: t("Ballet, niveau 1", "Ballet, level 1", "باليه، المستوى 1"),
  ballet2: t("Ballet, niveau 2", "Ballet, level 2", "باليه، المستوى 2"),
  zumbak: t("Zumba kids", "Zumba kids", "زومبا للأطفال"),
  selfd: t("Self-défense", "Self-defence", "الدفاع عن النفس"),
  basketk: t("Basket", "Basketball", "كرة سلّة"),
  basketj: t("Basket juniors", "Basketball, juniors", "كرة سلّة للناشئين"),
  theatre: t("Théâtre", "Theatre", "مسرح"),
};

export const WEEK: Line[] = [
  // Monday
  [0, "p", "06:30", "08:30", "nage", "m"], [0, "p", "07:00", "08:00", "aquagym", "m", [3]], [0, "p", "09:00", "10:00", "aquamob", "w", [2]],
  [0, "p", "10:00", "11:00", "aquagym", "w", [9]], [0, "p", "12:15", "16:30", "nage", "m"], [0, "p", "17:30", "18:30", "academy", "a"],
  [0, "p", "18:45", "20:45", "nage", "m"], [0, "p", "18:45", "19:15", "watfit", "m", [17]], [0, "p", "19:15", "20:15", "aquagym", "m", [20, 17]],
  [0, "f", "07:00", "08:00", "caf", "m", [15]], [0, "f", "08:45", "11:00", "minceur", "w"], [0, "f", "09:00", "10:00", "cardiohiit", "w", [26]],
  [0, "f", "10:15", "11:15", "yoga", "w", [23]], [0, "f", "16:00", "17:30", "gymn", "k"], [0, "f", "16:30", "17:30", "natsec", "k"],
  [0, "f", "17:30", "18:30", "psycho", "k"], [0, "f", "18:30", "19:30", "oriental", "w", [7]], [0, "f", "18:30", "19:30", "circuithiit", "m", [8]],
  [0, "f", "18:45", "19:30", "spinning", "m", [15]], [0, "f", "19:30", "20:30", "sculpt", "m", [26]], [0, "f", "19:30", "20:30", "yogaflow", "m", [31]],
  [0, "f", "19:30", "20:30", "volleys", "m"],
  // Tuesday
  [1, "p", "06:30", "09:30", "nage", "m"], [1, "p", "07:00", "08:00", "aquagym", "m", [1]], [1, "p", "10:00", "11:00", "aquagym", "w", [3]],
  [1, "p", "12:15", "15:00", "nage", "m"], [1, "p", "15:30", "16:30", "aquagym", "w", [12]], [1, "p", "17:00", "20:45", "nage", "m"],
  [1, "p", "17:30", "18:30", "app4", "m", [17]], [1, "p", "18:30", "19:15", "aquabike", "m", [17]], [1, "p", "19:15", "20:15", "aquagym", "m", [2]],
  [1, "f", "09:00", "10:00", "oriental", "w", [6]], [1, "f", "10:00", "11:00", "pilates", "w", [6]], [1, "f", "10:15", "11:00", "cycling", "w", [15]],
  [1, "f", "15:30", "16:30", "gymball", "w", [2]], [1, "f", "18:30", "19:30", "zumba", "w", [12]], [1, "f", "18:30", "19:30", "cardiotr", "m", [20]],
  [1, "f", "19:30", "20:30", "hiitstep", "m", [8]], [1, "f", "19:30", "20:30", "martial", "m", [27]], [1, "f", "19:30", "20:30", "yoga", "m", [6]],
  [1, "f", "19:30", "20:30", "baskets", "m"],
  // Wednesday
  [2, "p", "06:30", "08:30", "nage", "m"], [2, "p", "07:00", "08:00", "aquagym", "m", [2]], [2, "p", "09:00", "10:00", "aquabike", "w", [2]],
  [2, "p", "10:00", "11:00", "aquagym", "w", [10]], [2, "p", "12:15", "15:00", "nage", "m"], [2, "p", "15:30", "16:30", "aquagym", "w", [26]],
  [2, "p", "17:30", "18:30", "academy", "a"], [2, "p", "18:45", "20:45", "nage", "m"], [2, "p", "18:45", "19:15", "aquabike", "m", [22]],
  [2, "p", "19:15", "20:15", "aquadyn", "m", [12]],
  [2, "f", "08:30", "10:00", "circuit", "m", [16, 25]], [2, "f", "09:00", "10:00", "cardio", "w", [3]], [2, "f", "10:00", "11:00", "caf", "w", [15]],
  [2, "f", "16:00", "17:30", "gymn", "k"], [2, "f", "16:30", "17:30", "natsec", "k"], [2, "f", "17:30", "18:30", "psycho", "k"],
  [2, "f", "17:30", "18:30", "kard", "k"], [2, "f", "17:30", "18:30", "cardiodance", "w", [26]], [2, "f", "18:30", "19:30", "freestyle", "m", [5]],
  [2, "f", "18:30", "19:30", "military", "m", [20]], [2, "f", "18:45", "19:30", "cycling", "m", [1]], [2, "f", "19:30", "20:30", "cardiomix", "m", [27, 18]],
  [2, "f", "19:30", "20:30", "pilates", "m", [15]], [2, "f", "19:30", "20:30", "volleys", "m"],
  // Thursday (the pool is cleaned in the morning)
  [3, "p", "15:30", "16:30", "aquagym", "w", [12]], [3, "p", "17:00", "20:45", "nage", "m"], [3, "p", "17:30", "18:30", "app4", "m", [22]],
  [3, "p", "18:30", "19:15", "watfit", "m", [2]], [3, "p", "19:15", "20:15", "aquagym", "m", [22]],
  [3, "f", "07:00", "08:00", "gymball", "m", [3]], [3, "f", "09:00", "10:00", "oriental", "w", [7]], [3, "f", "10:00", "11:00", "pilates", "w", [15]],
  [3, "f", "10:15", "11:00", "spinning", "w", [9]], [3, "f", "15:30", "16:30", "gymball", "w", [2]], [3, "f", "17:15", "18:15", "yogaair", "m", [31]],
  [3, "f", "18:30", "19:30", "cross", "m", [8]], [3, "f", "19:30", "20:30", "yoga", "m", [6]], [3, "f", "19:30", "20:30", "trx", "m", [26]],
  [3, "f", "19:30", "20:30", "martial", "m", [27]], [3, "f", "19:30", "20:30", "baskets", "m"],
  // Friday
  [4, "p", "06:30", "08:30", "nage", "m"], [4, "p", "07:00", "08:00", "aquagym", "m", [2]], [4, "p", "09:00", "10:00", "aquabike", "w", [2]],
  [4, "p", "10:00", "11:00", "aquagym", "w", [10]], [4, "p", "12:15", "13:15", "nage", "m"], [4, "p", "17:30", "18:30", "academy", "a"],
  [4, "p", "18:45", "20:45", "nage", "m"], [4, "p", "18:45", "19:15", "aquabike", "m", [17]], [4, "p", "19:15", "20:15", "aquagym", "m", [1]],
  [4, "f", "08:30", "10:00", "circuithiit", "m", [16, 25]], [4, "f", "09:00", "10:00", "cardiohiit", "w", [3]], [4, "f", "10:00", "11:00", "yoga", "w", [23]],
  [4, "f", "16:00", "17:30", "gymn", "k"], [4, "f", "16:30", "17:30", "natsec", "k"], [4, "f", "17:15", "18:15", "freestyle", "m", [4]],
  [4, "f", "17:30", "18:30", "kara", "k"], [4, "f", "17:30", "18:30", "psycho", "k"], [4, "f", "17:30", "18:30", "cardio", "w", [26]],
  [4, "f", "18:30", "19:30", "oriental", "w", [7]], [4, "f", "18:30", "19:30", "cross", "m", [18, 16]], [4, "f", "18:30", "19:15", "hiitride", "m", [8]],
  [4, "f", "19:30", "20:30", "cardiostep", "m", [27, 15]], [4, "f", "19:30", "20:30", "yogaflow", "m", [31]], [4, "f", "19:30", "20:30", "volleys", "m"],
  // Saturday
  [5, "p", "06:30", "09:30", "nage", "m"], [5, "p", "07:00", "08:00", "aquagym", "m", [2]], [5, "p", "10:00", "11:00", "aquagym", "w", [15]],
  [5, "p", "12:15", "17:00", "nage", "m"], [5, "p", "17:30", "18:30", "academy", "a"],
  [5, "f", "09:15", "10:15", "workout", "w", [26]], [5, "f", "10:15", "11:00", "spinning", "w", [9]], [5, "f", "14:30", "15:45", "ballet1", "k", [14]],
  [5, "f", "14:45", "15:45", "zumbak", "k"], [5, "f", "14:45", "16:00", "kard", "k", [11]], [5, "f", "15:30", "17:00", "selfd", "k"],
  [5, "f", "15:45", "17:15", "gymnk", "k", [21, 34]], [5, "f", "15:45", "17:15", "gymnj", "k", [19]], [5, "f", "16:00", "17:15", "kara", "k", [11]],
  [5, "f", "17:00", "18:15", "basketk", "k", [5]], [5, "f", "17:15", "18:30", "ballet2", "k", [29]], [5, "f", "17:15", "18:45", "theatre", "k", [13]],
  // Sunday
  [6, "p", "07:00", "12:00", "nage", "m"], [6, "p", "08:30", "09:30", "aquagym", "m", [26]], [6, "p", "09:30", "10:30", "app4", "m", [17, 22]],
  [6, "p", "12:30", "13:30", "academy", "a"], [6, "p", "14:15", "17:00", "nage", "m"], [6, "p", "16:00", "17:00", "aquagym", "m", [17, 22]],
  [6, "f", "09:30", "10:45", "ballet1", "k", [29]], [6, "f", "09:45", "10:45", "zumbak", "k"], [6, "f", "10:45", "12:15", "gymnk", "k", [21, 34]],
  [6, "f", "10:45", "12:15", "gymnj", "k", [19]], [6, "f", "11:00", "12:15", "basketj", "k", [5]], [6, "f", "12:15", "13:30", "ballet2", "k", [19]],
  [6, "f", "12:15", "13:30", "kara", "k", [11]], [6, "f", "12:15", "13:45", "selfd", "k", [27]], [6, "f", "16:30", "18:00", "theatre", "k", [13]],
];

/** Hours of the training floor on the same poster ("Plateau ouvert"). */
export const HOURS: [string, string][] = [["06:30", "21:00"], ["06:30", "21:00"], ["06:30", "21:00"], ["06:30", "21:00"], ["06:30", "21:00"], ["06:30", "19:30"], ["07:00", "19:00"]];

/** The numbers printed on the poster, next to each class. */
export const COACH_NUMBERS: Record<number, string> = {
  1: "Wissem", 2: "Lilia", 3: "Nada", 4: "Daly", 5: "Eya", 6: "Mariam", 7: "Malek K.", 8: "Ahmed", 9: "Malek G.", 10: "Nejia", 11: "Sirine", 12: "Salma",
  13: "Ayman", 14: "Malek B.", 15: "Amira", 16: "Amine", 17: "Yassine", 18: "Hammadi", 19: "Mariam K.", 20: "Omar", 21: "May", 22: "Iheb", 23: "Maha",
  24: "Mariam H.", 25: "Oussema", 26: "Madiha", 27: "Makki", 29: "Malek B. A.", 31: "Med", 34: "Houssem",
};

export type Slot = { id: string; day: number; lane: Lane; start: number; end: number; from: string; to: string; cls: string; name: string; who: Who; coaches: string[] };
const mins = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
export const slots = (lang: "fr" | "en" | "ar"): Slot[] =>
  WEEK.map(([day, lane, from, to, cls, who, c], i) => ({
    id: `s${i}`, day, lane, from, to, start: mins(from), end: mins(to), cls, who, name: CLASSES[cls][lang], coaches: (c ?? []).map((n) => COACH_NUMBERS[n]),
  }));

/** Classes with a coach or a teacher in one week (free swimming left out). */
export const weeklyCount = WEEK.filter((l) => l[4] !== "nage").length;

export const DAYS = [
  t("Lundi", "Monday", "الاثنين"), t("Mardi", "Tuesday", "الثلاثاء"), t("Mercredi", "Wednesday", "الأربعاء"), t("Jeudi", "Thursday", "الخميس"),
  t("Vendredi", "Friday", "الجمعة"), t("Samedi", "Saturday", "السبت"), t("Dimanche", "Sunday", "الأحد"),
];
export const DAYS_SHORT = [
  t("Lun", "Mon", "اثنين"), t("Mar", "Tue", "ثلاثاء"), t("Mer", "Wed", "أربعاء"), t("Jeu", "Thu", "خميس"), t("Ven", "Fri", "جمعة"), t("Sam", "Sat", "سبت"), t("Dim", "Sun", "أحد"),
];
