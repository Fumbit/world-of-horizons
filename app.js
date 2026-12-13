/* ==========================================================================
   One Piece: World of Horizons — Interactive Chronicle & Compendium Engine
   ========================================================================== */

(function () {
  "use strict";

  const CHARACTERS = window.WOH_CHARACTERS || [];
  const FACTIONS = window.WOH_FACTIONS || [];
  const RELATIONSHIPS = window.WOH_RELATIONSHIPS || { threads: [], edges: [] };
  const STORY = window.WOH_STORY || {};
  const DEVIL_FRUITS = window.WOH_DEVIL_FRUITS || [];

  const CHAR_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

  // State
  const state = {
    view: "story",
    search: "",
    side: "all",
    faction: "all",
    player: "all",
    sort: "story-first",
    dfSearch: "",
    dfType: "all",
    dfStatus: "all",
    graphCluster: "core-drama",
    selectedNodeId: null,
    activeDossierId: null,
    dossierEvoMode: "after"
  };

  const EDGE_COLORS = {
    rivalry: "#9a2828",
    family: "#b07c27",
    marine_unit: "#1b4973",
    crew: "#1d5b5b",
    mentor: "#6f3c80",
    trauma: "#c4511c",
    secret: "#c4511c",
    alliance: "#c4511c"
  };

  const GRAPH_CLUSTERS = [
    {
      id: "core-drama",
      label: "Core World Drama",
      nodes: [
        "briska-nuri", "mireille-nuri", "kaida-nuri", "ishizu-barak", "lilith-salisbury",
        "archive-shepard", "v-shepard", "hakari-shepard", "kaoru-yamamoto", "captain-flek",
        "freya-wright", "alison-wilson", "basil-mednis", "maddie-mednis"
      ]
    },
    {
      id: "nuri-tragedy",
      label: "Nuri Sisters & Padlocks",
      nodes: [
        "briska-nuri", "mireille-nuri", "kaida-nuri", "ishizu-barak", "lilith-salisbury",
        "hildurgard", "mana-wang", "iron-fang-requin", "chef-lamb-biscuit"
      ]
    },
    {
      id: "shepard-dynasty",
      label: "Shepard Bloodline",
      nodes: [
        "archive-shepard", "v-shepard", "hakari-shepard", "isabelle-shepard",
        "rosie-shepard", "alphonse-shepard", "lilith-salisbury", "kaoru-yamamoto",
        "freya-wright", "alison-wilson", "elizabeth-cromwell"
      ]
    },
    {
      id: "rush-sea-devils",
      label: "Rush Town & Sea Devils",
      nodes: [
        "captain-flek", "kaoru-yamamoto", "archive-shepard", "astraea-kingston",
        "ashe-vigil", "alphonse-shepard", "joke-frozno", "applear-reef", "stripes"
      ]
    },
    {
      id: "marine-units",
      label: "Marines & 801st Rat-Catchers",
      nodes: [
        "ashura-tatsuya", "tatsubo-tomoyuki", "sione-fatu", "sakuya-kimawashi",
        "reginald-jones", "prince-timaeus", "freya-wright", "aoiaka-hanamaru",
        "lunaria-langston", "alexandra-ladair", "kurai-yoake", "terry-brine",
        "v-shepard", "alison-wilson"
      ]
    },
    {
      id: "blue-cherry",
      label: "Blue Flame & CherryBite",
      nodes: [
        "takeshi", "pyraxia-sinus", "sashigo-sinus", "reijitokage", "rosie-shepard",
        "charlotte-mousse", "maddie-mednis", "basil-mednis", "isabelle-shepard",
        "rivi-sniper", "rodrigo-stahl", "parsnip"
      ]
    },
    {
      id: "wg-gravewalkers",
      label: "CP8, Polar Stars & Gravewalkers",
      nodes: [
        "helmen-darrow", "musha", "marcus-kosminski", "alioth", "alkaid",
        "anton-volk", "zarya-pleradine", "enki-ironsong", "alejandro-guadalope"
      ]
    }
  ];

  // Helpers
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initials(name) {
    const cleaned = String(name || "?").replace(/['"()]/g, "").trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function sideBadgeClass(side) {
    switch (side) {
      case "Marines": return "badge-marine";
      case "Warlords": return "badge-warlord";
      case "World Government": return "badge-wg";
      case "Revolutionaries": return "badge-rev";
      case "Wanted: Dead Pirates": return "badge-pirate";
      case "Independent / Veteran Pirates": return "badge-teal";
      default: return "badge-pirate";
    }
  }

  function bannerClass(side) {
    switch (side) {
      case "Marines": return "banner-marine";
      case "Warlords": return "banner-warlord";
      case "World Government": return "banner-wg";
      case "Revolutionaries": return "banner-rev";
      default: return "banner-pirate";
    }
  }

  function bannerStampText(c) {
    if (c.side === "Marines") return "ATTENTION · MARINE";
    if (c.side === "World Government") return "CLASSIFIED · WG";
    if (c.side === "Revolutionaries") return "WARNING · DO NOT ENGAGE";
    if (c.side === "Warlords") return "SHICHIBUKAI · WARLORD";
    if (c.side === "Wanted: Dead Pirates") return "WANTED · ONLY DEAD";
    return "WANTED · PIRATE";
  }

  function nodeFillColor(side) {
    switch (side) {
      case "Marines": return "#1b4973";
      case "Warlords": return "#8d6220";
      case "World Government": return "#2f3b4a";
      case "Revolutionaries": return "#7b391b";
      case "Wanted: Dead Pirates": return "#7d1c1c";
      case "Independent / Veteran Pirates": return "#1d5b5b";
      default: return "#9a2828";
    }
  }

  function renderPortraitMarkup(c, imageOverride) {
    const src = imageOverride !== undefined ? imageOverride : c.imageUrl;
    const init = esc(initials(c.name));
    const sub = esc(c.side === "Marines" ? "Marine" : c.side === "Warlords" ? "Warlord" : "Bounty");
    const fallback = `<div class="portrait-fallback">${init}<span>${sub}</span></div>`;
    if (!src) return fallback;
    return `<img src="${esc(src)}" alt="${esc(c.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=&quot;portrait-fallback&quot;>${init}<span>${sub}</span></div>'" />`;
  }

  function shortLabel(name) {
    const s = String(name || "").split("(")[0].replace(/'[^']*'/g, "").replace(/"[^"]*"/g, "").trim();
    const parts = s.split(/\s+/).filter(Boolean);
    if (parts.length <= 2) return s.slice(0, 18);
    return (parts[0] + " " + parts[parts.length - 1]).slice(0, 18);
  }

  function getConnectedEdges(charId) {
    return (RELATIONSHIPS.edges || []).filter((e) => e.from === charId || e.to === charId);
  }

  // =========================================================================
  // Hero Stats
  // =========================================================================
  function renderHeroStats() {
    const completeCount = CHARACTERS.filter((c) => c.profileStatus === "complete").length;
    const pendingCount = CHARACTERS.length - completeCount;
    const eatenDf = DEVIL_FRUITS.filter((d) => d.status === "Eaten").length;
    const stats = [
      { num: `${completeCount} / ${CHARACTERS.length}`, label: `Complete Dossiers (All 7 Profile Pages Synced!)` },
      { num: `${FACTIONS.length}`, label: "Pirate Crews, Warlords & Marine Units" },
      { num: `${RELATIONSHIPS.edges.length}+`, label: "Mapped Character Interactions & Ties" },
      { num: `${eatenDf} / ${DEVIL_FRUITS.length}`, label: "Active & Indexed Devil Fruits" },
      { num: `Pg 1 / ${STORY.meta.totalStoryPages}`, label: "Story Synced (Pages 2–223 Ready)" }
    ];
    const el = document.getElementById("hero-stats");
    el.innerHTML = stats
      .map((s) => `<div class="stat-item"><span class="stat-num">${esc(s.num)}</span><span class="stat-label">${esc(s.label)}</span></div>`)
      .join("");
  }

  // =========================================================================
  // 1. Story Chronicle View
  // =========================================================================
  function renderStoryView() {
    const p = STORY.prologue;
    document.getElementById("story-prologue-slot").innerHTML = `
      <article class="prologue-card">
        <div class="prologue-banner">
          <img src="assets/sea_chart_banner.jpg" alt="Vintage Grand Line nautical chart" />
          <div class="prologue-banner-overlay">
            <span class="loc">${esc(p.location)}</span>
            <h3>${esc(p.title)}</h3>
            <span style="font-size:0.9rem; opacity:0.88;">${esc(p.subtitle)}</span>
          </div>
        </div>
        <div class="prologue-body">
          <div class="prologue-prose">
            ${p.paragraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
          </div>
          <div class="quote-box">
            <blockquote>${esc(p.quote)}</blockquote>
            <cite>${esc(p.quoteAttribution)}</cite>
          </div>
        </div>
      </article>
    `;

    document.getElementById("story-arcs-slot").innerHTML = (STORY.arcs || [])
      .map((arc) => {
        const chips = (arc.featuredCharacters || [])
          .map((id) => CHAR_BY_ID[id])
          .filter(Boolean)
          .map((c) => `<button class="char-chip" data-open-char="${esc(c.id)}">${esc(c.name)}</button>`)
          .join("");
        const scenes = (arc.scenes || [])
          .map((sc) => `
            <div class="scene-item">
              <div class="scene-ref">${esc(sc.postRef)}</div>
              <div class="scene-body">
                <h4>${esc(sc.headline)}</h4>
                <p>${esc(sc.summary)}</p>
              </div>
            </div>
          `)
          .join("");
        return `
          <article class="arc-card">
            <div class="arc-media-grid">
              <div class="arc-illustration">
                <img src="${esc(arc.heroImage)}" alt="${esc(arc.title)}" />
              </div>
              <div class="arc-summary-pane">
                <div class="arc-meta-row">
                  <span class="badge badge-brass">${esc(arc.number)}</span>
                  <span class="badge badge-teal">${esc(arc.pagesCovered)}</span>
                  <span class="badge badge-muted">${esc(arc.location)}</span>
                </div>
                <h3>${esc(arc.title)}</h3>
                <p>${esc(arc.overview)}</p>
                <div style="font-size:0.74rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-muted); margin-bottom:0.4rem;">Key Characters in Scene</div>
                <div class="chip-row">${chips}</div>
              </div>
            </div>
            <div class="scene-timeline">${scenes}</div>
          </article>
        `;
      })
      .join("");

    document.getElementById("story-shifts-slot").innerHTML = (STORY.confirmedShifts || [])
      .map((sh) => {
        const chips = (sh.characters || [])
          .map((id) => CHAR_BY_ID[id])
          .filter(Boolean)
          .map((c) => `<button class="char-chip" data-open-char="${esc(c.id)}">${esc(shortLabel(c.name))}</button>`)
          .join("");
        const impactCls = sh.impact === "Critical" ? "badge-pirate" : sh.impact === "High" ? "badge-brass" : "badge-marine";
        return `
          <article class="shift-card">
            <div class="shift-top">
              <span class="badge ${impactCls}">${esc(sh.category)}</span>
              <span class="shift-source">${esc(sh.source)}</span>
            </div>
            <h4>${esc(sh.title)}</h4>
            <p>${esc(sh.summary)}</p>
            ${sh.details ? `<p style="font-size:0.89rem; color:var(--ink-muted);">${esc(sh.details)}</p>` : ""}
            <div class="chip-row" style="margin-top:auto; padding-top:0.5rem;">${chips}</div>
          </article>
        `;
      })
      .join("");

    document.getElementById("story-roadmap-slot").innerHTML = `
      <div class="section-kicker">Archive Synchronization Status</div>
      <h3 style="font-family:var(--font-display); margin:0 0 0.35rem;">Desktop Full-Story Sync Roadmap</h3>
      <p style="font-family:var(--font-serif); color:var(--ink-secondary); margin:0;">
        Gaia Online enforces a guest CAPTCHA after several pages. Everything below marked <strong>Synced</strong> is live today; once signed in on Desktop, Pages 2–223 and Page 7 drop cleanly into <code>data/story.js</code> and <code>data/characters.js</code>.
      </p>
      <div class="roadmap-list">
        ${(STORY.syncRoadmap || []).map((r) => `
          <div class="roadmap-row">
            <div class="roadmap-row-head">
              <span class="roadmap-title">${esc(r.segment)}</span>
              <span class="badge ${r.progress > 0 ? "badge-teal" : "badge-muted"}">${esc(r.status)} (${r.progress}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${r.progress}%"></div></div>
            <p class="roadmap-notes">${esc(r.notes)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  // =========================================================================
  // 2. Character Compendium View
  // =========================================================================
  function initCharacterFilters() {
    const sides = [
      { id: "all", label: "All" },
      { id: "Pirates", label: "Rookie Pirates" },
      { id: "Warlords", label: "Warlords" },
      { id: "Wanted: Dead Pirates", label: "Wanted: Dead" },
      { id: "Marines", label: "Marines" },
      { id: "World Government", label: "World Gov." },
      { id: "Revolutionaries", label: "Revolutionaries" },
      { id: "Independent / Veteran Pirates", label: "Independent / Vet" }
    ];

    const pillsEl = document.getElementById("side-pills");
    pillsEl.innerHTML = sides
      .map((s) => {
        const count = s.id === "all" ? CHARACTERS.length : CHARACTERS.filter((c) => c.side === s.id).length;
        return `<button class="pill-btn ${state.side === s.id ? "active" : ""}" data-side="${esc(s.id)}">${esc(s.label)} (${count})</button>`;
      })
      .join("");

    // Populate faction dropdown
    const factions = [...new Set(CHARACTERS.map((c) => c.faction))].sort();
    const facSel = document.getElementById("char-faction-filter");
    factions.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f;
      opt.textContent = `${f} (${CHARACTERS.filter((c) => c.faction === f).length})`;
      facSel.appendChild(opt);
    });

    // Populate player dropdown
    const players = [...new Set(CHARACTERS.map((c) => c.player).filter((p) => p && p !== "Pending Page 7 Sync"))].sort((a, b) => a.localeCompare(b));
    const plySel = document.getElementById("char-player-filter");
    players.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = `Player: ${p} (${CHARACTERS.filter((c) => c.player === p).length})`;
      plySel.appendChild(opt);
    });
  }

  function storyPriorityScore(c) {
    if (c.id === "briska-nuri") return 100;
    if (c.id === "lilith-salisbury") return 96;
    if (c.id === "mireille-nuri" || c.id === "kaida-nuri") return 92;
    if (c.id === "captain-flek" || c.id === "kaoru-yamamoto" || c.id === "archive-shepard") return 88;
    if (c.id === "hakari-shepard" || c.id === "v-shepard" || c.id === "ishizu-barak") return 84;
    if (c.profileStatus === "complete") return 40 + (c.bountyNum > 0 ? 10 : 0);
    return 10;
  }

  function renderCharacterGrid() {
    const q = state.search.trim().toLowerCase();
    let list = CHARACTERS.filter((c) => {
      if (state.side !== "all" && c.side !== state.side) return false;
      if (state.faction !== "all" && c.faction !== state.faction) return false;
      if (state.player !== "all" && c.player !== state.player) return false;
      if (q) {
        const hay = [
          c.name, c.fullName, c.faction, c.position, c.devilFruit,
          c.birthplace, c.player, c.statusTag, c.statusNote, c.fightingStyle, c.abilities
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "story-first") {
      list.sort((a, b) => storyPriorityScore(b) - storyPriorityScore(a) || b.bountyNum - a.bountyNum || a.name.localeCompare(b.name));
    } else if (state.sort === "bounty-desc") {
      list.sort((a, b) => b.bountyNum - a.bountyNum || a.name.localeCompare(b.name));
    } else if (state.sort === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === "post-asc") {
      const pnum = (id) => {
        const m = String(id).match(/\d+/);
        return m ? parseInt(m[0], 10) : 9999;
      };
      list.sort((a, b) => pnum(a.postId) - pnum(b.postId));
    }

    document.getElementById("char-count-label").textContent = `Showing ${list.length} of ${CHARACTERS.length} characters`;

    const grid = document.getElementById("char-grid");
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1; padding:2.5rem; text-align:center; background:var(--parchment-surface); border:1px solid var(--hairline-strong); border-radius:var(--radius-md); color:var(--ink-muted);">No characters match those filters. Try clearing your search or resetting filters.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((c) => {
        const hasDf = c.devilFruit && !/^(n\/a|none|pending sync)$/i.test(c.devilFruit.trim());
        const statusCls = /Transformed|Changed/i.test(c.statusTag) ? "badge-pirate" : /Pending/i.test(c.statusTag) ? "badge-muted" : "badge-teal";
        return `
          <article class="char-card" data-open-char="${esc(c.id)}" tabindex="0" role="button" aria-label="Open dossier for ${esc(c.name)}">
            <div class="char-card-banner ${bannerClass(c.side)}">
              <span>${esc(bannerStampText(c))}</span>
              <span>${esc(c.postId === "pending-p7" ? "Page 7" : "#" + c.postId.replace("post-", ""))}</span>
            </div>
            <div class="char-card-top">
              <div class="portrait-box">${renderPortraitMarkup(c)}</div>
              <div class="char-card-identity">
                <h3 class="char-card-name">${esc(c.name)}</h3>
                <div class="char-card-faction">${esc(c.faction)} &middot; ${esc(c.position)}</div>
                <div class="char-card-bounty">${esc(c.bountyDisplay)}</div>
                <span class="badge ${statusCls}">${esc(c.statusTag)}</span>
              </div>
            </div>
            <div class="char-card-body">
              <p class="char-card-status">${esc(c.statusNote)}</p>
              <div class="char-card-meta">
                <span class="char-df-pill" title="${esc(c.devilFruit)}">${hasDf ? "DF: " + esc(c.devilFruit) : "No Devil Fruit"}</span>
                <span>by ${esc(c.player)}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================================
  // 3. Relationships & Interactive SVG Web
  // =========================================================================
  function renderRelationshipClusters() {
    const el = document.getElementById("graph-cluster-pills");
    el.innerHTML = GRAPH_CLUSTERS.map(
      (cl) => `<button class="pill-btn ${state.graphCluster === cl.id ? "active" : ""}" data-cluster="${esc(cl.id)}">${esc(cl.label)}</button>`
    ).join("");
  }

  function renderRelationshipGraph() {
    const cluster = GRAPH_CLUSTERS.find((c) => c.id === state.graphCluster) || GRAPH_CLUSTERS[0];
    const nodeIds = cluster.nodes.filter((id) => CHAR_BY_ID[id]);
    const nodeSet = new Set(nodeIds);
    const edges = (RELATIONSHIPS.edges || []).filter((e) => nodeSet.has(e.from) && nodeSet.has(e.to));

    const W = 760;
    const H = 500;
    const cx = W / 2;
    const cy = H / 2;

    // Degree count to place highest-connectivity hubs slightly closer to center
    const deg = {};
    nodeIds.forEach((id) => (deg[id] = 0));
    edges.forEach((e) => {
      deg[e.from] = (deg[e.from] || 0) + 1;
      deg[e.to] = (deg[e.to] || 0) + 1;
    });

    const sortedByDeg = [...nodeIds].sort((a, b) => deg[b] - deg[a]);
    const innerCount = Math.min(3, Math.floor(nodeIds.length / 4));
    const inner = sortedByDeg.slice(0, innerCount);
    const outer = nodeIds.filter((id) => !inner.includes(id));

    const pos = {};
    inner.forEach((id, i) => {
      const ang = (i / Math.max(1, inner.length)) * Math.PI * 2 - Math.PI / 2;
      const r = inner.length === 1 ? 0 : 90;
      pos[id] = { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r * 0.78 };
    });
    outer.forEach((id, i) => {
      const ang = (i / Math.max(1, outer.length)) * Math.PI * 2 - Math.PI / 2;
      const rx = 285;
      const ry = 190;
      pos[id] = { x: cx + Math.cos(ang) * rx, y: cy + Math.sin(ang) * ry };
    });

    const selected = state.selectedNodeId && nodeSet.has(state.selectedNodeId) ? state.selectedNodeId : null;
    const connectedToSel = new Set();
    if (selected) {
      connectedToSel.add(selected);
      edges.forEach((e) => {
        if (e.from === selected) connectedToSel.add(e.to);
        if (e.to === selected) connectedToSel.add(e.from);
      });
    }

    const svg = document.getElementById("rel-svg");
    const compassBg = `
      <g opacity="0.14" stroke="#7d643c" fill="none">
        <circle cx="${cx}" cy="${cy}" r="190" stroke-dasharray="4 6" />
        <circle cx="${cx}" cy="${cy}" r="92" stroke-dasharray="2 5" />
        <line x1="${cx}" y1="22" x2="${cx}" y2="${H - 22}" />
        <line x1="40" y1="${cy}" x2="${W - 40}" y2="${cy}" />
      </g>
    `;

    const edgeMarkup = edges
      .map((e, idx) => {
        const a = pos[e.from];
        const b = pos[e.to];
        const color = EDGE_COLORS[e.type] || "#7d643c";
        const isHi = selected && (e.from === selected || e.to === selected);
        const isDim = selected && !isHi;
        return `<line class="rel-edge ${isHi ? "highlighted" : ""} ${isDim ? "dimmed" : ""}" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${color}" stroke-width="${isHi ? 3 : 1.9}" data-edge-idx="${idx}"><title>${esc(e.label)}: ${esc(e.note)}</title></line>`;
      })
      .join("");

    const nodeMarkup = nodeIds
      .map((id) => {
        const c = CHAR_BY_ID[id];
        const p = pos[id];
        const isSel = selected === id;
        const isDim = selected && !connectedToSel.has(id);
        const r = isSel ? 18 : 13 + Math.min(4, deg[id]);
        const fill = nodeFillColor(c.side);
        const labelY = p.y > cy ? p.y + r + 14 : p.y - r - 7;
        return `
          <g class="rel-node ${isDim ? "dimmed" : ""}" data-node-id="${esc(id)}">
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${isSel ? "#e6c688" : "#fbf7ef"}" stroke-width="${isSel ? 3.5 : 2}" />
            <text x="${p.x.toFixed(1)}" y="${(p.y + 3.5).toFixed(1)}" text-anchor="middle" style="fill:#fbf7ef; stroke:none; font-size:9px; font-weight:700;">${esc(initials(c.name))}</text>
            <text x="${p.x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle">${esc(shortLabel(c.name))}</text>
          </g>
        `;
      })
      .join("");

    svg.innerHTML = compassBg + edgeMarkup + nodeMarkup;
    renderGraphInspector(selected);
  }

  function renderGraphInspector(nodeId) {
    const el = document.getElementById("graph-inspector");
    if (!nodeId || !CHAR_BY_ID[nodeId]) {
      el.innerHTML = `
        <div class="section-kicker">Connection Inspector</div>
        <h3 style="font-family:var(--font-display); margin:0;">Select a Character Node</h3>
        <p style="font-family:var(--font-serif); color:var(--ink-secondary); margin:0;">
          Click any character in the web to highlight their direct relationships, inspect rivalries and hidden family ties, and open their full Wanted or Marine dossier.
        </p>
        <div style="margin-top:0.5rem;">
          <div style="font-size:0.74rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-muted); margin-bottom:0.45rem;">Quick Spotlight Nodes</div>
          <div class="chip-row">
            <button class="char-chip" data-select-node="briska-nuri">Briska Nuri</button>
            <button class="char-chip" data-select-node="archive-shepard">Archive Shepard</button>
            <button class="char-chip" data-select-node="v-shepard">Admiral V Shepard</button>
            <button class="char-chip" data-select-node="captain-flek">Captain Flek</button>
          </div>
        </div>
      `;
      return;
    }

    const c = CHAR_BY_ID[nodeId];
    const edges = getConnectedEdges(nodeId);
    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
        <div>
          <span class="badge ${sideBadgeClass(c.side)}">${esc(c.faction)}</span>
          <h3 style="font-family:var(--font-display); margin:0.35rem 0 0.15rem; font-size:1.18rem;">${esc(c.name)}</h3>
          <div style="font-size:0.82rem; color:var(--ink-muted);">${esc(c.position)} &middot; ${esc(c.bountyDisplay)}</div>
        </div>
        <button class="btn btn-ink" data-open-char="${esc(c.id)}" style="padding:0.42rem 0.75rem; font-size:0.78rem;">Full Dossier</button>
      </div>
      <p style="font-family:var(--font-serif); font-size:0.9rem; color:var(--ink-secondary); margin:0;">${esc(c.statusNote)}</p>
      <div style="font-size:0.74rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--brass);">Mapped Interactions (${edges.length})</div>
      <div class="edge-detail-list">
        ${edges.map((e) => {
          const otherId = e.from === nodeId ? e.to : e.from;
          const other = CHAR_BY_ID[otherId];
          return `
            <div class="edge-detail-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                <strong>${esc(other ? other.name : otherId)}</strong>
                <button class="seat-link" data-open-char="${esc(otherId)}" style="font-size:0.76rem;">View &rarr;</button>
              </div>
              <div style="font-family:var(--font-mono); font-size:0.7rem; color:${EDGE_COLORS[e.type] || "#8d6220"}; text-transform:uppercase;">${esc(e.label)}</div>
              <p>${esc(e.note)}</p>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderRelationshipThreads() {
    document.getElementById("rel-threads-slot").innerHTML = (RELATIONSHIPS.threads || [])
      .map((th) => {
        const chips = (th.participants || [])
          .map((id) => CHAR_BY_ID[id])
          .filter(Boolean)
          .map((c) => `<button class="char-chip" data-open-char="${esc(c.id)}">${esc(shortLabel(c.name))}</button>`)
          .join("");
        const pairs = (th.breakdown || [])
          .map((b) => `
            <div class="pair-box">
              <div class="pair-title">${esc(b.pair)}</div>
              <div class="pair-dynamic">${esc(b.dynamic)}</div>
              <p>${esc(b.detail)}</p>
            </div>
          `)
          .join("");
        return `
          <article class="thread-card">
            <div class="thread-header">
              <div>
                <span class="badge badge-brass">${esc(th.tag)}</span>
                <h3 style="margin-top:0.4rem;">${esc(th.title)}</h3>
              </div>
            </div>
            <p class="thread-summary">${esc(th.summary)}</p>
            <div class="chip-row">${chips}</div>
            <div class="pair-grid">${pairs}</div>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================================
  // 4. Factions & Crew Rosters View
  // =========================================================================
  function renderFactionsView() {
    document.getElementById("factions-grid").innerHTML = FACTIONS.map((fac) => {
      const filledChars = (fac.seats || []).map((s) => (s.characterId ? CHAR_BY_ID[s.characterId] : null)).filter(Boolean);
      const totalBounty = filledChars.reduce((acc, c) => acc + (c.bountyNum || 0), 0);
      const seatsHtml = (fac.seats || [])
        .map((s) => {
          if (!s.characterId || !CHAR_BY_ID[s.characterId]) {
            return `
              <li class="seat-row">
                <span class="seat-role">${esc(s.role)}</span>
                <span class="seat-open">${s.reserved ? "Reserved" : "Open Seat"}</span>
              </li>
            `;
          }
          const c = CHAR_BY_ID[s.characterId];
          const suffix = c.profileStatus !== "complete" ? " (Pg 7)" : "";
          return `
            <li class="seat-row">
              <span class="seat-role">${esc(s.role)}</span>
              <button class="seat-link" data-open-char="${esc(c.id)}">${esc(c.name)}${suffix}</button>
            </li>
          `;
        })
        .join("");

      return `
        <article class="faction-card">
          <div class="faction-head">
            <div class="faction-head-top">
              <span class="badge ${sideBadgeClass(fac.side)}">${esc(fac.category)}</span>
              ${totalBounty > 0 ? `<span style="font-family:var(--font-mono); font-size:0.76rem; font-weight:700; color:var(--crimson);">${totalBounty.toLocaleString()} Beli</span>` : ""}
            </div>
            <h3>${esc(fac.name)}</h3>
            <div class="faction-ship">Vessel / Base: ${esc(fac.shipName)}</div>
          </div>
          <div class="faction-body">
            <p>${esc(fac.summary)}</p>
            <ul class="seat-list">${seatsHtml}</ul>
          </div>
        </article>
      `;
    }).join("");
  }

  // =========================================================================
  // 5. Devil Fruit Atlas View
  // =========================================================================
  function renderDevilFruitsView() {
    const q = state.dfSearch.trim().toLowerCase();
    const list = DEVIL_FRUITS.filter((d) => {
      if (state.dfType !== "all" && d.type !== state.dfType) return false;
      if (state.dfStatus !== "all" && d.status !== state.dfStatus) return false;
      if (q) {
        const hay = `${d.name} ${d.type} ${d.eaterName} ${d.desc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById("df-count-label").textContent = `Showing ${list.length} of ${DEVIL_FRUITS.length} registered Devil Fruits`;
    document.getElementById("df-grid").innerHTML = list
      .map((d) => {
        const typeCls = d.type === "Logia" ? "badge-pirate" : d.type === "Zoan" ? "badge-brass" : "badge-marine";
        const statusCls = d.status === "Eaten" ? "badge-teal" : d.status === "Reserved" ? "badge-warlord" : "badge-muted";
        const eaterEl = d.characterId && CHAR_BY_ID[d.characterId]
          ? `<button class="seat-link" data-open-char="${esc(d.characterId)}">${esc(d.eaterName)} &rarr;</button>`
          : `<span style="color:var(--ink-muted); font-weight:600;">${esc(d.eaterName)}</span>`;
        return `
          <article class="df-card">
            <div class="df-top">
              <h4>${esc(d.name)}</h4>
              <span class="badge ${typeCls}">${esc(d.type)}</span>
            </div>
            <p>${esc(d.desc)}</p>
            <div class="df-eater">
              <span class="badge ${statusCls}">${esc(d.status)}</span>
              ${eaterEl}
            </div>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================================
  // Character Dossier Modal (with Before/After Evolution Toggle!)
  // =========================================================================
  function openDossier(charId, evoMode) {
    const c = CHAR_BY_ID[charId];
    if (!c) return;
    state.activeDossierId = charId;
    state.dossierEvoMode = evoMode || "after";

    const hasEvo = Boolean(c.evolution);
    const showingBefore = hasEvo && state.dossierEvoMode === "before";

    const displayPosition = showingBefore ? c.evolution.beforePosition : c.position;
    const displayImg = showingBefore ? c.evolution.beforeImageUrl : c.imageUrl;
    const displayPersonality = showingBefore ? c.evolution.beforePersonality : c.personality;
    const displayBio = showingBefore ? c.evolution.beforeBiography : c.biography;
    const displayWeapons = showingBefore ? c.evolution.beforeWeapons : c.weapons;
    const displayAbilities = showingBefore ? c.evolution.beforeAbilities : c.abilities;
    const displayWeaknesses = showingBefore ? c.evolution.beforeWeaknesses : c.weaknesses;

    document.getElementById("dossier-stamp").textContent = `${bannerStampText(c)} · ${c.condition}`;

    const connectedEdges = getConnectedEdges(c.id);
    const connectionsHtml = connectedEdges.length
      ? `
        <div class="dossier-section">
          <h3>Known Interactions &amp; Relationships (${connectedEdges.length})</h3>
          <div class="pair-grid">
            ${connectedEdges.map((e) => {
              const otherId = e.from === c.id ? e.to : e.from;
              const other = CHAR_BY_ID[otherId];
              return `
                <div class="pair-box">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                    <div class="pair-title">${esc(other ? other.name : otherId)}</div>
                    <button class="seat-link" data-open-char="${esc(otherId)}">Inspect &rarr;</button>
                  </div>
                  <div class="pair-dynamic">${esc(e.label)}</div>
                  <p>${esc(e.note)}</p>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `
      : "";

    const evoBannerHtml = hasEvo
      ? `
        <div class="evolution-box">
          <div class="evolution-head">
            <strong>Confirmed Profile Evolution — Compare Original vs. Updated Dossier</strong>
            <div class="evo-toggle-group" role="group" aria-label="Compare character progression">
              <button class="evo-btn ${showingBefore ? "active" : ""}" data-evo="before">${esc(c.evolution.beforeTitle || "Before")}</button>
              <button class="evo-btn ${!showingBefore ? "active" : ""}" data-evo="after">${esc(c.evolution.afterTitle || "After")}</button>
            </div>
          </div>
          <p style="font-family:var(--font-serif); font-size:0.9rem; color:var(--ink-secondary); margin:0;">
            ${showingBefore
              ? `Viewing ${esc(c.name)}'s earlier profile (${esc(c.evolution.beforePostId)}) before their story/profile evolution.`
              : `Viewing ${esc(c.name)}'s current updated profile (${esc(c.evolution.afterPostId)}).`}
          </p>
        </div>
      `
      : "";

    const bodyEl = document.getElementById("dossier-body");
    bodyEl.innerHTML = `
      <div class="dossier-hero">
        <div class="dossier-portrait">${renderPortraitMarkup(c, displayImg)}</div>
        <div class="dossier-identity">
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge ${sideBadgeClass(c.side)}">${esc(c.faction)}</span>
            <span class="badge ${/Transformed|Changed/i.test(c.statusTag) ? "badge-pirate" : "badge-teal"}">${esc(c.statusTag)}</span>
          </div>
          <h2 id="dossier-title">${esc(c.name)}</h2>
          <div class="dossier-bounty-line ${c.side === "Marines" || c.side === "World Government" ? "marine-tone" : ""}">
            ${esc(c.bountyDisplay)} &middot; <span style="font-size:0.82rem; font-weight:600; color:var(--ink-muted);">${esc(c.condition)}</span>
          </div>
          <div class="status-callout">
            <div class="status-callout-label">Story Status &amp; Progression So Far</div>
            <p>${esc(c.statusNote)}</p>
          </div>
          <div class="quick-facts">
            <div class="fact-cell"><label>Role / Rank</label><span>${esc(displayPosition)}</span></div>
            <div class="fact-cell"><label>Age / Gender</label><span>${esc(c.age)} &middot; ${esc(c.gender)}</span></div>
            <div class="fact-cell"><label>Birthplace</label><span>${esc(c.birthplace)}</span></div>
            <div class="fact-cell"><label>Devil Fruit</label><span>${esc(c.devilFruit || "N/A")}</span></div>
            <div class="fact-cell"><label>Player</label><span>${esc(c.player)}</span></div>
            <div class="fact-cell"><label>Source Post</label><span>${esc(c.postId)}</span></div>
          </div>
        </div>
      </div>

      ${evoBannerHtml}

      ${displayPersonality ? `
        <div class="dossier-section">
          <h3>Personality &amp; Demeanor</h3>
          <div class="dossier-prose">${esc(displayPersonality)}</div>
        </div>
      ` : ""}

      ${displayBio ? `
        <div class="dossier-section">
          <h3>Biography &amp; History</h3>
          <div class="dossier-prose">${esc(displayBio)}</div>
        </div>
      ` : ""}

      ${c.crimes ? `
        <div class="dossier-section">
          <h3>Recorded Crimes</h3>
          <div class="dossier-prose">${esc(c.crimes)}</div>
        </div>
      ` : ""}

      <div class="dossier-section">
        <h3>Combat Profile, Devil Fruit &amp; Haki</h3>
        <div class="combat-grid">
          <div class="combat-box"><h4>Fighting Style</h4><p>${esc(c.fightingStyle || "N/A")}</p></div>
          <div class="combat-box"><h4>Weapons &amp; Gear</h4><p>${esc(displayWeapons || "N/A")}</p></div>
          <div class="combat-box"><h4>Devil Fruit</h4><p>${esc(c.devilFruit || "N/A")}</p></div>
          <div class="combat-box"><h4>Haki</h4><p>${esc(c.haki || "N/A")}</p></div>
          <div class="combat-box" style="grid-column: 1 / -1;"><h4>Abilities &amp; Techniques</h4><p>${esc(displayAbilities || "N/A")}</p></div>
          <div class="combat-box" style="grid-column: 1 / -1;"><h4>Weaknesses &amp; Counters</h4><p>${esc(displayWeaknesses || "N/A")}</p></div>
        </div>
      </div>

      ${connectionsHtml}

      <div class="dossier-section">
        <h3>Miscellaneous &amp; Field Trivia</h3>
        <div class="combat-grid">
          ${c.otherSkills ? `<div class="combat-box"><h4>Other Skills</h4><p>${esc(c.otherSkills)}</p></div>` : ""}
          ${c.uniqueLaugh ? `<div class="combat-box"><h4>Unique Laugh</h4><p>${esc(c.uniqueLaugh)}</p></div>` : ""}
          ${c.favFood ? `<div class="combat-box"><h4>Favorite Food</h4><p>${esc(c.favFood)}</p></div>` : ""}
          ${c.leastFavFood ? `<div class="combat-box"><h4>Least Favorite Food</h4><p>${esc(c.leastFavFood)}</p></div>` : ""}
          ${c.trivia ? `<div class="combat-box" style="grid-column: 1 / -1;"><h4>Trivia</h4><p>${esc(c.trivia)}</p></div>` : ""}
          ${c.uselessFact ? `<div class="combat-box" style="grid-column: 1 / -1;"><h4>A Truly Useless Fact</h4><p>${esc(c.uselessFact)}</p></div>` : ""}
        </div>
      </div>
    `;

    const backdrop = document.getElementById("dossier-backdrop");
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    bodyEl.scrollTop = 0;

    if (window.location.hash !== `#character/${charId}`) {
      history.replaceState(null, "", `#character/${charId}`);
    }
  }

  function closeDossier() {
    document.getElementById("dossier-backdrop").classList.remove("open");
    document.body.style.overflow = "";
    state.activeDossierId = null;
    if (window.location.hash.startsWith("#character/")) {
      history.replaceState(null, "", `#${state.view}`);
    }
  }

  // =========================================================================
  // View Navigation & Routing
  // =========================================================================
  function switchView(viewName, updateHash) {
    const valid = ["story", "characters", "relationships", "factions", "devil-fruits"];
    if (!valid.includes(viewName)) viewName = "story";
    state.view = viewName;

    document.querySelectorAll(".view-panel").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "relationships") {
      renderRelationshipGraph();
    }

    if (updateHash !== false) {
      history.replaceState(null, "", `#${viewName}`);
    }
  }

  function handleHashRoute() {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("character/")) {
      const cid = hash.slice("character/".length);
      if (CHAR_BY_ID[cid]) {
        switchView("characters", false);
        openDossier(cid);
        return;
      }
    }
    if (["story", "characters", "relationships", "factions", "devil-fruits"].includes(hash)) {
      switchView(hash, false);
    }
  }

  // =========================================================================
  // Event Binding
  // =========================================================================
  function bindEvents() {
    // Nav tabs
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.dataset.view);
        document.querySelector(".main-wrap").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.getElementById("brand-home").addEventListener("click", (e) => {
      e.preventDefault();
      switchView("story");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Hero CTAs
    document.getElementById("cta-browse-characters").addEventListener("click", () => {
      switchView("characters");
      document.querySelector(".main-wrap").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("cta-view-relationships").addEventListener("click", () => {
      switchView("relationships");
      document.querySelector(".main-wrap").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("cta-read-story").addEventListener("click", () => {
      switchView("story");
      document.querySelector(".main-wrap").scrollIntoView({ behavior: "smooth" });
    });

    // Character filters
    document.getElementById("char-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCharacterGrid();
    });
    document.getElementById("char-faction-filter").addEventListener("change", (e) => {
      state.faction = e.target.value;
      renderCharacterGrid();
    });
    document.getElementById("char-player-filter").addEventListener("change", (e) => {
      state.player = e.target.value;
      renderCharacterGrid();
    });
    document.getElementById("char-sort").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCharacterGrid();
    });
    document.getElementById("side-pills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-side]");
      if (!btn) return;
      state.side = btn.dataset.side;
      document.querySelectorAll("#side-pills .pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderCharacterGrid();
    });
    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.search = "";
      state.side = "all";
      state.faction = "all";
      state.player = "all";
      state.sort = "story-first";
      document.getElementById("char-search").value = "";
      document.getElementById("char-faction-filter").value = "all";
      document.getElementById("char-player-filter").value = "all";
      document.getElementById("char-sort").value = "story-first";
      document.querySelectorAll("#side-pills .pill-btn").forEach((b) => b.classList.toggle("active", b.dataset.side === "all"));
      renderCharacterGrid();
    });

    // Devil Fruit filters
    document.getElementById("df-search").addEventListener("input", (e) => {
      state.dfSearch = e.target.value;
      renderDevilFruitsView();
    });
    document.getElementById("df-type-filter").addEventListener("change", (e) => {
      state.dfType = e.target.value;
      renderDevilFruitsView();
    });
    document.getElementById("df-status-filter").addEventListener("change", (e) => {
      state.dfStatus = e.target.value;
      renderDevilFruitsView();
    });

    // Graph cluster switcher & node clicks
    document.getElementById("graph-cluster-pills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cluster]");
      if (!btn) return;
      state.graphCluster = btn.dataset.cluster;
      state.selectedNodeId = null;
      renderRelationshipClusters();
      renderRelationshipGraph();
    });

    document.getElementById("rel-svg").addEventListener("click", (e) => {
      const node = e.target.closest("[data-node-id]");
      if (node) {
        const nid = node.getAttribute("data-node-id");
        state.selectedNodeId = state.selectedNodeId === nid ? null : nid;
        renderRelationshipGraph();
      }
    });

    // Global delegated clicks (open character dossiers, select graph nodes, evo toggles)
    document.addEventListener("click", (e) => {
      const evoBtn = e.target.closest("[data-evo]");
      if (evoBtn && state.activeDossierId) {
        openDossier(state.activeDossierId, evoBtn.dataset.evo);
        return;
      }

      const selNode = e.target.closest("[data-select-node]");
      if (selNode) {
        state.selectedNodeId = selNode.dataset.selectNode;
        renderRelationshipGraph();
        return;
      }

      const openEl = e.target.closest("[data-open-char]");
      if (openEl) {
        openDossier(openEl.dataset.openChar);
      }
    });

    // Keyboard accessibility for character cards & modal Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeDossierId) {
        closeDossier();
      }
      if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.hasAttribute("data-open-char")) {
        e.preventDefault();
        openDossier(document.activeElement.getAttribute("data-open-char"));
      }
    });

    document.getElementById("dossier-close").addEventListener("click", closeDossier);
    document.getElementById("dossier-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "dossier-backdrop") closeDossier();
    });

    window.addEventListener("hashchange", handleHashRoute);
  }

  // Boot
  function init() {
    renderHeroStats();
    renderStoryView();
    initCharacterFilters();
    renderCharacterGrid();
    renderRelationshipClusters();
    renderRelationshipGraph();
    renderRelationshipThreads();
    renderFactionsView();
    renderDevilFruitsView();
    bindEvents();
    handleHashRoute();
  }

  init();
})();
