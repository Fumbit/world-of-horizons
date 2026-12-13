# Desktop Full-Story Sync & Update Guide

Because Gaia Online places guest browsing behind a CAPTCHA gate (`/guestauth`) after several pages, the initial build includes:
- **Profiles Thread Pages 1–6 (Posts #1–#89):** 64 complete character dossiers + 12 pre-indexed Page 7 roster stubs.
- **Story Thread Page 1:** Prologue, rules, crew/Marine rosters, Devil Fruit index, and the Rush Town opening scene.

When you switch to **Antigravity Desktop** and sign into Gaia Online in your browser, updating the site with the remaining **Profiles Page 7 (Post #90 + Page 7)** and **Story Pages 2–223** is straightforward—no layout or UI code needs to be rewritten.

## 1. Adding Story Arcs (Pages 2–223) → `data/story.js`
Append new arc objects to `window.WOH_STORY.arcs`:
```js
{
  id: "arc-2-example",
  number: "Arc 02",
  title: "Arc Title",
  pagesCovered: "Story Pages 2–18",
  status: "Synced",
  location: "Island Name (Sea)",
  heroImage: "assets/sea_chart_banner.jpg",
  overview: "High-level summary of the arc and stakes.",
  featuredCharacters: ["captain-flek", "kaoru-yamamoto"],
  scenes: [
    {
      postRef: "Pages 2–5",
      headline: "Scene Headline",
      summary: "Detailed breakdown of events and character interactions."
    }
  ]
}
```
Update `window.WOH_STORY.meta.syncedStoryPages` and `window.WOH_STORY.syncRoadmap` as pages are imported.

## 2. Updating Character Status & Progression → `data/characters.js`
For every character whose story progresses across Pages 2–223:
- Update `statusTag` (e.g., `"Active — Entered Grand Line"`, `"Captured"`, `"Bounty Raised"`)
- Update `statusNote` with a detailed summary of how they changed and progressed across the story so far
- Update `bountyNum` / `bountyDisplay` if their bounty increased
- Optionally add an `evolution` object (following `briska-nuri`'s schema) to enable the interactive **Before / After** toggle inside their dossier!

## 3. Completing Page 7 Profiles → `data/characters.js`
Replace the 12 entries marked `"profileStatus": "pending_desktop_sync"` with their full profile text from Post #90 and Page 7 (`t.110382867_91/`), changing `profileStatus` to `"complete"`.

## 4. Expanding the Interaction Web → `data/relationships.js`
Append newly discovered alliances, battles, romances, betrayals, and rivalries to:
- `window.WOH_RELATIONSHIPS.edges` (automatically populates both the SVG Relationship Web and each character's Dossier!)
- `window.WOH_RELATIONSHIPS.threads` (adds editorial deep-dive cards).
