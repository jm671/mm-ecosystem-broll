# MM Ecosystem B-roll (Monday Media, Dec 2026)

Vox-style collage B-roll built with the kit copied from `Monday-Media/vox-style-broll` (that repo stays untouched).
Owner and sign-off: JM (Video Production Lead). Look, rules and commands are the same as the kit's; read its CLAUDE.md.

## Two productions live here

**1. JM "More Leads" (ecosystem) video**, scenes S01-S06 (`src/Scene1-6.tsx`, comps `S01-VideoAdLeads` ... `S06-CustomApp`).
Script line per scene: S01 "A great video ad... heavy lifting itself"; S02 "If the ad's reaching the wrong people... goes nowhere";
S03 Paul line; S04 Nathan line; S05 Steve line; S06 "We can build you an app for that as well".
Placed in Resolve timeline `20261218_JM_More Leads_Claude v1`.

**2. Nathan's Wix videos**: HL01-HL03 (`src/HL1-3.tsx`, Wix Headless) and W01-W03 (`src/W1-3.tsx`, Wix Studio 2).

## Per-scene lens and texture (JM asked for variety)
`SceneShell` now takes `lensSplit` and `lensSoft` (defaults 9 / 3.2 = the approved kit). Each scene sets its own, and picks its own
background set and parallax spread (telephoto-flat in S03, wide and deep in S04 and HL01, slow lateral move in S05).

## Real people
Paul, Nathan and Steve are JM's photos (`assets/magnific/paul|nathan|steve.png`, background removed in Magnific, stray specks cleaned).

## Made-up details on screen (flag to JM)
Greenline Landscapes (the landscaper), enquiry names and suburbs (Sarah M. Joondalup, Mike T. Currambine, Priya K. Ocean Reef,
Dan W. Mullaloo, Leanne R. Kinross, Tom B. Iluka, Hannah P. Woodvale, Josh L. Edgewater), LEADS counter 12, ENQUIRIES 37,
the flyer offers and prices, visitor counter 000417, "Free backyard design quote", job board statuses; Nathan scenes: the client wish list
(member portal, bookings, store, quote tool), "Add bookings to the app", chat lines in W01/W02.

## Network
This cloud machine can't reach Magnific's upload or CDN hosts. Uploads and downloads run on JM's Mac through Resolve's
`run_script_unsafe`, files land in `Chico 4T Drive/MM_Social Nathan/02_Raw Footage/20261218/B Roll/_claude_vox/` and are staged across.

## Render
`scripts/render_eco.sh` (JM scenes) and `scripts/render_nath.sh` (Nathan scenes); overlay tracks: `scripts/make_tracks.py` per scene tag.

## Round 2 (JM's notes, 18 Dec 2026)
- All type must sit inside JM's text-safe guides (x 170-910, y 220-1700 on 1080x1920). `CONTENT_SCALE` in `src/kit.tsx` is now 0.64 (was 0.9). Every scene re-rendered as `_v2` (`scripts/render_v2.sh`).
- Scenes must end exactly on an A-roll cut in the edit. In Resolve each scene is placed so both ends land on cuts, retimed with clip speed (about 92-108%) where needed.
- Resolve: `_Claude v2` timelines (and `_Claude Titles v2`); v1 untouched.
