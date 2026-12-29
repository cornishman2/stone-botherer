# Daze Out

England's monuments, castles and trig points. Formerly Stone Botherer (renamed V1.44; storage keys, databases and backup folders unchanged, so existing plans, visits and photos carry over). Built from Trekta V2.046 (copied and adapted; Trekta itself unchanged), renamed Stone Botherer V1.0; V1.2 restores Trekta's My Maps home page, called My Plans here, with plans and folders.

Home is your plans and folders, as in Trekta, with your total visited and nearest unvisited monument at the top. Create a plan for one or more places of interest and add monuments to it from their cards. Map and Explore show the red Scheduled Monument areas; tap a red area for its full name. Plan routes, follow them, record journeys, keep photos and notes.

England only. A red area means the place is protected by law; it does not mean you may enter. Check access, paths and signs on the ground. Some sites are on private land or buried with nothing to see.

Data: Scheduled Monuments and Listed Buildings © Historic England, Open Government Licence v3.0. Trig Points from the Ordnance Survey trig archive, Open Government Licence v3.0. Contains Ordnance Survey data © Crown copyright and database right. Map and search © OpenStreetMap contributors, ODbL.

V1.33: Add a place anywhere — Explore crosshair or Map crosshair saves your own place (a rock outcrop, a layby) into the open plan only. User places never join the official Scheduled Monuments list; they show in the Places list marked “Your place”. V1.34: Type picker has expandable sections as in Trekta; V1.33.1: Map crosshair Cancel exits reliably and the Add panel scrolls into view. V1.35: Quick Log a Place removed from the Map (and full-screen Map); Add a place crosshair starts at your GPS position when there is a fix, otherwise at the map centre, drag to adjust. Explore Add a place here and pocket-lock Photo are unchanged. V1.35.1: if your GPS position is hidden, the Add a place crosshair stays at the centre of the current map with no jump; shown with a fix it starts at GPS.
 V1.36: Places you added have the same buttons as monuments — Mark visited, Plan route to here, Photo, Nearest parking, Favourite, Notes and the full-width Add/Remove intended-destination button for the open plan — in the same detail panel under the map. No official record button: Your place has no list entry id. V1.36.1: the Photo button is full width in monument and user place detail panels. V1.37: the Show on map button is removed from monument and user place detail panels — it duplicated Centre Map on the card, which is now the one phrase everywhere, including Home nearest. V1.37.1: Nearest parking results are stacked full width — description, then a full-width Directions button underneath — with a clear line between each parking place. V1.37.2: Nearest parking is the last button in monument and user place detail panels, with its expanded list directly underneath it; the Add/Remove plan button sits above it.

- V1.38: multiple photos per monument and user place. Adding appends, all shown as thumbnails, tap to view larger, delete removes only that photo. Legacy single monument photo kept as first. Visits export includes all monument photos.
- V1.38.1: monument photos join the backup folder copies (Downloads/StoneBotherer/Photos, sbm: ids) with Repair monument photos in Settings. Plan/place photos already had backup folder, ZIP/JSON, gallery and Repair from Trekta/Detekta machinery.
- V1.38.2: monument and user-place photos open in Trekta's own gallery (full-screen, swipe, Copy, Share, press-and-hold to copy, Prev/Next, 1 of N) instead of a plainer viewer. Delete still asks first and removes only that photo.
- V1.39: Photos in monument and user-place panels match Trekta's place-card Photos section: expandable "Photos — 1 photo/2 photos", one photo large and full width, several kept large one at a time with swipe, dots and "1 of N", small dark trash circle on the photo (delete asks first, that photo only), Add Photo full-width outline button underneath. No row of red Delete buttons. Distance in panels only from a fresh, reasonably accurate GPS fix and labelled "from you"; stale, coarse or tour pretend positions show no distance.

- V1.40: Photos are on the first panel — the expanded Monuments card carries the Trekta Photos section (large photo, Add Photo, trash asks first, tap for gallery) for monuments and user places, without opening Full details. Full details replaces the card in the list, so only one Photos section shows and no duplicate entry appears; Map/Explore detail panels keep Photos as their first panel.
- V1.40.1: Add Photo is an orange filled full-width button with white text in every Photos section.
- V1.40.2: Photos appear only in the first view — the expanded card in Monuments/Home; Full details there no longer repeats them. Map/Explore detail panels keep Photos, as that panel is the first view.
- V1.41: Full details removed. The expanded card in Monuments/Home is the one panel for monuments and your places: Photos first, before the buttons, then Notes, Mark visited/Favourite, Centre Map/Plan route to here, Add/Remove plan full width, and Nearest parking last with its list underneath. The Map/Explore panel under the map uses the same order. Notes save as typed and do not by themselves mark a monument visited.
- V1.41.1: monument markers no longer vanish when zooming out a little. They stay visible to county/regional view (zoom 6) on Map, Explore and pocket lock, shrinking as the map zooms out; red areas keep their zoom 11.5 gate. Zoomed-out markers are capped by spatial thinning over the viewport — intended, then visited, then favourite monuments win their area — so dots stay spread over the whole view and the full list is never scanned per render.
- V1.41.3: monument dots and intended stars have a minimum visible size. Zooming out brings them to that size by zoom 8 (ordinary radius 3.5, intended 6.5, star 9, label 10) and they stay exactly that size at every lower zoom, never shrinking to invisible.
- V1.41.2: no zoom gate at all on monument markers, stars or labels, at any zoom on Map, Explore or pocket lock. Dots shrink to tiny at England view and never disappear; the spatial cap still spreads them and intended destinations win their area. Existing layers have their zoom range forced open on setup, so a layer left by an earlier version cannot keep hiding them.
- V1.41.5: tapping a monument dot on Map or Explore opens its small popup panel with Details. The tap is hit-tested against the dots actually drawn, nearest first; red areas still open the same popup, empty map closes it, and dragging still pans.

- V1.43: layer buttons under the Map and Explore maps (Scheduled Monuments / Castles / Abbeys & Priories / Cathedrals), pressed = coloured and ticked, several on at once, remembered, and the same switches as the Search & Filter tick boxes. Turning Scheduled Monuments off also hides the red areas. Intended destinations are marked with a star. No duplicate scanning in display; the listed data still excludes the 302 already-scheduled places, so those show once.
- V1.42: castles, abbeys, priories and cathedrals from Historic England Listed Buildings (NHLE, OGL) join the Places list, search, map dots, popup and panel with the same buttons, labelled by kind and grade, no red boundary unless also scheduled. Ones already Scheduled Monuments are not duplicated. Search & Filter tick boxes (Scheduled Monuments / Castles / Abbeys & Priories / Cathedrals, all on by default) hide a kind in the list and on the map.

- V1.44: renamed Daze Out. Trig Points layer (3,283 Ordnance Survey pillars in England, not marked destroyed; triangle markers, Mark bagged, same panel/buttons). Listed castles/abbeys/cathedrals that are also Scheduled Monuments are restored as their own layer entries (362 added back; 460 castles, 566 abbeys/priories, 63 cathedrals in total), so the Castles layer includes St Mawes Castle; with both layers on the same place shows twice, each entry with its own panel, visits and photos.

V1.46: Monuments tab renamed Places (list, headings, counts, Search & Filter, Help and tours); Scheduled Monuments layer name unchanged. Layer buttons keep their colours in high contrast. No storage change.
- V1.53: own place panel aligned with Trekta's expanded place card: Name and Type editable inline, and Trekta's More actions contents — **Show QR**, **Share**, **Delete** — sit directly at the bottom with no wrapper. Delete is immediate, message “Place deleted.” Official places cannot be deleted. Copies of photos already saved in Downloads remain.
- V1.51: the map defines the Places list — places in the current/last Map or Explore viewport for the layers turned on, nearest the map centre first, heading “Places in the map area”. Layer buttons and Search & Filter tick boxes are the same switches, always in sync. No plan scope in Places filtering and no Intended filter: intended destination only changes appearance (amber star). Search by name/grid still looks anywhere in England; clearing it returns to the map area. Visited/Favourites remain OR tick boxes.

- V1.54: Settings has **Visits and favourites** — Save a copy (with monument photos) and Restore (adds only). A daily copy without photos also goes to the backup folder's JSON folder. Reset ALL Local Data now removes Daze Out's own storage only; Trekta and Detekta share the web address.

- V1.55: Map/Explore panel heading shows the real kind (Castle, Abbey, Cathedral, Trig Point) instead of always Scheduled Monument; trig points no longer show a list entry code. Map dots turn green when a place with a note or photo is marked visited.

- V1.56: Places Search & Filter has a Plan selector again. All plans follows the map area as before; one plan shows that plan's intended destinations and own places wherever the map is. Layers and tick boxes still filter; search looks anywhere in England.

- V1.57: tours and Help lead with the person's interest. New spoken tours for Trig Bagging, Monuments, Castles, Abbeys & Priories and Cathedrals; Getting Started, own places and getting-there tours rewritten for the current Places page; Help updated. Tours restore layer and list choices afterwards.

- V1.58: numbered trips in each plan. 'Plan to visit' on every place picks a trip (one per place); the map star shows the number; Places can list one trip; Trips panel above Routes and Journeys on the Map. Earlier intended destinations become Trip 1. 'Plan route to here' is now 'Route to here'.

- V1.58.1: entries in the Trips panel styled like Routes and Journeys (no square boxes).

- V1.59: 'Want to visit' (no trip yet), marked with a star on the map and listed below the numbered trips.

- V1.60: plan a route from a trip: choose the trip, tap its places in order; they are numbered in visiting order and joined with straight lines, ready to edit.

- V1.61: the start and end of a saved planned route are places; bare-map ones are created as 'Start of …' / 'End of …' and tidied away with the route unless edited.

- V1.62: arrowheads on each section of planned routes.

- V1.63: Show/Hide position is remembered after a refresh.

- V1.64: an open planned route lists its places in order, including start and end, with type and notes.

- V1.65: while editing a route, tap a place to remove it or add it; tap a + first to choose the section; arrows redraw on every change.

- V1.66: moving a place off a trip offers to take it off that trip's route.

- V1.67: additions to a saved route go between its start and finish; taking off the start or finish lets the next tap replace it.

- V1.68: saving a trip's route updates the trip on the places added or removed.

- V1.69: every place on a trip's route gets its number in walking order, including ones not already on the trip.

- V1.70: New trip button; tap places on or off; Edit trip, Plan route and Delete trip on each trip's card.

- V1.71: Places opens on the open plan; Map area replaces All plans.

- V1.72: map marks show the type icon when zoomed in; trip number in a corner badge.

- V1.73: map labels and pop-ups show the official name, not the list number; all-capital names in normal capitals.

- V1.74: Master plan (step 1): every plan on one map and in Places.

- V1.75: places on a trip or saved route always show on the maps.

- V1.76: Master plan step 2: add places with no plan; move them into a plan.

- V1.77: the Master plan opens whenever no other plan is open.
- V1.78: every mark is named from town level; places on the Master map have their own icons and names.
- V1.79: journeys are purple unless you choose a colour; the guessed travel type is no longer shown; one Keep journeys for setting.
- V1.80: Edit route opens straight on the map with a list of stops to move or take off; Edit trip has the same list; Undo, Cancel and Save only.
- V1.81: route name and colour always show below the stop list.
- V1.82: the chosen route colour has a thick ring and a tick.
- V1.83: new home page picture.
- V1.84: the visited count is at the bottom of the home page.
- V1.85: a simpler home page. Master plan, photo warning and tour invitation are one line each; search, sort and new folder show only with more than five plans; the visited count is on the Places page.
- V1.86: the demo plan is no longer created. Existing copies are left alone.
- V1.87: new users no longer get an empty starter plan; the Master plan is ready instead.
- V1.88: search and sort removed from the home page; Create new folder sits above Recently deleted.
- V1.89: choose or type a folder when creating a new plan.
- V1.90: a cleaner More for this plan list.
