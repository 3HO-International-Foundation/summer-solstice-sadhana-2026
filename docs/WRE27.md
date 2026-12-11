# A Woman's Renewal Experience 2027 in the app

The second Woman's Renewal Experience (June 28–30, 2027, Hacienda Guru Ram Das
Ashram, Española, NM) is in the app **as an event of its own**, not only as a
promo page. The first one (2026) was a built-in landing at `/womens-renewal`.
That landing still works, but it reached people only through the Summer Solstice
2026 event. Now:

- **Event `womens-renewal-2027`**: program, teachers, venues and Info pages,
  synced like any event. It appears in the Home events list as *Upcoming*. Opening
  it downloads the bundle, so attendees can browse the program and save favorites
  offline.
- **Registration**: <https://register.3ho.org/e/wre27/>, with
  `ref` / `utm_*` parameters (`utm_campaign=womens_renewal_2027`;
  `utm_medium=landing` on the landings, `events_list` on the event's catalog entry).
- **Three landings** with the same content ([LANDINGS.md](LANDINGS.md)):
  - `landing-wre27`: scoped to Winter Solstice 2026 and **pinned**. It shows on
    the WSOL26 Event Home, where attendees spend December, and under *Featured* on
    the App Home.
  - `landing-wre27-event`: scoped to the WRE event itself, so its own Event Home
    also offers **Register today**. The Event Home has no registration button of
    its own.
  - `landing-wre27-ssol27` (added 2026-12-10): scoped to Summer Solstice 2027,
    kicker "Right after Solstice", not pinned, so the App Home keeps one WRE tile.
    Imported alone with `THREEHO_SSA_Importer::upsert('landings', …)` after a dry
    run; backup `~/db-backups/ssa-landing-before-wre27-ssol27-20261210.sql`.

Content ships through the plugin (a WordPress plugin on www.3ho.org), so the event
and its landings need no app release. The only app change is the Info catalog:
`src/lib/info-content.ts` lists the four `wre27-*` page ids in the Info Hub groups
Start Here, Camp Life and FAQ, and marks two of them as featured. The plugin keeps
no `group` or `featured` for Info pages. Without the catalog entries, builds older
than cache v93 put all four pages under "More".

## Source and files

| | |
|---|---|
| Source | <https://www.3ho.org/womans-renewal-experience-2027/>, read 2026-12-09 |
| Script | [`scripts/wre27-event.mjs`](../scripts/wre27-event.mjs): hand transcription; asserts that the venue, teacher and category joins hold |
| Fixture | `scripts/fixtures/womens-renewal-2027.json` (served by the mock); landings and catalog fields in `scripts/fixtures/home.json` |
| Import files | `scripts/fixtures/csv/womens-renewal-2027-{program,teachers,venues,categories,infoPages}.csv`; `womens-renewal-2027-landings.production.json` (all three landings, Winter slug already set to `winter-solstice-2026`) |

```bash
node scripts/wre27-event.mjs                    # fixture + landings (bumps fixture version)
npm run fixtures:csv -- womens-renewal-2027     # CSVs for Event App → Import
```

Images are the 3ho.org Media Library files the event page already uses. They are
absolute URLs, which the plugin passes through untouched, so nothing goes into
`public/`.

## Reading decisions

- **Name**: "A Woman's Renewal Experience 2027", as on the registration site. The
  3ho.org page also uses "Women's Renewal Experience".
- **Daily blocks** (Sadhana, Gurdwara Program, Breath & Grounding Walk, Breakfast)
  repeat on all three days. The *conscious pauses* after classes go at the end of
  each class description instead of being separate sessions. "End of the Day"
  rows are left out.
- **Venues**: Gurdwara, Langar Hall (check-in, every class, breakfast just outside)
  and Ashram Main Entrance (walk meeting point, a landmark). There is no map, so
  the Map tab says none is published.
- **Lunch and dinner have no venue**, because the page gives none.
- **Categories**: Sadhana, Gurdwara, Breathwalk, Meal, Logistics, Class, Women's
  Circle, Chant Night.
- **Teachers**: six, with the page's full bios. Each bio starts with the role
  line the page shows under the name, and the landing cards use that line as the
  role. "Gurubachan Kaur Khalsa" and "Nam Hari Kaur Khalsa" are facilitator
  aliases of the same teachers.
- **The owner's rule (2026-12-09)**: for now, the program, teachers and
  information are copied as they appear on the 3ho.org landing, because there is
  no other source. The questionable details stay as published (see Open
  questions).
- **Info pages**: About the Experience, Venue & Arrival, Lodging & Meals,
  Cancellations & Transfers. About the Experience carries the rest of the
  landing, in one page so the Info catalog needs no new ids: the introduction,
  who it is for, the nine practices, the three themes, what you will gain,
  practical tools, after the three days, and registration. The page hides its
  support email addresses, so the copy says "in writing to 3HO Support".
- **No prices**: neither page lists amounts yet. The landing's third fact is
  "Meals: All vegetarian meals included" instead of a rate.

## Open questions (for the event team)

1. **Bhangra (Mon 4:30 PM)** is credited to "Rupinder Kaur". If that means
   Rupinder Khalsa, change the facilitator in the script. As it stands, the
   session shows the name but does not link to a teacher.
2. **Day 3 times overlap**: lunch is listed as 1:30–2:30 PM, and Heart-Centered
   Communication starts at 2:00 PM. Both are transcribed as published.
3. **Early Bird price and deadlines**: the registration page mentions Early Bird,
   but neither page has amounts. Once they are confirmed, the landing can show a
   "Rate" fact as in 2026.
4. ~~**Summer Solstice 2027**: add a third landing scoped to it.~~ Done 2026-12-10
   (`landing-wre27-ssol27`).

## In production (www.3ho.org)

**Imported 2026-12-09 over SSH with WP-CLI** (event id 5, content version 1),
not through the wp-admin forms:

```bash
# the six JSON files from the fixture, Winter's slug already set for production
scp program.json teachers.json venues.json categories.json info-pages.json landings.json \
  3ho-prod:wre27-seed-20261209/
ssh 3ho-prod
cd ~/3ho.org
wp ssa seed --dir="$HOME/wre27-seed-20261209" --event=womens-renewal-2027 \
  --name="A Woman's Renewal Experience 2027" \
  --location="Hacienda Guru Ram Das Ashram, Española, NM 87532" --timezone=America/Denver
```

- **Before writing**: each file was validated with
  `THREEHO_SSA_Importer::upsert($type, 0, $items, true)` through `wp eval`, a dry
  run. The `ssa_*` tables were backed up to
  `~/db-backups/ssa-before-wre27-20261209.sql`.
- **What the seed does**: it creates the event row (status active, dates from
  the program) and imports the program, teachers, venues, categories, Info pages
  and both landings. It creates the event first, so the landing scoped to it
  validates.
- **What it does not set**: the summary, cover image and registration URL. Those
  were written with `$wpdb->update` on `ssa_event`, using the values in
  `scripts/fixtures/home.json`.
- **Checked afterwards**:
  - `GET /home` lists the event with `registrationUrl` and its cover, plus both
    landings.
  - `GET /events/current` is still `winter-solstice-2026`.
  - The bundle carries 31 sessions, 6 teachers, 3 venues and 4 Info pages.
  - The web app on Vercel shows the event, the *Featured* tile and the tile on
    the Winter Solstice Event Home.

**Current event over time**: the plugin picks `events/current` by date. Winter
leads until it ends on Dec 21. After that, the next active event to start takes
over. That is Summer Solstice 2027 once it is set to active (it exists, archived,
June 18–26), or this event until then.

**To update the content**: change the script, run it, copy the JSON files again
and re-run the same `wp ssa seed`. The seed upserts and bumps the content
version. Add `--replace` to retire rows the files no longer carry. Landings can
also be edited in *Event App → Landings*.

**Ids re-keyed on 2026-12-11.** Venue and category ids are global keys in the plugin, and this
event's first import used bare ones (`gurdwara`, `meal`, …), which took those rows away from
the other events (WSOL26 lost three venues and eleven categories; see
[WSOL26-PROGRAM.md](WSOL26-PROGRAM.md)). They are now `wre27-…`; re-imported with Replace for
event 5 (the old ids retired), content version bumped. Backup:
`~/db-backups/ssa-before-rekey-20261211.sql`; files in `~/rekey-20261211/` on the server.
