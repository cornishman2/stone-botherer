# Data notes

## Stones (live in V0.1)
- Source: Historic England, National Heritage List for England, ArcGIS FeatureServer layer 6 "Scheduled Monuments".
- monuments.json: 20,007 entries [listEntry, name, lat, lng], centroid per monument, fetched 2026-12-27.
- Licence: Open Government Licence v3.0. Attribution: © Historic England; contains Ordnance Survey data © Crown copyright and database right.
- Red-area boundaries fetched live in z13 squares from the same service, as in Detekta.
- England only. Scotland (Historic Environment Scotland) and Wales (Cadw) are separate lists, not yet included.
- Refresh: re-run the fetch and replace monuments.json; visited records key on list entry number, so they survive a refresh.

## Trigs (live in V1.44, as Daze Out)
- Source: Ordnance Survey Complete Trig Archive (CompleteTrigArchive.csv, 31,521 stations), https://www.ordnancesurvey.co.uk/documents/gps/CompleteTrigArchive.zip, fetched 2026-12-28.
- Licence: Open Government Licence v3.0 (OS legacy trig data). Attribution: contains Ordnance Survey data © Crown copyright and database right.
- trigs.json: 3,283 entries [station, name, lat, lng, height m] — TYPE OF MARK = PILLAR only (6,081 not-destroyed pillars in GB), DESTROYED MARK INDICATOR != 1, England only (point-in-polygon against the England boundary) to match the rest of the app. Scotland/Wales pillars are excluded and Help says England only.
- Coordinates converted from OSGB36 easting/northing (inverse transverse Mercator + Helmert), accurate to a few metres. No flush bracket numbers in the archive, so none are shown.
- The archive is no longer maintained by OS: a pillar not marked destroyed may still have gone, and many are on private land. The panel says so.
- Visited records key on 'trig:' + station name, so they survive a data refresh.

## Listed castles/abbeys/cathedrals (V1.42, restored duplicates V1.44)
- Source: Historic England NHLE Listed Building points (layer 0), fetched 2026-12-28, OGL v3.0. Name/grade/list entry only, so filtering is by name.
- listed.json: 1,089 entries — 460 castles, 566 abbeys/priories, 63 cathedrals. V1.42 excluded 302 already-scheduled places; V1.44 restored listed entries matching a Scheduled Monument within 300 m with a matching name (362 added back after collapsing near-duplicate listed entries for the same place, highest grade kept), so each layer is complete on its own and the same place can show twice.

## Attractions (test copy 1.99.14)
- Source: OpenStreetMap only, England extract dated 2026-12-13 (download.openstreetmap.fr), no other data mixed in. Kept in its own file.
- Licence: Open Database License (ODbL) 1.0, https://opendatacommons.org/licenses/odbl/1-0/. Attribution: © OpenStreetMap contributors. attractions.json is an adapted extract and is offered under the same licence.
- attractions.json: 8450 entries [OSM id, name, lat, lng, kind letter, nearest town, website]. Chosen by tags (tourism, leisure, historic, preserved railways; from 1 Jan 2027 also nature reserves, country parks, follies, towers and beaches; a beach with no name is given the name of its cove or "Beach at" the nearest place) and names; rides, shops, private gardens and near-duplicates removed, and a few places known to have closed.
- V2.3 (1 Jan 2027): 638 landmarks added at the end of the file, from the extract dated 2027-01-01: k notable rocks (those with a Wikipedia/Wikidata link or tagged as an attraction), v tors, w named waterfalls, and s/d/e stone circles, standing stones and other old stones not on the Scheduled Monuments list, chosen by hand. Left out: caves and potholes, hills, crags, sea rocks, climbers' boulders, weirs. File now 9088 entries.
- V2.3.1: 23 hill figures (x). Four of them (Cerne Abbas, Uffington, Wilmington, Osmington) are also Scheduled Monuments under official names; they carry the scheduled entry's position so the app merges the two. File now 9111 entries.
- Visited records key on 'att:' + OSM id. On a refresh, keep the ids of places already listed where OSM has given them a new one.

## Towns (test copy 1.99.15)
- Source: OpenStreetMap, the same England extract (2026-12-13), ODbL 1.0, © OpenStreetMap contributors; offered under the same licence.
- towns.json: 17,383 entries [name, lat, lng, rank (0 city, 1 town, 2 village, 3 suburb), nearest other town when the name is not unique]. Used by the Places search, so place names work with no signal.
