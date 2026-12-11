#!/usr/bin/env node
/**
 * Summer Solstice Sadhana 2027 — preliminary skeleton program.
 *
 * No 2027 schedule and no teachers exist yet, so this script lays the camp's
 * usual rhythm (taken from the 2026 booklet program, src/data/program.json)
 * onto the 2027 dates. The 2027 camp falls on the same weekdays, Friday June 18
 * to Saturday June 26, so each 2026 day maps onto the same weekday in 2027:
 *
 *   Fri  arrival, registration, opening circle
 *   Sat  Peace Prayer Day
 *   Sun  Sunday Gurdwara + workshop blocks
 *   Mon  workshop blocks, WTY first-timers dinner
 *   Tue–Thu  White Tantric Yoga®
 *   Fri  workshop blocks, closing circle, Rensabhai Kirtan
 *   Sat  close camp
 *
 * Teacher-led classes become one "Workshops & Classes" block per time slot,
 * with titles and teachers to be announced. Fixed structure (Sadhana,
 * Gurdwara, meals, Rehras, Karma Yoga, evening music) keeps the 2026 times.
 *
 *   node scripts/ssol27-skeleton.mjs                 → fixture (bumps version)
 *   npm run fixtures:csv -- summer-solstice-2027     → import files
 *
 * Production import and open questions: docs/SSOL27.md.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SLUG = "summer-solstice-2027";
const FIXTURE = join(ROOT, "scripts", "fixtures", `${SLUG}.json`);
const HOME = join(ROOT, "scripts", "fixtures", "home.json");

const NAME = "Summer Solstice Sadhana 2027";
const REGISTER = "https://register.3ho.org/e/ssol27/?src=event_app";
const COVER = "https://register.3ho.org/wp-content/uploads/2026/12/ssol27-sadhana-celebration-2027-1024x663.webp";

/* ---------------------------------------------------------------- venues */
// Ids carry the event's prefix: venue and category ids are global keys in the
// 3ho.org plugin, so a bare "gurdwara" or "meal" written for this event took the
// row away from every other event that had it (WSOL26 lost its Tantric Shelter,
// Gurdwara, Dining Hall and 11 categories this way on 2026-12-10). Filters match
// on name, so the prefix is never shown.
const TANTRIC = "Tantric Shelter";
const ATMA = "Atma Shelter";
const DINING = "Dining Hall";
const GURDWARA = "Gurdwara";

const venues = [
  {
    id: "ssol27-tantric-shelter",
    name: TANTRIC,
    description: "The main shelter: Aquarian Sadhana, morning Gurdwara, all-camp gatherings and White Tantric Yoga®.",
    kind: "venue",
  },
  {
    id: "ssol27-atma-shelter",
    name: ATMA,
    description: "Workshops and classes during the day, gong and deep relaxation in the evening.",
    kind: "venue",
  },
  {
    id: "ssol27-dining-hall",
    name: DINING,
    description: "Registration on arrival day, meals, and the Yogi Tea Cafe in the evenings.",
    kind: "venue",
  },
  {
    id: "ssol27-gurdwara",
    name: GURDWARA,
    description: "Evening Rehras every day of camp.",
    kind: "venue",
  },
];

/* ------------------------------------------------------------ categories */
const C = {
  logistics: "Logistics",
  meal: "Meal",
  sadhana: "Sadhana",
  gurdwara: "Gurdwara",
  meditation: "Meditation",
  community: "Community",
  service: "Service",
  music: "Music",
  workshop: "Workshop",
  kriya: "Kriya and Meditation",
  wty: "White Tantric Yoga",
};

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/®/g, "")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const categories = Object.values(C).map((name) => ({ id: `ssol27-${slugify(name)}`, name }));

/* ---------------------------------------------------------------- program */
const DAYS = {
  "2027-06-18": "Friday",
  "2027-06-19": "Saturday",
  "2027-06-20": "Sunday",
  "2027-06-21": "Monday",
  "2027-06-22": "Tuesday",
  "2027-06-23": "Wednesday",
  "2027-06-24": "Thursday",
  "2027-06-25": "Friday",
  "2027-06-26": "Saturday",
};

const program = [];
function add(date, startTime, endTime, title, category, extra = {}) {
  program.push({
    id: `${date}-${startTime.replace(":", "")}-${slugify(title)}`,
    date,
    day: DAYS[date],
    startTime,
    endTime,
    title,
    category,
    location: extra.location ?? "",
    facilitator: "",
    description: extra.description ?? "",
  });
}

const TBA = "Several classes run at the same time across the camp shelters. Titles and teachers will be announced.";
const SADHANA =
  "The Aquarian Sadhana: Japji Sahib, Kundalini Yoga and the seven Aquarian mantras, together as one sangat before sunrise.";
const GURDWARA_PROGRAM = "Morning Gurdwara with kirtan, Hukam and Ardas.";
const KARMA_YOGA = "Seva for the camp: everyone lends a hand for an hour.";

function morning(date, { wty = false } = {}) {
  add(date, "03:00", "03:40", "Wake-up Call", C.logistics);
  add(date, "03:40", "06:00", "Aquarian Sadhana", C.sadhana, { location: TANTRIC, description: SADHANA });
  if (wty) add(date, "05:50", "07:00", "Gurdwara", C.gurdwara, { location: TANTRIC, description: GURDWARA_PROGRAM });
  else add(date, "06:00", "07:15", "Gurdwara", C.gurdwara, { location: TANTRIC, description: GURDWARA_PROGRAM });
  add(date, "07:15", "08:15", "Breakfast", C.meal, { location: DINING });
}

function evening(date, music) {
  add(date, "17:00", "17:30", "Rehras", C.gurdwara, { location: GURDWARA, description: "Evening prayer." });
  add(date, "17:30", "18:30", "Dinner", C.meal, { location: DINING });
  add(date, "18:30", "19:30", "Karma Yoga Action", C.service, { description: KARMA_YOGA });
  music();
  add(date, "22:00", "", "Lights Out", C.logistics);
}

const gong = (date, title = "Gong") => () => {
  add(date, "19:00", "20:30", "Evening Music", C.music, { location: TANTRIC });
  add(date, "19:00", "20:30", title, C.music, { location: ATMA });
};

const workshops = (date, slots) => {
  for (const [start, end] of slots) add(date, start, end, "Workshops & Classes", C.workshop, { description: TBA });
};

// Friday, June 18 — arrival
add("2027-06-18", "14:00", "20:00", "Registration", C.logistics, {
  location: DINING,
  description: "Check in at the Dining Hall. Please have your ID and QR code ready.",
});
add("2027-06-18", "17:30", "18:30", "Dinner", C.meal, { location: DINING });
add("2027-06-18", "18:30", "20:30", "Opening Circle", C.kriya, { location: TANTRIC });
add("2027-06-18", "22:00", "", "Lights Out", C.logistics);

// Saturday, June 19 — Peace Prayer Day
morning("2027-06-19");
add("2027-06-19", "08:15", "08:30", "All-Camp Meditation", C.meditation, { location: TANTRIC });
add("2027-06-19", "08:30", "11:15", "Peace Prayer Day: Healing Peace Walk", C.community, {
  description: "Intro and prayer, procession to the site, the Alley of Blessings, and the healing walk with mantra chanting.",
});
add("2027-06-19", "11:15", "11:45", "Lunch", C.meal, { location: DINING });
add("2027-06-19", "11:45", "", "Peace Prayer Day Celebration", C.community);
workshops("2027-06-19", [["16:00", "17:30"]]);
evening("2027-06-19", () => {
  add("2027-06-19", "19:30", "21:00", "Music Performance", C.music, { location: TANTRIC });
  add("2027-06-19", "19:30", "20:30", "Gong Reset and Deep Relaxation", C.music, { location: ATMA });
});

// Sunday, June 20
morning("2027-06-20");
add("2027-06-20", "08:30", "08:45", "All-Camp Meditation", C.meditation, { location: TANTRIC });
add("2027-06-20", "08:45", "09:30", "Community Gathering", C.service, { location: TANTRIC });
add("2027-06-20", "10:00", "13:00", "Sunday Gurdwara", C.gurdwara, { location: TANTRIC });
workshops("2027-06-20", [["13:45", "15:15"], ["15:30", "17:30"]]);
evening("2027-06-20", gong("2027-06-20"));

// Monday, June 21 — the solstice
morning("2027-06-21");
add("2027-06-21", "08:30", "08:45", "All-Camp Meditation", C.meditation, { location: TANTRIC });
add("2027-06-21", "08:45", "09:30", "Karma Yoga Meetings", C.service, { location: TANTRIC });
workshops("2027-06-21", [["10:00", "12:00"], ["13:45", "15:15"], ["15:30", "17:30"]]);
add("2027-06-21", "17:30", "18:30", "WTY First-Timers Dinner", C.meal, {
  location: DINING,
  description: "For everyone taking White Tantric Yoga® for the first time.",
});
evening("2027-06-21", gong("2027-06-21"));

// Tuesday–Thursday, June 22–24 — White Tantric Yoga®
for (const date of ["2027-06-22", "2027-06-23", "2027-06-24"]) {
  morning(date, { wty: true });
  add(date, "08:00", "17:30", "White Tantric Yoga®", C.wty, {
    location: TANTRIC,
    description: "A full day of White Tantric Yoga® meditations, in pairs and in rows, with breaks between kriyas.",
  });
  evening(date, () => {
    add(date, "19:00", "20:30", date === "2027-06-24" ? "Khalsa Gong Bath" : "Gong", C.music, { location: ATMA });
    add(date, "19:30", "21:00", "Yogi Tea Cafe & Open Mic", C.music, { location: DINING });
  });
}

// Friday, June 25 — closing day
morning("2027-06-25");
add("2027-06-25", "08:30", "08:45", "All-Camp Meditation", C.meditation, { location: TANTRIC });
add("2027-06-25", "08:45", "09:30", "Karma Yoga Meetings", C.service, { location: TANTRIC });
workshops("2027-06-25", [["10:00", "12:00"]]);
add("2027-06-25", "12:00", "12:30", "Closing Circle, All Sangat", C.community, { location: ATMA });
workshops("2027-06-25", [["13:45", "15:15"], ["15:30", "17:30"]]);
add("2027-06-25", "17:00", "17:30", "Rehras", C.gurdwara, { location: GURDWARA, description: "Evening prayer." });
add("2027-06-25", "17:30", "18:30", "Dinner", C.meal, { location: DINING });
add("2027-06-25", "18:30", "19:30", "Karma Yoga Action", C.service, { description: KARMA_YOGA });
add("2027-06-25", "19:00", "03:30", "Rensabhai Kirtan", C.music, {
  location: TANTRIC,
  description: "The all-night kirtan that closes camp.",
});

// Saturday, June 26 — departure
morning("2027-06-26");
add("2027-06-26", "12:00", "", "Close Camp", C.logistics, { description: "Check-out and departures." });

/* ------------------------------------------------------------ info pages */
const infoPages = [
  {
    id: "ssol27-about",
    title: "About Summer Solstice 2027",
    group: "start-here",
    sort: 0,
    featured: true,
    content: [
      "## Summer Solstice Sadhana Celebration 2027",
      "June 18–26, 2027 at Ram Das Puri, New Mexico. Nine days of Aquarian Sadhana, Kundalini Yoga, White Tantric Yoga® and community under the open sky.",
      "## A preliminary schedule",
      "The program in this app follows the usual rhythm of camp. Teachers, class titles and exact times will be announced, and the app updates by itself when they are.",
      "∙ Aquarian Sadhana and Gurdwara every morning",
      "∙ Peace Prayer Day on the first Saturday",
      "∙ Workshops and classes on the days around White Tantric Yoga®",
      "∙ Three days of White Tantric Yoga®",
      "∙ Rensabhai Kirtan on the last night",
      "## Registration",
      "Passes and prices will be published on the registration page as soon as registration opens.",
    ].join("\n"),
  },
];

/* ------------------------------------------------------------ validation */
const venueNames = new Set(venues.map((venue) => venue.name));
const categoryNames = new Set(categories.map((category) => category.name));
const ids = new Set();
for (const item of program) {
  if (ids.has(item.id)) throw new Error(`duplicate id ${item.id}`);
  ids.add(item.id);
  if (!DAYS[item.date]) throw new Error(`unknown date ${item.date}`);
  if (item.location && !venueNames.has(item.location)) throw new Error(`unknown venue ${item.location}`);
  if (!categoryNames.has(item.category)) throw new Error(`unknown category ${item.category}`);
}
program.sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));

/* ---------------------------------------------------------------- write */
const previous = existsSync(FIXTURE) ? JSON.parse(readFileSync(FIXTURE, "utf8")) : null;

const fixture = {
  _comment:
    "Summer Solstice Sadhana 2027 preliminary skeleton: the 2026 camp rhythm on the 2027 dates, no teachers yet. Built by scripts/ssol27-skeleton.mjs (decisions in docs/SSOL27.md). Do not edit by hand: change the script and re-run it.",
  ok: true,
  version: (previous?.version ?? 0) + 1,
  event: {
    slug: SLUG,
    name: NAME,
    startDate: "2027-06-18",
    endDate: "2027-06-26",
    location: "Ram Das Puri, New Mexico",
    timezone: "America/Denver",
    status: "active",
  },
  program,
  teachers: [],
  venues,
  categories,
  infoPages,
  menus: [],
  dishes: [],
};

writeFileSync(FIXTURE, `${JSON.stringify(fixture, null, 2)}\n`);

const home = JSON.parse(readFileSync(HOME, "utf8"));
home.events[SLUG] = {
  summary:
    "Nine days of Aquarian Sadhana, Kundalini Yoga and White Tantric Yoga® at Ram Das Puri. Preliminary schedule: teachers and classes to be announced.",
  cover: COVER,
  registrationUrl: REGISTER,
};
writeFileSync(HOME, `${JSON.stringify(home, null, 2)}\n`);

console.log(
  `${FIXTURE}: v${fixture.version}, ${program.length} sessions, ${venues.length} venues, ${categories.length} categories, ${infoPages.length} info page`,
);
