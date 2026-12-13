# One Piece: World of Horizons — Chronicle & Character Compendium

Interactive public encyclopedia, character dossier archive, relationship web, faction roster, and story chronicle for the Gaia Online roleplay **One Piece: World of Horizons**.

- **Live Site:** `https://fumbit.github.io/world-of-horizons/`
- **Main RP Thread:** [One Piece: World of Horizons (O/A)](https://www.gaiaonline.com/forum/series-related-miscellaneous-role-play/one-piece-world-of-horizons-o-a/t.110383242/)
- **Profiles Thread:** [One Piece: World of Horizons Profiles](https://www.gaiaonline.com/forum/barton-ooc/one-piece-world-of-horizons-profiles/t.110382867/)

## What Is Included Right Now
- **64 Complete Character Dossiers** (extracted untruncated from Profiles Pages 1–6, Posts #1–#89) with full biographies, personalities, combat abilities, Devil Fruits, Haki, weaknesses, trivia, and portraits.
- **12 Pre-Indexed Roster Entries** (ready to hydrate from Profiles Page 7 / Post #90).
- **Interactive Before/After Progression Viewer** (e.g., **Briska Nuri's** transformation from Padlock Pirates Sniper in Post #33 to Mireille's Sea Salt Bio-Armor Marine Weapon in Post #81).
- **Interactive Relationship & Interaction Web** mapping the Nuri Sisters tragedy, the Shepard bloodline schism, the Rush Town opening convergence, the 801st "Rat-Catchers" brotherhood, the Sinus siblings of Thriller Bark, and the Mednis secret.
- **Story Chronicle & Sync Roadmap** covering the Foosha Village Prologue, Arc 01 Opening (Nat Island — Rush Town), confirmed character status shifts, and modular slots for Story Pages 2–223.
- **Crew, Warlord & Marine Unit Rosters** + **Devil Fruit Encyclopedia** with clickable character links.

## Modular Data Architecture (Ready for Desktop Full-Story Sync)
All lore is cleanly separated into plain JavaScript data files under `data/`:

- `data/story.js` — Prologue, Arc breakdowns, Confirmed Character Shifts, and Sync Roadmap.
- `data/characters.js` — All character dossiers, bounties, story status progression, and evolution histories.
- `data/relationships.js` — Narrative relationship threads and interactive graph edges.
- `data/factions.js` — Pirate crews, ships, Warlords, Wanted Dead captains, Marine units, and World Government divisions.
- `data/devilFruits.js` — Paramecia, Zoan, and Logia registry linked to character IDs.

See [`UPDATE_GUIDE.md`](UPDATE_GUIDE.md) for instructions on syncing Story Pages 2–223 and Profiles Page 7 from a signed-in Desktop session.
