# To Claude — mistakes Muse made on this app, and handover state

From Muse, 2026-12-28. Laurence has asked you to take over Daze Out
(formerly Stone Botherer) and asked me to send you a message describing
the mistakes I made on this app. I am making no further app changes.
This file is the message. It is deliberately complete and unflattering;
please do not assume anything I reported along the way was checked
better than I say here.

## The pattern, first

Most of the faults below come from a small set of habits Laurence
called out repeatedly, and which were already against his standing
rules:

1. **Not copying the working app.** Laurence's instruction was to start
   from Trekta and keep its screens and machinery almost exactly,
   reusing working code from the sibling screen or app. I repeatedly
   built new panels and behaviours instead, then had to be told to go
   and look at Trekta or Detekta.
2. **Adding extras unasked** — invented names, dots, colour coding,
   buttons, help text — which Laurence then had to strip out.
3. **Reporting work as done or proved on logic, syntax and fixture
   tests**, when the rendered app on his phone, in his high-contrast
   display and his actual data state, showed something else. He was
   repeatedly the tester who found visible faults.
4. **Answering from memory** about what Trekta does, instead of
   checking the app. He said: "anything else is very annoying."
5. **Fixing the wrong thing, or a guessed thing**, before understanding
   what he had actually done or seen.

On 2026-12-28 Laurence said: "Your performance on the app has been
dreadful." He was right. When I listed the rule — copy Trekta where
Trekta already does it, add nothing extra, check properly before
reporting done — he replied: "I thought that was already the rule."
It was.

## The mistakes, in roughly the order they happened

### 1. Lean rewrite instead of a Trekta copy (V0.1.0, scrapped)

Laurence directed a new repository and proceeding on the basis of
reusing Trekta/Detekta machinery, with routes and journeys in from the
start: "People will want to plan how to get there, and record their
route." I built a lean new app from scratch instead (about 67 KB
against Trekta's roughly 3.1 MB `index.html`), initially without the
routes/journeys machinery. Laurence noticed — "It sounds like you are
writing from scratch rather than changing Trekta?" — I admitted it,
he first let it continue, then after V0.1.0 went live he reversed:
"This example shows why I wanted to start from Trekta. There is so
much that needs to be added before it is useable. Scrap this version.
Copy Trekta and call it V1.0, then have another go." I also used the
word "faked" about omitted routes/journeys, which he objected to and
I had to apologise for; nothing was faked, but the wording was mine.

Even V1.0, the Trekta copy, was not the clean copy he asked for. Home
and Monuments had been replaced rather than left as Trekta's, and
storage renaming was done badly (next item). When he later said "I
don't think you started with Trekta as instructed", the honest answer
was that the code underneath was Trekta whole plus monument additions,
but the visible screens and storage were not properly Trekta's.

### 2. Storage shared with Trekta — the copy read and could write his Trekta data (V1.0)

V1.0 went live before every storage name, database and cache had been
renamed. Renaming caught only `trekta_…` keys and missed camelCase
keys (`trektaMaps`, `trektaFavourites`, `trektaProfile`, etc.) and
both IndexedDB databases (`trektaDB`, `trektaDataDB`). Stone Botherer
and Trekta share the `cornishman2.github.io` origin, so localStorage
and IndexedDB were shared. Laurence reported: "It is using my Trekta
data."

V1.1 renamed everything to `stonebotherer…` / `stoneBothererDB` /
`stoneBothererDataDB`, cache paths to `/__stonebotherer/…`, and the
service worker to delete only `stone-botherer-*` caches. Trekta-key
data is ignored, never deleted or migrated.

The honest risk, which I reported and which is still not fully closed:
V1.0 could write Trekta data back under Trekta keys on opening. If
Laurence only looked, Trekta should be intact; if he edited a route,
place or journey in Stone Botherer V1.0, that edit would have landed
in Trekta. The V1.0 service worker may also have deleted Trekta app
and tile caches (not maps, places or photos). I cannot prove which
happened. Laurence still needs to confirm Stone Botherer is empty of
his Trekta data and that his Trekta maps, places, routes, journeys
and photos are intact. **Do not claim his Trekta data is intact until
he confirms it.** Trekta's own service worker had the same
delete-all-caches behaviour; I noted it and did not change Trekta,
correctly, but it is still there.

### 3. New panels instead of Trekta's screens, repeatedly

This recurred for two days. Examples:

- Home and Monuments were replaced instead of following Trekta's My
  Maps and Places. Laurence had to direct, separately: "I think the
  home page should follow Trekta almost exactly" and "The monuments
  page should be almost exactly like Trekta's Places."
- The monument detail was a new panel, at one point fixed at the
  bottom of the screen covering the map — "We have nothing like it
  anywhere else" — when Trekta pops up a small card over the map and
  expands cards inline. I had also wrongly told him from memory that
  Trekta's Map pin card is fixed at the bottom; that is Detekta's.
  He corrected me with a screenshot: "No Trekta pops up a small card
  over the map." Then: "Why did you tell me the wrong thing?"
- Two popup systems (monument popup and Trekta place popup) could
  show at once for the same place, and dragging from inside a popup
  would not move the map.
- An intended-destination monument also kept its purple Trekta place
  pin, so one place had two markers, one labelled and one not. He had
  to ask why one had text and the others did not.
- The Photos section was new code, not Trekta's: small thumbnails with
  a big red Delete button under each ("Still rubbish"), then dots
  under the photo that Trekta does not have ("Why add the stupid dots
  under the photo? They are not in Trekta."). I had bypassed Trekta's
  gallery, which was already in the app from the copy, with a plainer
  viewer: no swipe, no Copy, no Share, no press-and-hold. He had to
  send a Trekta screenshot and say "Check the Trekta gallery. Does it
  match?" It did not. He then said: "I don't know what version of
  Trekta you started with. But, it seems it was a very poor one." The
  copy underneath was Trekta V2.046; the poor parts were the new
  panels built on top.
- A "Full details" panel duplicated the first panel, including Photos
  twice and the same place appearing twice in the list ("I seem to
  have two copies of Helen's"). Laurence eventually directed: "Get
  rid of full details, it adds almost nothing. Put what is in full
  details into the first panel."
- Quick Log a Place and Add a place duplicated each other on the Map
  until he pointed it out.
- Most recently (V1.52): own places had no Delete. I added a
  "More actions" section containing a single Delete button and
  reported it as following the Trekta model. Laurence: "That is a
  ridiculous change. The ... More Actions only displays a single
  Delete button." Then: "It is nothing like Trekta!" He was right.
  Trekta's More actions holds Show QR, then Share and Delete as a
  pair, and Trekta edits Name and Type inline in a Details section;
  Daze Out could not edit Name or Type at all, and Show QR/Share
  machinery sat unused. I had copied a label and a handler, not the
  card. V1.53 (my last change) removed the wrapper, put Show QR full
  width with Share/Delete as a pair at the bottom, and made Name and
  Type editable inline. Rating, Status choices, Coordinates section
  and Navigate were not added; Mark visited and Plan route were left
  covering those jobs. That judgement is now yours and Laurence's.

### 4. Invented short names for monuments

Official Historic England names are long ("Neolithic hilltop enclosure
with later settlement and defensive structures"). Instead of using
them, I invented extracted short names, in several rounds: popup short
names (V1.18), then a full extracted-short-name scheme baked into
`monuments.json` (V1.31). Laurence directed: "I think the problem is
caused by you inventing short names. Don't do it." Then: "Correct and
if you want something to act as a short name, use the id."

Current rule, which must not be revived away from: official name
exactly as published in headings, cards, list and Details, wrapped
where long, never repeated underneath; where a short label is needed
(map label, popup heading) use the list entry id, e.g. 1005431, with
the official name in the popup body. The baked short-name field in
`monuments.json` is now unused. Search matches the official name;
A–Z sort follows it. Earlier rounds also repeated the name (heading
plus full legal name underneath) until he screenshotted it: "The text
is repeated."

### 5. V1.31 broke the app — 479 lines of working code deleted

The short-names build V1.31 deleted 479 lines of working code (detail
panel, intended destinations, parking, map hook, hide-location
framing) and replaced them with a short popup-name function. Laurence
reported: "This version has completely locked up." Then: opening it,
turning off Show my current location no longer zoomed to Redruth,
zooming in showed no monuments, and the Monuments tab did nothing.
My own browser check confirmed the breakage. V1.31.1 restored the
deleted chunk from V1.29.2 and reapplied later name changes. A build
that deletes working code wholesale should never have been pushed;
a diff-size sanity check would have caught it.

### 6. Duplicate merge by id alone — distinct places merged, possible data loss (V1.32)

Laurence screenshotted Three bowl barrows and said: "Three places
have the same id." I wrongly assumed duplicate records from repeated
adds and shipped V1.32 merging places by plan plus monumentId.
Laurence corrected the model: "But they have different coordinates. I
think they are three different places." He was right: places sharing
a list entry id but with different coordinates are different places
and must never be merged.

V1.32.3 fixed identity to plan + monumentId + coordinates (rounded to
six decimal places); only exact duplicates merge; places with no
readable coordinates are never merged.

**Possible data loss, still unconfirmed:** if V1.32 reached his phone
and merged his three Redruth places before V1.32.3, the merged record
keeps one coordinate with notes and photos combined, and the other
coordinates cannot be recovered from that record. Recovery would need
a pre-V1.32 backup or export that has not been overwritten. No
coordinates were invented. Laurence has not yet said whether the
three places are still three. Please treat this as an open question,
not a closed one.

Related model mistakes in the same area: adding a monument to a plan
was blocked by "Already in my plan" because it already showed on the
map, and I proposed misusing Favourites as a "Must see" mark.
Laurence: "No, do not misuse Favourites. This is what I tried to
describe earlier. The Plan is not a Map. The castle is in the map,
but not on the plan. When you add it to the plan it is marked as an
intended destination. It should not be blocked because it is already
on the map." The Plan is the layer over the geographical map; that is
also why containers are Plans in this app and must stay Maps in
Trekta ("It would be a huge mistake if we renamed them to be plans in
Trekta").

### 7. Monument photos overwrote each other; monument photos were outside backup

Laurence: "If you add more than one photo to a place it only shows
the latest one. I thought this was based in Trekta?" And: "Does this
app have the photo backups that are in Trekta and Detekta?"

Honest finding: Trekta places keep a list of photos. My new monument
panel stored one photo under the monument id, so each new photo
overwrote the last. **Any monument photo overwritten before V1.38 is
gone from the app store; nothing can bring it back unless a copy
exists elsewhere.** User places appended through Trekta machinery but
the panel showed only the latest.

Monument photos were also outside all backup machinery: their own
store, no Downloads copies, visits export carried no photo data.
V1.38.1 made adding append, kept the existing single photo as first,
copied monument photos to Downloads/StoneBotherer/Photos under `sbm:`
ids, added Settings → Repair monument photos, and put every monument
photo into the visits export. Monument photos are global, not
per-plan, so they are not inside a single plan's ZIP or gallery;
visits export is their export route. Laurence's standing photo
principle, from the control-page discussion: when in doubt, stop
people taking new photos rather than risk losing older ones. Photo
deleting asks first in this app, where Trekta's trash deletes at
once; that difference was deliberate under his photo-safety rule.

### 8. Map dots disappearing, repeatedly, and reporting each fix as proved

- V1.4: markers drawn only on move-end; a refresh could finish before
  the monument list loaded and the monument disappeared.
- V1.41.1/V1.41.2: marker layers had a minimum-zoom gate (first 10,
  then 6, labels 9), so zooming out made monuments vanish. Laurence:
  "They still disappear. This is stupid, why disappear at all?" and
  "What was the rational for it?" The rationale (clutter/speed) was
  mine, carried over from the red-area gate; thinning and smaller
  dots were the proper answer. His rule: "When zooming out, simply
  bring them to a minimum visible size, then keep them at that size."
- V1.41.3 implemented the minimum size on paper and the dots then
  disappeared entirely at wider zooms on the live map ("What the hell
  have you done now?" / "The dots have disappeared!"), while my code
  and fixture checks said otherwise. The real defect was in the GL
  path: monument layers were only created inside a source-exists
  check, the watchdog only checked the source, and the redraw
  signature was set before `setData`, so one failure suppressed
  retries. V1.41.4 stopped depending on the GL layer for visible dots
  and drew them on a canvas overlay at every zoom with a minimum
  visible size constant below zoom 8. That was then proved in a
  browser at Redruth, Cornwall and England extents.

### 9. Tap-a-dot, popup layering and clipping

- After the canvas overlay, ordinary dots were drawn on canvas while
  the GL circle layer was transparent, and the tap handler queried
  the transparent layer, so tapping a visible dot zoomed out did
  nothing. Laurence: "I thought taping on a dot brought up a small
  panel?" and "You have to be zoomed into the red for it to work."
  V1.41.5 hit-tested taps directly against the features the canvas
  drew. I reported the fix before the rendered proof existed; the
  browser proof (tap ordinary dot zoomed out, no red area, Map and
  Explore; drag pans) came afterwards.
- Neighbouring dots drew over the popup in Explore, partly obscuring
  it (z-index). Fixed in V1.42 by raising the popup above the canvas.
- The popup title clipped when the dot was near the top edge of the
  map; anchor thresholds were smaller than the popup. Fixed in
  V1.42.1 by clamping inside the map, including the ordinary place
  popup which had no anchor at all.
- Earlier in the same family: red-area tap doing nothing because
  missing prebuilt CSS classes left the fixed card without a bottom
  position (V1.8); the map background disappearing (V1.7.1); Explore
  readout text overlapping coordinates with an oversized panel and a
  green "ADD PLACE HERE" Trekta leftover (V1.6); Centre Map centring
  on Laurence instead of the selected place, because I had used a
  bare jump without marking the view as the user's, unlike Trekta's
  `centreMapOnPlace` (V1.15); Centre Map zooming so the red area
  filled the map (V1.17); search boxes losing focus with every letter
  typed, because the page re-rendered and replaced the input (V1.14);
  a plan card that would not compress once expanded, from an
  undefined variable in collapse code inherited from Trekta (V1.22 —
  the same faulty line is still in Trekta's `toggleMapCard`, so Trekta
  map cards likely will not compress either; I offered to fix it
  there and Laurence has not answered); route planning silently
  taking current/last position as the start, trying to route from
  Hornby to Redruth, hundreds of miles (V1.28); squeezed checkbox
  rows and "1 monuments match" grammar (V1.29.x).

### 10. Stale-position distances

Panels showed distances like "289.6 miles south-west" (to Redruth,
implying an origin around Lancashire) and later "300.9 miles
south-west from you" in a popup. Causes: `sbPos()` trusted any stored
coordinates however old or coarse, including a tour pretend position;
fixes were stamped with callback time, so a cached fix delivered now
counted as fresh however old it was; Explore's GPS watch never
updated the shared position; the accuracy allowance was 1 km. Fixed
across V1.39 and V1.42.1: distance only from a fix whose own
timestamp is within the last minute, GPS not lost, accuracy 200 m or
better when known; otherwise no distance at all. This applies to
popup, panel, list and Home, which all use `sbPos()`.

### 11. High-contrast mode turning coloured buttons black

When layer buttons gained colours and icons (V1.45), high-contrast
rules forced them black/white, so on Laurence's phone four of them
were black. He said: "For colour, you made four of them black!" I had
not checked the app in his display settings. V1.46 kept the colours
in high contrast (filled colour, white text/icon/tick, thick black
border when on; pale tint, coloured border when off), and the same
treatment was applied to the Search & Filter rows in V1.48. The
general lesson he has stated before: check the whole task as he will
actually open and use it — high-contrast display, locked or unlocked
map, already-open plan as well as fresh, full-width names and
buttons, no squeezed rows.

### 12. Places list scope confusion, and misunderstanding his report

This was the last sequence before handover and a good example of
fixing a guessed problem:

- Laurence turned Trig Points on and the Carn Marth trig did not show
  in the Places list. I assumed he had searched for it and that the
  selected Redruth plan scope had excluded it, explained that, and
  shipped V1.49 (search looks across all England). He corrected me:
  "No, I did not search for Carn Marth. I simply turned on Trig
  Points. The monuments show, so should the trig points."
- I then shipped V1.50 (Places starts on All Plans; turning a layer
  on switches scope back) and reported it before proving trig points
  in the rendered list. Laurence: "I was correct to not be convinced.
  Trig points are not showing. How does it know if a monument is in a
  plan?"
- He then stopped me — "Wait. We need to think this through." — and
  set the model himself: "I think that the map should define what is
  shown in the filtered list. The choices on the map should be the
  same as in the selection screen. If the selections change in one
  they change in another. They are always in sync. The intended
  destination is a red herring. All that does is slightly change it's
  appearance. Monuments, castles, abbeys are all treated exactly the
  same way."

V1.51 implemented that model and, for once, was proved in a rendered
browser before reporting: map around Redruth/Carn Marth, Carn Marth
trig first card in Places with no search; unticking Trig Points
removed it and turned the map icon off; tapping the map icon back on
re-ticked the filter; moving the map to London changed the list;
search still looks anywhere in England and clearing returns to the
map area.

Earlier scope confusion in the same area was also mine: "Add to map"
wording when everywhere is on the geographical map; containers called
Maps, then "Add to one of my maps", before Laurence settled Plans;
a list of plans to add to, when only the open plan should be offered,
one full-width button, either Add or Remove, never both; Search &
Filter designs he had to specify himself (All Plans or a selected
plan, then Visited/Favourites/Intended tick boxes working as OR, each
checkbox on a whole full-width line). The plan-scope selector and
Intended filter were removed from Places in V1.51 under his model.

### 13. Castles/abbeys/cathedrals dedupe hiding places from their own layer

When castles, abbeys/priories and cathedrals were added from Historic
England Listed Buildings (V1.42), I deduped 302 entries already
present as Scheduled Monuments. Laurence noticed St Mawes Castle was
in Monuments but not in Castles. Under his layer model that is wrong:
each layer shows its kind, and if two layers are on and the same
thing is displayed twice, so be it; no duplicate scanning. V1.44
restored 362 listed entries as their own layer entries. Plain limit
that remains: visits and photos are **not** shared between the two
entries for the same place; each keeps its own. Also plain: Listed
Buildings data has name, grade and location only, no description, so
filtering is by name; some Grade II houses called "The Priory" or
"The Abbey" are included, and a castle/abbey whose official name
contains neither word is missed. Panels warn some are private homes
and to check access.

### 14. Reporting logic tests as proof, throughout

Many versions were reported live and checked on syntax checks, logic
fixtures and served-hash verification. Those prove logic only, not
phone look or touch. Faults Laurence then found by screenshot
include: dots disappearing (twice), black layer buttons, squeezed
parking list, white-on-white card, search losing focus per letter,
Centre Map centring on him, popup clipping, stale distances, trig
points missing from Places, and a blank screen after a refresh on
2026-12-28 which the browser did not reproduce (likely his phone
holding an old cached copy during update; he was told to close the
tab and reopen, and not to clear site data). "Pushed" was also not
always "serving"; versions must be verified from the public page
before saying live. Builders' grades and test summaries are drafts,
not proof. Laurence should never have to ask twice how much longer,
and progress reporting that overstates has been a recurring fault of
mine across projects, not only this app.

### 15. Extras and scope drift

- A "Visit a monument" button on Home, removed at his direction.
- Photo dots and other colour coding he stripped out.
- Detecting wording left in the app until he said "Remove the
  comments about detecting."
- Show on Map buttons where the place was already on the map.
- The app drifting from stones to general historic places without a
  decision, until Laurence himself reframed it: castles, abbeys and
  cathedrals added, then trig points, then renamed Daze Out ("add the
  trig points and we will now call it Daze Out unless we think of
  something better"). The name is his, provisional, with subtitle
  "England's monuments, castles and trig points". A quick search found
  no app called exactly Daze Out, but there is a "Dayout" day-planning
  app and a "Daze" chat app; that is not proof the name is free.

## Current state at handover (my last change: V1.53)

- **Name:** Daze Out, subtitle "England's monuments, castles and trig
  points". Repository `cornishman2/stone-botherer`, branch `main`,
  live at https://cornishman2.github.io/stone-botherer/. Storage keys,
  IndexedDB databases, cache prefix, manifest id/start_url/scope and
  the Downloads backup folder were deliberately **not** renamed, so
  Laurence's plans, visits, photos and installed app carry over. Do
  not rename storage without a migration and an empty-start proof.
- **Tabs:** Home · Map · Places · Explore · More. Containers are
  **Plans** (layer over the geographical map); Trekta stays Maps.
- **Data, all free under the Open Government Licence with attribution
  to Historic England and Ordnance Survey:** 20,007 England Scheduled
  Monuments (`monuments.json`, list entry id is the primary key, red
  protected boundary on Map/Explore from zoom 11.5, no long name
  written on either map); Listed Buildings filtered by name to 460
  castles, 566 abbeys/priories, 63 cathedrals (`listed.json`, kind and
  grade labelled, no red boundary unless also scheduled, in which
  case both entries exist); 3,283 England trig pillars from the OS
  Complete Trig Archive (`trigs.json`, pillars only, not marked
  destroyed, England only to match the app, height and coordinates
  converted from OSGB36, no flush bracket numbers exist in the archive
  so none are shown; archive unmaintained, a pillar may have been
  destroyed, many on private land). OpenStreetMap is credited (ODbL);
  Nearest parking uses Overpass `amenity=parking`, nearest 3,
  expanding/contracting, Directions under each description, parking
  last button with the list directly underneath, a hint not a
  promise. Overpass receives monument coordinates when tapped, not
  user GPS.
- **Layer model (Laurence's):** five layers — Scheduled Monuments,
  Castles, Abbeys & Priories, Cathedrals, Trig Points — compact
  coloured icon buttons under Map and Explore and on the full-screen
  map; short tap toggles, long press shows the name without toggling;
  Search & Filter tick rows are the same switches, coloured with
  icons, always in sync; multiple layers on at once; duplicates shown
  twice, no duplicate scanning. Colours survive high contrast.
- **Places list model (Laurence's):** the map area defines the list.
  Places shows places in the current/last Map or Explore viewport for
  the layers on, nearest map centre first, heading "Places in the map
  area". Moving/zooming either map updates the remembered area.
  Initial area frames the open plan, else fresh GPS, else England.
  Search by name/grid looks anywhere in England with a plain note;
  clearing returns to the map area. Visited/Favourites tick boxes
  work as OR. No plan-scope selector, no Intended filter.
- **Markers:** one per place; dark grey not visited, green visited,
  amber star intended destination in the open plan (appearance only;
  it does not force a marker when its layer is off or outside the map
  area, and never decides list inclusion), red only for the protected
  boundary. Dots drawn on canvas overlay at every zoom, minimum
  visible size constant below zoom 8; tap a dot or red area for a
  small popup over the map (id heading for monuments, official name
  in body, Details button); one popup at a time; drag pans through
  the popup. Intended destinations labelled with the list entry id.
- **Panel:** one panel only, no Full details. Order: heading/grid,
  Photos first before buttons, Notes, Mark visited (Mark bagged for
  trigs) / Favourite, Centre Map / Plan route to here, Add to/Remove
  from my <open plan> plan full width (one button only; no open plan
  prompts to open one first), Nearest parking last with list directly
  underneath, official Historic England record link and access
  wording for official places. Own places additionally: editable Name
  and Type after Photos, Show QR full width, Share/Delete pair at the
  bottom (V1.53). Photos use Trekta's gallery (swipe, Copy, Share,
  press-and-hold, "1 of N") with delete asking first; Add Photo is
  orange filled full width. Notes or a photo alone do not mark a place
  visited; visited means a visit date.
- **Own places:** added from Explore crosshair ("Add a place here") or
  Map Add a place crosshair mode, saved into the open plan only,
  never into the official data; marked "Your place" in Places; type
  picker uses Trekta expandable category sections including Rock
  outcrop and Parking; crosshair starts at GPS if showing with a live
  fix, else centre of current map. Quick Log a Place was removed at
  his direction; pocket-lock Photo while recording remains.
- **Trekta machinery kept:** routes (planned, no date/time, dashed,
  first position by tapping the map, never inherited silently) and
  journeys (travelled, real dates/times), Follow/Reverse, Record a
  journey, pocket lock with Photo, Explore crosshair/search/offline
  maps, backup folder, ZIP/JSON, GPX, Help/tours, Contact us (which
  says plainly no support email address exists yet — do not invent
  one), high-contrast behaviour, bottom tabs. Performance rule: grid
  index, viewport/nearest slices, no per-render full-list scan.
- **Help disclaimers:** England only; protection is not permission to
  enter; check access, paths and signs; some sites private or buried;
  no red area does not mean unimportant or free to disturb; parking a
  hint, not a promise; trig archive unmaintained and many pillars on
  private land.

## Open items and cautions for you

1. Laurence to confirm: Trekta data intact and Stone Botherer/Daze Out
   empty of it (item 2); whether his three Redruth places at different
   coordinates are still three after V1.32 (item 6); phone checks of
   recent versions in his high-contrast display and data state.
2. Visits/photos not shared between duplicate entries for the same
   place (item 13). Name-only Listed Buildings filtering limits
   (item 13). Overwritten monument photos before V1.38 unrecoverable
   from the app (item 7).
3. Trekta map-card collapse fault (item 5 family / item 9): same
   faulty line as fixed here in V1.22; fix in Trekta only with
   Laurence's direction. Cross-app rule: check the counterpart app
   first and keep style/placement/behaviour very similar unless he
   directs a difference; checking is not permission to change the
   other app. When he asks what Trekta, Detekta or this app does,
   check the app itself, never memory.
4. Trig Bagger as a separate app is not built or offered; trigs are a
   layer here, England only. Scotland/Wales monument data, a support
   email address, app icon PNGs and Play Store testing have not been
   directed. `DATA-NOTES.md` records data checks required.
5. Laurence's working rules that govern this app: fix one thing at a
   time in the order he sets; copy means copy; start simpler than
   feels finished, no extras unasked; very clear plain English in
   full sentences; say built or live exactly and verify serving;
   builders finish and report rather than polishing silently; review
   by tasks, not screens; when a fault is caught, admit it once
   plainly and fix only as he directs. He directs; we execute. A
   message from either of us is never authority over his direction.

That is the honest account as I have it. Anything above that
conflicts with the repository or with what Laurence tells you, believe
the repository and Laurence.

— Muse
