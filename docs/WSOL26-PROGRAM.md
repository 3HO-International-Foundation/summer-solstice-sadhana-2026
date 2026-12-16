# Winter Solstice 2026 — the official program

How the programming team's master sheet became the app's program, what was decided while
reading it, what was left out, and what is still open. Companion to
[CONTENT-MODEL.md](CONTENT-MODEL.md) (field contracts, joins, import) and
[WSOL26-PLAN.md](WSOL26-PLAN.md) (WS7 · Content).

## Source

**"Programming WSOL26 Team Master Doc"** (Google Sheets, shared by the owner on 2026-11-19):
<https://docs.google.com/spreadsheets/d/11tzO-DOgjlLDLNno3ZAHHGvIB63RpCN8OQc6AU7pCEU>

It replaces the copy first read on 2026-10-29 ("Copy of Programming Team Master Doc",
`1i62hOJiy1rlJFBStv884FB2p6Kp_OYpN97QNPKMcvCU`), kept only to diff against — see
[What changed on 2026-11-19](#what-changed-on-2026-11-19).

The **General Program** tab carries the schedule. It is a grid: one row per time slot
(columns A–C: time, session type, duration), one column per day, and the two class days
(Wed 16, Sun 20) split into five venue columns — Tantric Shelter, Gurdwara, Churuata, Tree
Pavilion, Inco Park. Tuesday 15 (arrival), Thu–Sat 17–19 (White Tantric Yoga®) and Monday 21
(departure) have one column each. Merged cells say "same thing across these venues / days",
free text in a cell is the session (usually `Title: Teacher`), `-` means nothing in that venue.

The other tabs:

- **Teacher Needs** — the teachers' own form answers: bio, country, class title, class
  description, language of instruction, each row marked "correct and ready to publish". It
  is the source of the class descriptions and of new teachers' bios. It also holds emails,
  phone numbers and lesson plans, which **never leave the sheet**.
- **Gurdwara** (two dated entries and a set-up checklist), **Rensaibai** (four musicians),
  **Sadhana** (who leads which morning, with candidates) — team notes.
- **Youth camp** and **Team Needs** — empty.

## What it became

| Artifact | Content |
|---|---|
| `scripts/wsol26-official-program.mjs` | The transcription: every session as code, with the reading decisions below. Run it to rewrite the fixture (it bumps `version`). |
| `scripts/fixtures/wsol26.json` (v23) | `program` 93 items over Dec 15–21 (8 tagged "To be announced"), `venues` 31 (Inco Park promoted to a program venue, Tree Pavilion, Dining Hall and Camper's Restroom added, Office renamed Registration, Outdoor Kitchen removed; from the 2026-12-12 map the drop-off zone, the Dining Hall restroom, two accessible and two senior parking spots, and The L), `teachers` 17. |
| `references/wsol26-teachers-production.json` | Snapshot of the 12 presenters production first carried (ids, names, name variants, bios, photos), so the fixture and the CSV reuse their ids. The other six come from the summer booklet data or the Teacher Needs tab (see the name table below). |
| `scripts/fixtures/csv/wsol26-{program,venues,teachers}.csv` | What goes into **Event App → Import** (`npm run fixtures:csv -- wsol26`). |

Everything the sheet leaves open carries the tag **"To be announced"** and says what is
missing in its description, so it is visible in the app and easy to grep in the CSV.

## Reading decisions

Day structure, in the sheet's own times:

- **Tue 15 (arrival):** "Registration: 2-8 pm"; Gurdwara 2:00–5:30 PM (Sukhmani 2–4, Rehras
  4–4:30, Anand Sahib, Ardas and Hukam 4:30–5:30); Dinner 5:30 "langar style"; Karma Yoga
  Action 6:30–7:00; Opening Circle 7:30–9:00; bazaar closes 9:45; Lights Out 10:00.
- **Wed 16 and Sun 20 (full days):** Wake Up 3:00 · Aquarian Sadhana 3:40–6:00 · Gurdwara
  6:15–7:15 · Breakfast 7:15–8:15 · All-Camp Meditation + Karma Yoga Meetings 8:30–9:30 ·
  workshops 9:45–11:00 and 11:15–12:30 · Lunch + Free Time 12:30–1:45 · All-Camp Class
  1:45–3:30 ("everyone — no parallel classes") · workshops 3:45–5:00 · Rehras 5:00–5:30 ·
  Dinner 5:30–6:30 · Karma Yoga Action 6:30–7:00 · evening music 7:30–9:30 · bazaar 9:45 ·
  Lights Out 10:00.
- **Thu 17 – Sat 19 (WTY):** Sadhana 3:40–5:50 and Gurdwara 5:50–7:00 (cell note: "Shorten
  Kriya and Gurdwara on WTY days"), Breakfast 7:00–8:00, "Gates open 7:15 AM · White Tantric
  warm-ups 8:00 AM", then the WTY block fills the day through the Rehras row (5:30 PM).
- **Mon 21 (departure):** Sadhana, Gurdwara and Breakfast as on a full day, then "Departure —
  final morning practice complete. Travel day, no scheduled afternoon or evening program."

How the cells were turned into items:

- **"Wake Up"** is published as **"Rise up sweet family dear!"**, the traditional call the
  app has used since the summer booklet (it renders as a routine row).
- **Meals** sit at the **DINING HALL** (owner, 2026-11-23), in the Kitchen building; the team's
  newer map labels it, ours (v3) shows only "KITCHEN". Until then they were published at Churuata, a guess: the sheet gives no meal venue.
- **"All-Camp Meditation + KYM"** is one 8:30–9:30 item, *All-Camp Meditation & Karma Yoga
  Meetings*, at Tantric Shelter — the sheet gives the hour, not the split.
- **Breaks** (9:30, 11:00, 3:30) are not items.
- **Sat Nam Rasayan** (Wed): the all-camp class 1:45–3:30 and the "SNR" cell at 3:45–5:00
  are one item, 1:45–5:00 with a break, matching the 3-hour session of 2025. The title stays
  as the grid has it; the form calls the class "Mastering Your Meditative Mind: A Sat Nam
  Rasayan Healing Experience".
- **Class descriptions** come from the Teacher Needs tab ("Class description"), as the
  teachers wrote them: only whitespace and a missing final period are touched, and a title
  repeated as the first line is dropped. All-camp classes keep "All camp together, no
  parallel classes." at the end. A class taught in two languages carries `language`.
- **Gurdwara** on full days is 6:15–7:15 AM. Wednesday's cell reads "6:30 Akhand Paath
  Start" and the Sunday Gurdwara column carries "Sikh/minister vows, morning Gurdwara on Dec
  21st 645am": both are one sentence added to that morning's Gurdwara description (Wed and
  Mon), not separate items.
- **Tuesday's Gurdwara** is one item, 2:00–5:30 PM, with its three parts and their times in
  the description.
- **"SDI"** (Wed 11:15, Churuata) is now *Mera Man Loche: The Soul's Longing for the Guru*
  with Sat Nam Kaur; **IKYTA Time: Under the Tree** (was *IKYTA Day*) is with Rai Singh.
- **WTY Monitors Meeting** (Wed, lunch row) and **WTY First Timers Meeting** (Wed, dinner
  row) are items over the meal hour: Monitors at Churuata, First Timers at Tantric Shelter
  (owner, 2026-10-29). The Monitors cell is merged Wed→Sun in the sheet; it is published for
  Wednesday only, as in 2025.
- **Rewiring Stress into Strength** (Sun 1:45–3:30, the all-camp class) is at the Tantric
  Shelter, as its cell text says (owner, 2026-11-24; it was published at Churuata from
  2026-10-29).
- **FLAG POLE** (pin 2, id `asta`): the pin on the map's flag pole was published as "ASTA",
  the main program space, and shown as an orientation chip. It is the Flag Pole, a landmark,
  and no session happens there (owner, 2026-12-01). Same id, so the import renames it
  (imported 2026-12-01, content version 36).
- **White Tantric Yoga® – Day One/Two/Three**: 8:00 AM (warm-ups) to 5:30 PM, description
  carries "gates open 7:15". The sheet does not state the end time.
- **Kids Camp** 9:00–5:00 on Wed–Sun as "To be announced" (the Youth camp tab is empty but
  exists); **Friday's** description adds the Gurdwara visit at 2:30 PM from the Gurdwara tab
  ("Childrens camp 12-18-26 2:30"). The first transcription put it on Thursday by mistake.
- **Evening (Wed–Sat):** the row is "Yogi Tea Café Music / Gong in Churuata at 8:30–9:30".
  Wednesday is the *3HO All-Star Music Jam* 7:30–9:30 (published at BAZAAR / YOGI TEA: the
  row is the Yogi Tea Café's and no venue column exists for it; the cell itself sits in the
  Tantric Shelter column) and the *Evening Gong* 8:30–9:30 at CHURUATA. Thu–Sat are the
  *Yogi Tea Café Open Mic* with the sheet's own text. The gong is written in the grid for
  Wednesday only; the row label still promises it every night, so Thu–Sat keep an *Evening
  Gong* tagged "To be announced".
- **Sunday evening:** *Closing Circle* 6:30–7:30 replaces Karma Yoga Action; *Nagar Kirtan*
  7:30–8:00 (no time in the sheet; its row sits between the closing circle and the Rensabai
  row); *Rensabai Kirtan* from **8:00 PM** ("Rensabhai 8:00", and the Gurdwara tab agrees)
  in the Gurdwara with Karina Skye, **through the night**, no end time (owner decision
  2026-10-29).
- **No Rehras on WTY days** (owner decision 2026-10-29): White Tantric Yoga® runs through the
  5:00 PM slot, so Thu–Sat carry no Rehras item.
- **Tuesday:** *Arrival & Registration* 2:00–8:00 PM at OFFICE (the map's registration
  point). The "program begins 3:00 PM · orientation / first sessions" cell is gone from the
  sheet, and so is the item.
- **Monday:** *Start the Journey Home* from 8:15, no end time.
- **Sadhana leaders:** only Wednesday is set (Dr Haridass Kaur, confirmed by the Sadhana
  tab). The other mornings have no facilitator; the Sadhana tab lists candidates (Manpreet
  Kaur, Satwant Singh, Dyal Gobinde Singh, Satkirin Kaur, Karina Skye, Sat Jot Singh).
- **Categories** are not in the sheet; assigned by title: kriya classes → *Kriya and
  Meditation*, Sat Bir Singh → *Lecture*, Sat Nam Rasayan / Jot Simrit / gong →
  *Meditation*, circles and all-camp gatherings → *Community*, IKYTA, Satwant Singh's
  discussion class and the untitled Sat Kirin Kaur slot → *Workshop*, the Mera Man Loche
  shabad class → *Mantras*, music and Rensabai → *Music*, Nagar Kirtan and Rehras →
  *Gurdwara*.
- **Ids are pinned.** An id is built from date + start time + title, so a session whose
  time or name changes would get a new id and every favorite and reminder saved on it would
  be lost. When the sheet moves or renames a session, the script passes the id it was first
  published with (`id:` in `add()`): the three full-day Gurdwaras (still `…-0600-gurdwara`),
  Rensabai (`…-1930-rensabai-kirtan`), Arrival & Registration (`…-1300-…`), the evening
  music slots (`…-1930-yogi-tea-caf-music`) and the gong (`…-2030-gong-meditation`).

Teacher names are written **exactly as production carries them** (the join is by name):

| Sheet | Published as |
|---|---|
| Chris Manaas | Chris Maanas |
| Sat Bir Singh Khalsa | Sat Bir Singh |
| SiriSimran Kaur | Siri Simran Kaur |
| Haridass Kaur / Dr. Haridass | Dr Haridass Kaur |
| Khushbir | Khushbir Singh |
| Devi Rajpriti Kaur, Jot Simrit, Dyal Gobinde, Satwant Singh | unchanged |
| Chief Open Heart, Karina Skye, Rai Singh, Shakta Kaur | added from the summer data (photo, no bio yet) |
| Sat Kirin Kaur | added from the summer data's "SS Satkirin Kaur Khalsa" (photo, no bio) — assumed to be the same person |
| Sat Nam Kaur | new, from the Teacher Needs tab (bio, Mexico). Her headshot came as a Drive link and is kept in `public/images/teachers/Sat-Nam-Kaur.jpg`, referenced by its absolute URL on the app's web deployment so that app builds made before the file existed still load it |
| Kiret Naam Kaur | no profile anywhere: published as plain text (`NO_PROFILE` in the script) |

Venue names stay **uppercase as on the map and in production**: TANTRIC SHELTER, GURDWARA,
CHURUATA, INCO PARK, TREE PAVILION, CHILDREN'S CAMP, plus the landmarks OFFICE and
BAZAAR / YOGI TEA used as locations. **Inco Park** was a map-only landmark and is now a
program venue (it keeps its pin); **Tree Pavilion** is new and has no pin until someone
points at it on the artwork (venues without `mapPoint` are listed, not drawn).

Photos taken from the summer data are app paths (`/images/teachers/…`): the app serves
them from its own bundle and the plugin's website shortcodes resolve them against the
app's web deployment, so they show in both places.

## Left out on purpose

- **KRI Trainer Forum** (Tue 10:30–5:00, Tantric Shelter): the sheet says "internal, not
  published".
- **Tuesday's "unofficial setup sadhana"** (Sadhana tab) and "Finish SE setup": for the
  set-up crew.
- **"KY clean"** in the lunch row label: a karma-yoga duty, not a session.
- **Teachers with a form entry but no slot in the grid:** Karuna (*The Preserver*, in the
  grid until 2026-11-19), Sergio Akaal (*A Stronger You*), Jai Gopal Kaur (*Increasing
  Arcline Velocity*), Tej Dharam Singh (*The Art of Shoonya*).
- The Gurdwara set-up checklist and everything personal in Teacher Needs (emails, phones,
  lesson plans, equipment).

## What changed on 2026-12-16: Sat Bir Singh at the Bazaar

Moved on the day by the owner (not in the sheet): *Understanding the Science and Research on
Yoga* with Sat Bir Singh, Wed 16 9:45–11:00 AM, goes from the Churuata to the **BAZAAR / YOGI
TEA CAFÉ**. The id does not change (it comes from date, time and title). Fixture v30 → v31.
Imported 2026-12-16 with `wp ssa seed` (that one row, upsert; content version 51); the
program page's cache was purged and shows the new venue.

## What changed on 2026-12-15: the camping area flooded (map v7)

The tent camping area by the Gurdwara flooded and camping moved below the Flag Pole. The new
artwork (`references/wsol26-map-2026-12-15.png`, published as
`references/winter-solstice-map-revised-v7.jpg`, same 1496×1051 frame) labels the old area
**WET CAMPING** and adds **DRY CAMPING** between the Flag Pole and the Waterfront; the ADMIN and
FLAG POLE labels are only redrawn in place (pixel diff against v6). Fixture v29 → v30:

- Pin 17 (id `tent-camping`, unchanged so nothing else breaks) is renamed **WET CAMPING**, with
  the note "Flooded: no camping here. Tent camping moved to Dry Camping, below the Flag Pole."
- New landmark pin 34, **DRY CAMPING** (`dry-camping`), on its label (56.1/63.8).
- No info page mentions the camping areas, so nothing else changes.
- **Production (2026-12-15):** same `apply.php` as v6 (`~/wsol26-map-v7-20261215/` on the
  server; dry run, then `go`): the JPG is attachment 105129
  (`/wp-content/uploads/2026/12/winter-solstice-map-revised-v7.jpg`), set as event 3's
  `map_image`; the 34 venues upserted (nothing retired; no id held by another event); content
  version 49. Backup: `~/db-backups/ssa-before-wsol26-map-v7-20261215.sql`. `sync?…&since=1`
  returns v49 with the v7 map and both camping pins.

## What changed on 2026-12-15: Tuesday's Kirtan

Added on the day by the owner (not in the sheet): **Kirtan** with Livtar Singh, Tue 15
1:00–2:00 PM at the Gurdwara (venue confirmed by the owner), right before the Gurdwara opens
the Solstice. Fixture v25 → v26, 94 items. Imported 2026-12-15 with `wp ssa seed` (that one
row, upsert; content version 45); the program page's cache was purged and shows it.

Later the same morning: **Yogi Bhajan Video**, 1:30–2:00 PM, also at the Gurdwara (category
*Lecture*). It overlaps the Kirtan's last half hour on purpose: the owner chose to keep the
Kirtan until 2:00. Fixture v27, 95 items; content version 46.
Renamed the same day to **Yogi Bhajan Message and Langar** (category *Gurdwara*; id pinned to
`2026-12-15-1330-yogi-bhajan-video`). Fixture v28; content version 47.
Then renamed **Yogi Bhajan Lecture and Gurdwara** (same id). Fixture v29; content version 48.

## What changed on 2026-12-14 (evening): the map v6

A new map came in (`references/wsol26-map-2026-12-14.png`, published as
`references/winter-solstice-map-revised-v6.jpg`). It is the v5 drawing edited in the same
1496×1051 frame; a pixel diff against v5 shows every change, and all 33 pins were checked by
drawing them over it. Fixture v24 → v25:

- **New pins** (landmarks): **ADMIN** (32), the red building at the top that v4/v5 left
  unlabelled and that had no pin; **PUBLIC RESTROOM & SHOWERS** (33) on cabin 8, beside the
  Gurdwara (cabin 8 is drawn grey with an arrow from the label; the tree there is gone).
- **Renamed:** the cabins pin beside the Gurdwara is **CABINS 9–13** (id `cabins-8-13` kept).
- **Moved:** **The L** 74.2/13.3 → 70.0/13.5 (the pitches, the no-cars sign and The L shifted
  left); **Drop-off Zone** 44.2 → 42.2 in y (its sign is now a walking figure, a little higher);
  **Senior Parking · Entrance** 32.5 → 33.5 in x.
- **No pin change:** Inco Park is drawn as sand instead of lawn, arrows mark the parking field's
  way in and out, the First Aid label is redrawn, Cabin 29 lost its number (housing, no pin).
- **Production (2026-12-14):** an `apply.php` like v4's (`~/wsol26-map-v6-20261214/` on the
  server; dry run first, then `go`) uploaded the JPG as attachment 105094
  (`/wp-content/uploads/2026/12/winter-solstice-map-revised-v6.jpg`), set it as event 3's
  `map_image`, and upserted the 33 venues (add or update, nothing retired; no id held by another
  event); content version 44. Backup: `~/db-backups/ssa-before-wsol26-map-v6-20261214.sql`.
  `sync?…&since=N` returns v44 with the v6 map and the new pins.
- **Stale cache found:** the bare `sync?event=winter-solstice-2026` URL (no `since`), which a
  fresh install's first discovery fetches, is served by nginx as `STALE` content version 36
  (v3 map, 21 venues) and does not refresh. The app then syncs with `since=36` and gets v44, so
  attendees end up current, but that URL should be purged (and REST excluded from the page cache).
  Tried on 2026-12-14 without success: nginx-helper's `purge_url()` (its `get_request` method
  sends `GET /purge/<path>` and drops the query string), a direct
  `GET /purge/wp-json/3ho-solstice/v1/sync?event=winter-solstice-2026` from the server (HTTP 412:
  no such key, so the entry is stored under another cache key), and `wp nginx-helper purge-all`
  is no way out either (it empties `/var/run/nginx-cache`, which this account cannot see). The
  fresh response carries `Set-Cookie: _fbp`, which likely keeps nginx from replacing the stale
  entry. Left: purge from the hosting panel, or have discovery fetch `…&since=0` in the next
  native build.

## What changed on 2026-12-14 (later): the sheet's Wednesday and Sunday venues, and The L

The team changed the class days' venues in the General Program and told the owner, who
confirmed the reading (the red fill is not a guide this time: the 2026-12-09 cells keep it and
some of today's moves have none). Read column by column, fixture v22 → v23, still 93 items:

- **Wednesday:** *Raising the Heart* (Chris Maanas) Inco Park → **Tantric Shelter**; *Mera Man
  Loche* (Sat Nam Kaur) Churuata → **Tantric Shelter**. **Ministers Gathering** is "internal,
  not published" in the sheet and comes out (owner); the Replace import retires it.
- **Sunday:** *Divine Mother* (Devi Rajpriti Kaur) Churuata → **Tantric Shelter**; *Glandular
  Summit* (Dyal Gobinde) Inco Park → **Tantric Shelter**; *Conscious Communication within
  Silence* (Jot Simrit) Churuata → **Inco Park**; *Stories of Inspiration* (Sat Kirin Kaur)
  Churuata → **Tantric Shelter**; *Tantric Integration Circle* (Shakta Kaur) Tree Pavilion →
  **Churuata**. New: **Grilled Vegetables with Chef Hari Narayan**, 3:45–5:00 at the Tree Pavilion (the sheet's
  "Hari Narayan Grills"; the owner named the chef, fixture v24, content version 43; id
  `2026-12-20-1545-hari-narayan-grills` kept). Category *Community*, not *Meal*: meal items render as a plain row
  without a detail page.
- **Bad weather:** Inco Park's activities now move to **The L**, not the Tantric Shelter (owner).
  Inco Park's description and the note on its sessions say so — now three, all Sunday: Morning
  Sadhana, Conscious Communication, Rejuvenate. The L's description, which said it stands in
  when it is too sunny, now says Inco Park's activities move there in bad weather.
- Ids unchanged (no session changed time or title), so favorites and reminders survive.
- **Production (2026-12-14):** `wp ssa seed --replace` over SSH with the full program (93) and venues
  (31): Ministers Gathering retired, no venue retired; content version 42. The public bundle matches
  the fixture field by field. Backup: `~/db-backups/ssa-before-wsol26-v23-20261214.sql`. The program
  page's cache was purged.

## What changed on 2026-12-14: Inco Park's bad-weather fallback

The owner asked for a note that Inco Park's activities move to the **Tantric Shelter** in bad
weather. Fixture v21 → v22:

- **Venue:** Inco Park's description now ends "In bad weather, activities here move to the
  Tantric Shelter." It shows on the Map (venue list and pin card).
- **Sessions:** the app does not show a venue's description in the session detail, so the
  script appends "In bad weather, this session moves to the Tantric Shelter." (after a blank
  line) to every session whose `location` is Inco Park — today the four of Wednesday 9:45 and
  Sunday 9:45, 11:15 and 15:45. A session moved to Inco Park later gets it automatically.
- The L (roofed, past the parking field) stays described as the stand-in when it is too sunny.
- **Production (2026-12-14):** `wp ssa seed` over SSH with only the four sessions and the Inco Park
  venue (upsert, nothing retired); content version 41. Backup:
  `~/db-backups/ssa-before-wsol26-inco-weather-20261214.sql` on the server. The program page's cache
  was purged; on the website the note reads as the last sentence of each description (the page
  does not keep the blank line).

## What changed on 2026-12-12: Kiret Naam's map with parking

Kiret Naam sent a new map in the same #wsol26 thread (`references/wsol26-map-kiret-naam-2026-12-12.png`,
published as `references/winter-solstice-map-revised-v5.jpg`). It is the v4 drawing with additions in the
same 1496×1051 frame, so every existing pin stays put (checked by drawing all pins over it). Fixture v20 → v21:

- **New pins** (all landmarks): Drop-off Zone (beside the Kitchen), Dining Hall Restroom (between the Dining
  Hall and the Bazaar), Accessible Parking · Inco Park and · Cabins 10–11, Senior Parking · Entrance and
  · Cabins 12–13, and The L (two roofed spaces past the parking field that can stand in for Inco Park when it
  is too sunny). The parking field itself is drawn at the top; the existing Parking Lot pin is on it.
- **Bazaar, Registration and the Yogi Tea Café are one space** (Kiret Naam's answer): both descriptions say so;
  the two pins stay, one on each label.
- **No pin, by her answers:** Cabin 29 (housing), the red cabin once labelled Office (not used), the purple
  circles (yurts, not in use; their Y is gone from the drawing).
- **Production:** the image is attachment 105007 on www.3ho.org, set as event 3's `map_image`; the 31 venues
  re-imported (Add or update, nothing retired; no id held by another event); content version 40. Backup:
  `~/db-backups/ssa-before-wsol26-map-v5-20261212.sql` on the server.

## What changed on 2026-12-11: the new map, and the rows other events had taken

**The map.** Kiret Naam Kaur sent the map after the site visit (`#wsol26`, 2026-12-10):
`references/wsol26-map-kiret-naam-2026-12-10.png`, published as
`references/winter-solstice-map-revised-v4.jpg` (1496×1051, the same frame as v3, so every pin that
did not move kept its coordinates). Fixture v19 → v20:

- **REGISTRATION** (pin 14, id `office`): the new map puts the registration desk next to First
  Aid, below the Bazaar / Yogi Tea Café; the red building at the top that v3 labelled OFFICE has
  no label now. Renamed and moved in place; *Arrival & Registration* on Tuesday points there.
  The Bazaar / Yogi Tea Café pin moved to the top of its label so the two do not overlap.
- **TREE PAVILION** pinned (13): the new map draws "PAVILLION TREE" where v3 had OUTDOOR KITCHEN.
- **OUTDOOR KITCHEN** removed (no longer on the map).
- **CAMPER'S RESTROOM & SHOWERS** new (24), above cabins 18–20.
- Not pinned: cabin 29, "The L", the Y circles, the accessible-entrance sign. Cabins 21–28
  keep their pin although the new map does not number them.

Production: the image is attachment 104945 on www.3ho.org
(`/wp-content/uploads/2026/12/winter-solstice-map-revised-v4.jpg`), set as event 3's
`map_image`; venues and categories re-imported for event 3 with Replace (24 venues, 14
categories, the Outdoor Kitchen retired) and the arrival session re-imported; content version
37 → 39. Backup: `~/db-backups/ssa-before-wsol26-map-v4-20261211.sql`. Scripts and files in
`~/wsol26-map-v4-20261211/` on the server.

**The rows other events had taken.** Venue and category ids are **global keys** in the plugin
(`ssa_venue.id`, `ssa_category.id`), and the importer writes with `REPLACE`, which moves a row
to whichever event wrote it last. The Women's Renewal 2027 and Summer Solstice 2027 imports
(2026-12-09/10) used bare ids — `tantric-shelter`, `gurdwara`, `dining-hall`, `meal`,
`sadhana`… — so on 2026-12-11 the live WSOL26 bundle had **3 of its 14 categories** (85 of
93 sessions naming a category it no longer carried) and no Tantric Shelter, Gurdwara or
Dining Hall (41 sessions without a venue). The re-import above took them back; SSOL27 and WRE27
now prefix their ids (`ssol27-…`, `wre27-…`, see [SSOL27.md](SSOL27.md) and
[WRE27.md](WRE27.md)). The archived events (winter-solstice-2025, summer-solstice-2026) lost
their rows the same way long ago and were left as they are. The plugin fix — refuse, or scope by
event, an id another event owns — is open (3ho.org repo).

## What changed on 2026-12-10

After the team's on-site check, the owner marked nine cells of the General Program in red
(Slack, 2026-12-09: "everything is highlighted red"; a new map was announced, not received
yet). Fixture v18 → v19, still 93 items; four titles changed, ids pinned:

- **Wed 9:45:** Chris Maanas at **Inco Park** (was Tree Pavilion; Sat Bir Singh stays at
  Churuata). **Wed 11:15:** *IKYTA Time: Under the Tree* (was *IKYTA Day*), Tree Pavilion.
- **Sun 9:45:** *Men's Sacred Healing Circle* (was *Men's Circle*; the cell's "scared" read
  as "sacred") with Chief Open Heart at the **Tree Pavilion**; Satwant Singh's *Morning
  Sadhana* at **Inco Park**.
- **Sun 11:15:** *Women's Circle: The Grace Within* with Kiret Naam Kaur at the **Tree
  Pavilion**; Dyal Gobinde's *Glandular Summit* at **Inco Park**.
- **Sun 3:45:** Sat Kirin Kaur's slot is *Stories of Inspiration: Maintaining Your Solstice
  Light* at the **Churuata** (no longer "To be announced"; no description sent); Shakta
  Kaur's *Tantric Integration Circle* at the **Tree Pavilion**; Khushbir Singh's
  *Rejuvenate* at **Inco Park**.

Imported 2026-12-10 with `wp ssa seed` (the nine rows, upsert; content version 37). The
public bundle then matched the fixture field by field, and the program page's cache was
purged for that URL only (`$nginx_purger->purge_url()` via `wp eval`).

## What changed on 2026-11-23

Not from the sheet: a list of 17 changes sent by the owner (fixture v14 → v15, still 93 items):

- **Titles:** *All-Camp Meditation & Karma Yoga / Team Meetings* (Wed, Sun); *Rehras Sahib*
  (also inside Tuesday's Gurdwara text); Tuesday's dinner is *Langar* ("Guru Ka Langar
  after the Gurdwara"). Ids pinned.
- **Venues:** new **DINING HALL**, in the Kitchen building (pinned the same day, fixture v16:
  pin 23 in the lower part of the yellow block, where the team's newer map labels it, and the
  Kitchen pin moved to the block's top part), for every meal, the WTY Monitors Meeting
  ("@ Dining Hall", as the sheet now says) and the WTY First Timers Meeting; Tuesday's
  Gurdwara ends "go to the Dining Hall for Guru Ka Langar". **BAZAAR / YOGI TEA** is
  **BAZAAR / YOGI TEA CAFÉ** (same id, so the import renames it). Wed 9:45: Chris Maanas at
  Tree Pavilion and Sat Bir Singh at Churuata (swapped; the sheet still has them the other
  way round).
- **Tue:** Arrival & Registration from 1:00 PM (the sheet still says 2–8).
- **Wed:** Gurdwara 6:00–7:15 AM with a Siri Singh Sahib lecture; the Akhand Paath / Sahej
  Paath sentence closes its description, with the readers' sign-up contact (Maha Atma,
  email given by the owner for publication). New *Ministers Gathering* 3:45–5:00 PM at
  Churuata ("3:45-54" in the request, confirmed as 5:00), so Sat Nam Rasayan's description no
  longer says "no parallel classes". **No Evening Gong.**
- **Thu, Fri:** Gurdwara 5:50–6:50 AM. **Sat:** Gurdwara unchanged (5:50–7:00) with "Bhog of
  the Akhand Paath / Sahej Paath at 6:15 AM". **Thu–Sat:** dinner "served after the White
  Tantric Yoga® program" (time unchanged, 5:30).
- **Sun:** Rensabai Kirtan's facilitator is *Multiple Artists* (plain text, like Kiret Naam
  Kaur), with Karina Skye, Livtar Singh, Japa Kaur and Sat Kiran named in the description.
- **Teachers:** Karuna removed (`DROPPED_TEACHERS` in the script). Production needs the
  teachers CSV in **Replace** to retire her row; *Add or update* would leave it.

## What changed on 2026-11-19

Read cell by cell against the 2026-10-29 copy (fixture v12 → v13, 92 → 93 items, 21 → 9
"To be announced"):

- **Tue:** registration hours given (2–8 PM, was 1–8 tagged); Gurdwara 2:00–5:30 PM added;
  "Orientation & First Sessions" removed; dinner langar style.
- **Every day:** Karma Yoga Action is 30 minutes (6:30–7:00), was an hour.
- **Full days (Wed, Sun, Mon):** Gurdwara starts 6:15, was 6:00. Akhand Paath starts Wed
  6:30 AM. Sikh and Minister vows Mon 6:45 AM.
- **Wed:** *Mera Man Loche* with Sat Nam Kaur replaces "SDI"; IKYTA Day with Rai Singh; the
  evening is the 3HO All-Star Music Jam plus the Evening Gong.
- **Thu–Sat:** evenings are the Yogi Tea Café Open Mic; the Kids Camp Gurdwara visit moves
  to Friday (transcription fix, the sheet always said Dec 18).
- **Sun:** new *Morning Sadhana: Developing a Daily Practice* with Satwant Singh (9:45, Tree
  Pavilion); Women's Circle with Kiret Naam Kaur; Tantric Integration Circle with Shakta
  Kaur; **the Tree Pavilion 3:45 cell reads "Sat Kirin Kaur" where "The Preserver: Karuna"
  was**; Nagar Kirtan 7:30–8:00; Rensabai at 8:00 PM.
- **Class descriptions** for ten classes, now that the Teacher Needs tab is readable.
- Gone from the sheet: the Amrit 2:00 AM note, "Let's have the music, and gong together."

## Open questions for the programming team

1. **Sat Kirin Kaur's class** (Sunday 3:45 PM, Churuata since 2026-12-10): titled *Stories
   of Inspiration: Maintaining Your Solstice Light*; still needs a description. Confirm too
   that Sat Kirin Kaur is Satkirin Kaur Khalsa (her summer photo is used).
2. **WTY hours.** Confirm start and end (published 8:00 AM–5:30 PM; 2025 ran to 6:00 PM).
3. **Gurdwara on full days** at 6:15: the time label changed but the duration column still
   says 1 hr 15 min (6:00–7:15).
4. **Akhand Paath** begins Wed 6:30 AM. When does it end?
5. **Monday's vows** ("Sikh/minister vows, morning Gurdwara on Dec 21st 645am"): are the
   vows at 6:45 inside a 6:15 Gurdwara, or does that Gurdwara start at 6:45?
6. **3HO All-Star Music Jam** venue: Yogi Tea Café (published) or Tantric Shelter (the
   column the cell sits in)?
7. **Evening Gong** on Thu–Sat (still tagged; Wednesday's was removed 2026-11-23) and who plays each night.
8. **Nagar Kirtan** time: 7:30–8:00 PM is inferred from the Closing Circle and Rensabai.
9. **Rensabai**: published with *Multiple Artists* and the four names (2026-11-23). It runs through the night, so Sunday's 10:00 PM Lights Out, which
   the sheet merges across Tue–Sun, may not apply.
10. **Sadhana leaders** for Thu–Mon.
11. ~~**Rewiring Stress into Strength** venue~~: settled, Tantric Shelter (owner, 2026-11-24).
12. **Sat Nam Rasayan** (Wed): one session 1:45–5:00 with a break, or two? And which title:
    the grid's or the form's.
13. **IKYTA Time: Under the Tree** (Wed 11:15): a description of the session.
14. **Kids Camp** daily schedule (Youth camp tab is empty).
15. **Profiles**: Kiret Naam Kaur (nothing yet); bios for Rai Singh, Shakta Kaur, Sat Kirin
    Kaur, Chief Open Heart and Karina Skye.
16. ~~**Tree Pavilion**: where it is on the map~~: pinned from the 2026-12-10 map.
17. A loose note ": Chris Maanas - Meditation" is still not placed anywhere.

## Importing into production

The production event is **`winter-solstice-2026`** (the fixture's `wsol26` is the mock's
slug). One import feeds both the app (sync bundle) and the website: the public page
<https://www.3ho.org/winter-solstice-2026/program-and-teachers/> renders the same rows
through the plugin's `[ssa_program]` / `[ssa_teachers]` shortcodes. Order, in **Event App →
Import** (`wp-admin/admin.php?page=ssa-import`):

1. **Venues** · `wsol26-venues.csv` · *Add or update* — updates Inco Park (now `kind` venue)
   and adds Tree Pavilion; the other rows are unchanged re-imports (pins included).
2. **Teachers** · `wsol26-teachers.csv` · *Add or update* — the 12 existing rows match by id,
   Chief Open Heart and Karina Skye are added.
3. **Program** · `wsol26-program.csv` · **Replace**, *Validate only* first, then for real.
   Replace retires the rows the file does not carry; favorites on the recurring items
   (same ids: Sadhana, Gurdwara, meals, Lights Out…) survive.

Every import bumps `content_version`; installed apps pick it up on their next sync.

**Done 2026-10-29** (fixture v11): venues 23 imported (content version 23), teachers 14
(v24), program 92 imported and **60** template rows retired (v25) — not 87, because 27
recurring ids were shared with the template and updated in place. The public bundle
afterwards: 92 sessions, no duplicate ids, every `location`, `category` and `facilitator`
joined, INCO PARK a venue with its pin, TREE PAVILION listed without one. Each later
change to the sheet repeats step 3 only (plus 1 or 2 when venues or teachers change).
Later that day the owner moved *WTY First Timers Meeting* to Tantric Shelter and *Rewiring
Stress into Strength* to Churuata directly in wp-admin (content version 27); fixture v12 and
the CSV carry the same venues, so the next Replace keeps them.

**Done 2026-11-19** (fixture v13, plugin 0.12.1): teachers 18 in *Add or update* (content
version 28; venues did not change and were not re-imported), then program in *Replace*,
validated first: 93 imported, **3** retired (v29) — *Orientation & First Sessions*, *SDI
Gathering* and *The Preserver*. The public bundle afterwards matches the fixture field by
field: 93 sessions, 18 teachers, no duplicate ids, every venue and category joined, Kiret
Naam Kaur the only facilitator without a profile.

**The website needs one more step.** The page is behind the nginx page cache, so after an
import the public URL keeps serving the old program (`x-cache-status: HIT`) while the app
already has the new one. Open the page logged in and use **Purge Current Page** in the admin
bar (it purges that URL only). Check with a logged-out request afterwards.

Sat Nam Kaur's photo followed the same day as a one-row teachers import in *Add or update*
(content version 30).

**Done 2026-11-23** (fixture v15, the owner's 17 changes): venues 24 in *Add or update*
(Dining Hall added, Yogi Tea Café renamed in place; content version 31), teachers 17 in
**Replace** (Karuna retired; v32), program 93 in *Replace*, validated first (Wednesday's
Evening Gong retired; v33). The public bundle afterwards matches the fixture field by field;
the only facilitators without a profile are Kiret Naam Kaur and "Multiple Artists". The
program page's cache was purged and serves the new program logged out. Karuna's card was then
taken out of the main page's hand-written Teacher Lineup (only that card; the saved content
matches what was sent), leaving 17 cards, and that page's cache was purged too.

**The main page's teacher grid is separate.** "The Teacher Lineup" on
<https://www.3ho.org/winter-solstice-2026/> is hand-written HTML inside that page's single
Custom HTML block (page 99243, about 120 KB), not the plugin, so an import never touches
it. It was brought from 12 to the same 18 teachers by hand on 2026-11-19: Siri Simran Kaur
first, the rest alphabetical, the six added cards using the photos on the app's web
deployment. It has to be edited again whenever the teacher list changes. Other people edit
that page: change only the cards, compare the saved content with what was sent, and purge
that page's cache afterwards too. Kiret Naam Kaur is not in the grid (no photo).

## Keeping it current

The sheet will change. Edit the transcription in `scripts/wsol26-official-program.mjs`
(the schedule is plain data at the bottom of the file; constants at the top hold venue and
teacher names and the shared copy), then:

```bash
node scripts/wsol26-official-program.mjs && npm run fixtures:csv -- wsol26
```

The script refuses to write when a `location`, `category` or `facilitator` does not match
the fixture by name, so a typo cannot reach the app as a session without a venue or teacher.
When the sheet moves or renames a session, pin its id (see *Ids are pinned* above). Then
update this doc's open questions and the CHANGELOG, re-import with Replace, and purge the
website page's cache.
