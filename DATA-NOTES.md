# Data notes

## Stones (live in V0.1)
- Source: Historic England, National Heritage List for England, ArcGIS FeatureServer layer 6 "Scheduled Monuments".
- monuments.json: 20,007 entries [listEntry, name, lat, lng], centroid per monument, fetched 2026-12-27.
- Licence: Open Government Licence v3.0. Attribution: © Historic England; contains Ordnance Survey data © Crown copyright and database right.
- Red-area boundaries fetched live in z13 squares from the same service, as in Detekta.
- England only. Scotland (Historic Environment Scotland) and Wales (Cadw) are separate lists, not yet included.
- Refresh: re-run the fetch and replace monuments.json; visited records key on list entry number, so they survive a refresh.

## Trigs (NOT offered to users yet)
The engine has a trigs mode (words, triangle markers, no red areas) but it is not shown in the app. Before switching it on, prove:
1. Source: a complete list of trig pillars (name, grid reference / lat-lng, height, condition) — candidates include Ordnance Survey data and community lists; verify which is authoritative and current.
2. Licence: written terms allowing bundling the list in a published app, with attribution wording.
3. Completeness: count against the known total (about 6,500 pillars in Britain), check destroyed/missing pillars are marked, and spot-check Cornish pillars against the ground truth Laurence knows.
4. Coverage: England, Scotland and Wales; decide whether Ireland is in or out and say so plainly.
Do not invent trig data. No trigs.json exists yet.
