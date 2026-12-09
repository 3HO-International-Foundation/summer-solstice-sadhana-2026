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
- **Two landings** with the same content ([LANDINGS.md](LANDINGS.md)):
  - `landing-wre27`: scoped to Winter Solstice 2026 and **pinned**. It shows on
    the WSOL26 Event Home, where attendees spend December, and under *Featured* on
    the App Home.
  - `landing-wre27-event`: scoped to the WRE event itself, so its own Event Home
    also offers **Register today**. The Event Home has no registration button of
    its own.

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
| Import files | `scripts/fixtures/csv/womens-renewal-2027-{program,teachers,venues,categories,infoPages}.csv`; `womens-renewal-2027-landings.production.json` (both landings, Winter slug already set to `winter-solstice-2026`) |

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
4. **Summer Solstice 2027**: when that event is created, add a third landing scoped
   to it, like "After Solstice" in 2026.

## Importing into production (www.3ho.org)

1. *Event App → Events → Add*:
   - Slug `womens-renewal-2027`, name as above, dates 2027-06-28 → 2027-06-30,
     timezone `America/Denver`, location as in the fixture, status **active**.
   - Summary as in `home.json`, cover `CR_36769.jpg` from the Media Library.
   - Registration URL
     `https://register.3ho.org/e/wre27/?ref=event_app&utm_source=event_app&utm_medium=events_list&utm_campaign=womens_renewal_2027`.
   - Do **not** make it the current event: `events/current` must stay
     `winter-solstice-2026`.
2. *Event App → Import*, event `womens-renewal-2027`, **Add or update**,
   *Validate only* first: categories, then venues, then teachers, then program,
   then Info pages.
3. *Import → Landings*: paste `womens-renewal-2027-landings.production.json`.
4. Check `GET /wp-json/3ho-solstice/v1/home`. It must list the event with its
   `registrationUrl` and both landings. Then open the app: Home → *Featured*, the
   Winter Solstice Event Home tile, and the WRE event.
