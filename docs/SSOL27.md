# Summer Solstice Sadhana 2027: preliminary skeleton

Summer Solstice Sadhana 2027 (`summer-solstice-2027`, June 18–26, 2027, Ram Das Puri) is
published in the app **before its schedule exists**. On 2026-12-09 the owner asked to activate
it with a skeleton program "based on what is generally done", without teachers, since none are
confirmed yet.

## What the skeleton is

`scripts/ssol27-skeleton.mjs` lays the 2026 camp rhythm (the booklet program in
`src/data/program.json`) onto the 2027 dates. 2027 falls on the same weekdays as 2026, Friday to
Saturday, so each 2026 day maps onto the same weekday:

| 2027 | Day |
|---|---|
| Fri Jun 18 | Registration, dinner, Opening Circle |
| Sat Jun 19 | Peace Prayer Day (walk in the morning, celebration after lunch), one workshop block |
| Sun Jun 20 | Sunday Gurdwara, two workshop blocks |
| Mon Jun 21 | Three workshop blocks, WTY First-Timers Dinner |
| Tue–Thu Jun 22–24 | White Tantric Yoga® 8:00–17:30 |
| Fri Jun 25 | Workshop blocks, Closing Circle, Rensabhai Kirtan |
| Sat Jun 26 | Close Camp at noon |

Every day of camp also has the wake-up call, Aquarian Sadhana, Gurdwara, breakfast, Rehras,
dinner, Karma Yoga and evening music or gong, at the 2026 times.

- Teacher-led classes become one **"Workshops & Classes"** item per time slot, with no venue and
  "titles and teachers will be announced".
- No teachers. The app's Teachers page shows "Teachers coming soon" for any event without them.
- Four venues (Tantric Shelter, Atma Shelter, Dining Hall, Gurdwara) and eleven categories, as
  the skeleton uses them. White Tantric Yoga® gets its own category; 2026 filed it under Meditation.
- One Info page, `ssol27-about`: dates, place, the fact that the schedule is preliminary, and
  that registration opens soon. The app's Info catalog lists it under Start Here, featured.

Result: fixture `scripts/fixtures/summer-solstice-2027.json` (v1), 102 sessions; import files
`scripts/fixtures/csv/summer-solstice-2027-*`.

## Event row

- Dates, location and registration URL (`https://register.3ho.org/e/ssol27/?src=event_app`) were
  already set in production. The register page says "Registration opens soon".
- Summary and cover set on import. The cover is the register page's image
  (`register.3ho.org/wp-content/uploads/2026/12/ssol27-sadhana-celebration-2027-1024x663.webp`).
- Status moved from `archived` to `active`.

## Which event a new install opens

`events/current` picks by date among active events. Winter Solstice 2026 stays current through
December 21; from December 22 Summer 2027 becomes current, and Women's Renewal 2027 from June 27.
A device whose event was picked manually keeps it.

## In production (www.3ho.org)

Imported on 2026-12-09 over SSH, like WRE27 (see [WRE27.md](WRE27.md)):

1. Seed files in `~/ssol27-seed-20261209/` (program, venues, categories, info-pages).
2. Backup of the plugin tables: `~/db-backups/ssa-before-ssol27-20261209.sql`.
3. Dry run with `THREEHO_SSA_Importer::upsert(..., true)` for event id 4: nothing rejected.
4. `wp ssa seed --dir=~/ssol27-seed-20261209 --event=summer-solstice-2027` → content version 2.
5. `$wpdb->update` on `_OW9_ssa_event`: `status = active`, summary, cover.

The Women's Renewal tile on this event's home is `landing-wre27-ssol27` (published 2026-12-10,
see [WRE27.md](WRE27.md)). An older **draft** landing `womens-renewal-2027` is also scoped to this
event, with outdated content; leave it a draft or delete it.


**Ids re-keyed on 2026-12-11.** Venue and category ids are global keys in the plugin, and this
event's first import used bare ones (`gurdwara`, `meal`, …), which took those rows away from
the other events (WSOL26 lost three venues and eleven categories; see
[WSOL26-PROGRAM.md](WSOL26-PROGRAM.md)). They are now `ssol27-…`; re-imported with Replace for
event 4 (the old ids retired), content version bumped. Backup:
`~/db-backups/ssa-before-rekey-20261211.sql`; files in `~/rekey-20261211/` on the server.

## Updating it

When the real schedule arrives, replace the skeleton rather than patching it: the ids are
`date-HHMM-title`, so new sessions do not overwrite skeleton rows. Seed with `--replace` to retire
the skeleton rows that the new program no longer carries.

## Open questions

- Peace Prayer Day date: in 2026 it was the first Saturday (June 20, the day before the solstice).
  2027 keeps the first Saturday (June 19); the solstice itself is Monday, June 21.
- 2026 lists no lunch except on Peace Prayer Day, so the skeleton does not either.
- Map: the event has no map image of its own yet.
