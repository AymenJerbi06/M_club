# M Club Fitness & Spa

The website of M Club, Sfax: gym, pool, hammam, classes, coaching, kids, sports, cantine, events, memberships.
Next.js 15, three languages (`/fr`, `/en`, `/ar`), no other library.

## Run it

```sh
npm ci
npm run dev
```

Open the address it prints. Every push to `main` puts the site live on Vercel.

## Change the timetable

Everything is in `src/content/planning.ts`: change `PERIOD` (the two dates) and `WEEK` (one line per class).
The home page, the classes page, the pool lanes, the coaches' jerseys, the kids' week and the numbers of the club page all follow.

```ts
[0, "f", "10:15", "11:15", "yoga", "w", [23]],
// day (0 = Monday), room (p pool, f fitness), start, end, class, who (m all, w women, a academy, k kids), coaches' numbers
```

## Change a text, a price, a number

| What | Where |
| --- | --- |
| Phone numbers, WhatsApp, Instagram, map | `src/content/links.ts` |
| Memberships and their prices, stories, trial ticket, menus | `src/content/ui.ts` |
| The texts of the twelve inner pages, rituals and their prices | `src/content/pages.ts` |
| Coaches and what they teach | `src/content/coaches.ts` |

A text is always written three times: `t("français", "English", "العربية")`.

Nothing is sent by the site itself: the forms write a message and open WhatsApp at the reception (or at the spa).
The site sets no tracking cookie; it only remembers the language, the first name and the timetable filter on the visitor's own phone.

## Films and photos

`public/film` holds short silent loops cut from the club's own videos by `scripts/films.py` (needs ffmpeg).
Names ending in `-l` are for computers, `-p` for the first screen of phones. A film loads and plays only while it is on screen,
and stays a picture for visitors who save data or avoid motion.

The full-length videos (`public/optimized`) and the first pictures stay in the repository, but `.vercelignore` leaves them out of the live site.

## Check it

```sh
npm run typecheck
npm run build
npx playwright install chromium webkit
npm test
```

The tests open all thirteen pages in three languages on phones, a tablet, a computer and Safari's engine: no error, no sideways scroll,
nothing too small to press, menu, search, timetable, membership builder, trial ticket, languages and old addresses.

## How things move

`src/styles/motion.css` and `src/lib/motion.ts` hold the site's movements (squash under the finger, wind-up before a big move, arcs, dust, entrances
that wait for the visitor). `src/components/Stage.tsx` starts each scene (`data-stage`) when it comes on screen. `src/components/plate-gl.ts` draws the weight plate.
