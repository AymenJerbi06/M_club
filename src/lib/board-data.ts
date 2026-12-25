import { pick, type Lang } from "@/content/lang";
import { CLASSES, COACH_NUMBERS, DAYS, DAYS_SHORT, HOURS, PERIOD, WEEK } from "@/content/planning";
import type { BoardData } from "@/components/Board";
/** The timetable in one language, as small as possible for the browser. */
export const boardData = (lang: Lang): BoardData => ({ week: WEEK, names: pick(CLASSES, lang), coaches: COACH_NUMBERS, days: pick(DAYS, lang), short: pick(DAYS_SHORT, lang), hours: HOURS, period: PERIOD[lang] });
