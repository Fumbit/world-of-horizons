// Factions, Pirate Crews, Marine Commands & World Powers of One Piece: World of Horizons
window.WOH_FACTIONS = [
  {
    id: "sea-devils",
    name: "Sea Devils",
    category: "Rookie Pirate Crew",
    side: "Pirates",
    shipName: "Demon Sea-Dogs",
    captainId: "captain-flek",
    summary: "A volatile rookie crew ignited by Captain 'One Eye' Flek's ambition and obsession with the late Pirate King Monkey D. Luffy. Their story opens in Rush Town on Nat Island in the West Blue, where Flek signals a town raid and collides with winged navigator Kaoru Yamamoto.",
    seats: [
      { role: "Captain", characterId: "captain-flek" },
      { role: "Archeologist", characterId: "ashe-vigil" },
      { role: "Navigator", characterId: "kaoru-yamamoto" },
      { role: "Doctor", characterId: "astraea-kingston" },
      { role: "Shipwright", characterId: "applear-reef" },
      { role: "Musician", characterId: "joke-frozno" },
      { role: "Sniper", characterId: null, open: true },
      { role: "Swordsman", characterId: "alphonse-shepard" },
      { role: "Helmsman", characterId: null, open: true },
      { role: "Chef", characterId: "stripes" }
    ]
  },
  {
    id: "padlock-pirates",
    name: "Padlock Pirates",
    category: "Rookie Pirate Crew",
    side: "Pirates",
    shipName: "The Drunken Siren",
    captainId: "lilith-salisbury",
    summary: "Led by Lilith Salisbury 'The Rubber Fist' (cousin to Warlord Archive Shepard). The crew has suffered one of the story's deepest confirmed tragedies: losing their prosthetics-engineer sniper Briska Nuri to the Marines, an event so devastating that Lilith's psyche fractured into two unaware personalities.",
    seats: [
      { role: "Captain", characterId: "lilith-salisbury" },
      { role: "Archeologist", characterId: "hildurgard" },
      { role: "Navigator", characterId: null, open: true },
      { role: "Shipwright", characterId: null, open: true },
      { role: "Musician", characterId: null, open: true },
      { role: "Sniper (Lost / Captured)", characterId: "briska-nuri" },
      { role: "Swordsman", characterId: "iron-fang-requin" },
      { role: "Doctor", characterId: "mana-wang" },
      { role: "Helmsman", characterId: "sei-tori" },
      { role: "Chef", characterId: "chef-lamb-biscuit" }
    ]
  },
  {
    id: "cherrybite-pirates",
    name: "CherryBite Pirates",
    category: "Rookie Pirate Crew",
    side: "Pirates",
    shipName: "Diner de Lapin",
    captainId: "charlotte-mousse",
    summary: "A confectionery-themed yet dangerously capable rookie crew commanded by Charlotte 'Sugar Rat' Mousse. Packed with powerhouse Devil Fruits—gravity, invisibility, steel blades, and chocolate—and tangled in secrets like chef Maddie Mednis hiding her pirate identity from her Marine Lieutenant brother Basil.",
    seats: [
      { role: "Captain", characterId: "charlotte-mousse" },
      { role: "Archeologist", characterId: null, open: true },
      { role: "Navigator", characterId: null, open: true },
      { role: "Shipwright", characterId: "parsnip" },
      { role: "Musician", characterId: null, open: true },
      { role: "Sniper", characterId: "rivi-sniper" },
      { role: "Swordsman", characterId: "isabelle-shepard" },
      { role: "Doctor", characterId: "rodrigo-stahl" },
      { role: "Helmsman", characterId: null, open: true, reserved: true },
      { role: "Chef", characterId: "maddie-mednis" }
    ]
  },
  {
    id: "blue-flame-pirates",
    name: "Blue Flame Pirates",
    category: "Rookie Pirate Crew",
    side: "Pirates",
    shipName: "Oceanus Drake",
    captainId: "takeshi",
    summary: "Commanded by Azure Western Dragon Zoan user Takeshi, who personally recruited Wano shipwright Reijitokage at the docks. The crew also shelters the explosive Shepard daughter Rosie and the tragic Thriller Bark siblings Pyraxia and Sashigo Sinus.",
    seats: [
      { role: "Captain", characterId: "takeshi" },
      { role: "Archeologist", characterId: null, open: true },
      { role: "Navigator", characterId: null, open: true },
      { role: "Shipwright", characterId: "reijitokage" },
      { role: "Musician", characterId: null, open: true },
      { role: "Sniper", characterId: "rosie-shepard" },
      { role: "Swordsman", characterId: null, open: true },
      { role: "Doctor", characterId: "pyraxia-sinus" },
      { role: "Helmsman", characterId: null, open: true },
      { role: "Chef", characterId: "sashigo-sinus" }
    ]
  },
  {
    id: "gravewalker-pirates",
    name: "Gravewalker Pirates",
    category: "Rookie Pirate Crew",
    side: "Pirates",
    shipName: "Carcosa, Final Siren of the Old World",
    captainId: "anton-volk",
    summary: "A grim, ominous crew led by Anton 'Hellwalker' Volk—marked ONLY DEAD by the World Government—sailing alongside Will of D. musician Enki D. Ironsong, navigator Alejandro Guadalope, and doctor Zarya Pleradine.",
    seats: [
      { role: "Captain", characterId: "anton-volk" },
      { role: "Archeologist", characterId: null, open: true },
      { role: "Navigator", characterId: "alejandro-guadalope" },
      { role: "Shipwright", characterId: null, open: true },
      { role: "Musician", characterId: "enki-ironsong" },
      { role: "Sniper", characterId: null, open: true },
      { role: "Swordsman", characterId: null, open: true },
      { role: "Doctor", characterId: "zarya-pleradine" },
      { role: "Helmsman", characterId: null, open: true },
      { role: "Chef", characterId: null, open: true }
    ]
  },
  {
    id: "warlords",
    name: "Seven Warlords (Shichibukai)",
    category: "Government-Sanctioned Pirate Lords",
    side: "Warlords",
    shipName: "Multiple Flagships",
    captainId: null,
    summary: "The newly restored Warlord system grants immense autonomy and frozen bounties to six fearsome pirate sovereigns—from Mystoria Island's golden dragon oracle Ishizu Barak and Morze Island's snow queen Lynx Kissel to the 400M Beli Silent Warlord Archive Shepard and 500M Beli Bounty-Queen Anne Bonnet.",
    seats: [
      { role: "Warlord 01 — The Golden Oracle", characterId: "ishizu-barak" },
      { role: "Warlord 02 — Winter Queen", characterId: "lynx-kissel" },
      { role: "Warlord 03 — The Silent Warlord", characterId: "archive-shepard" },
      { role: "Warlord 04 — Bounty-Queen", characterId: "anne-bonnet" },
      { role: "Warlord 05 — Golden Armada", characterId: "golden-devil-cid" },
      { role: "Warlord 06 — Dust Pirates", characterId: "sin-richter" },
      { role: "Warlord 07", characterId: null, open: true }
    ]
  },
  {
    id: "wanted-dead",
    name: "Wanted: Dead Captains & Revolutionaries",
    category: "Extreme-Threat Outlaws",
    side: "Wanted: Dead Pirates",
    shipName: "Independent Flagships",
    captainId: null,
    summary: "Targets deemed too perilous for standard capture—commanded to be eliminated on sight or reported directly to Marine HQ. Includes Logia powerhouses Hakari Shepard (Yami Yami no Mi) and Joseph 'Calamity' Jones (Magu Magu no Mi), 355M Beli mobster Capone 'Gang' Gratina, and World Revolutionary Sophus D. Libra ('ANUBIS').",
    seats: [
      { role: "Wanted Dead 01 — Rhino Tank Pirates", characterId: "gratina-capone" },
      { role: "Wanted Dead 02 — Golden Apple Pirates", characterId: "hakari-shepard" },
      { role: "Warning: Do Not Engage — World Revolutionaries", characterId: "sophus-libra" },
      { role: "Wanted Dead 04 — Magma Logia", characterId: "joseph-jones" },
      { role: "Golden Apple Veteran", characterId: "elizabeth-cromwell" },
      { role: "Independent Martial Operative", characterId: "kaida-nuri" }
    ]
  },
  {
    id: "marine-high-command",
    name: "Marine High Command",
    category: "Admiralty & R&D Leadership",
    side: "Marines",
    shipName: "Marine Headquarters Fleet",
    captainId: "haganken",
    summary: "The supreme leadership of the Marines in the Second Age of Pirates, headed by Fleet Admiral Haganken 'The Fist' and Admirals Isaac Parma, V Shepard ('Angel of the Seas'), and Ashura 'Shiro-Raion' Tatsuya, backed by Vice Admiral Alison Wilson, Rear Admiral Alloy, and R&D Chief Beatrix Walker.",
    seats: [
      { role: "Fleet Admiral", characterId: "haganken" },
      { role: "Admiral 01", characterId: "isaac-parma" },
      { role: "Admiral 02", characterId: "v-shepard" },
      { role: "Admiral 03 (801st Founder)", characterId: "ashura-tatsuya" },
      { role: "Vice Admiral (Turbulence)", characterId: "alison-wilson" },
      { role: "Rear Admiral", characterId: "alloy-alloy" },
      { role: "Head of R&D", characterId: "beatrix-walker" }
    ]
  },
  {
    id: "riptide-unit",
    name: "Riptide 'Rat-Catchers' Unit (801st)",
    category: "Elite Marine Task Force",
    side: "Marines",
    shipName: "801st Interceptor Vessel",
    captainId: "tatsubo-tomoyuki",
    summary: "Founded by Admiral Ashura 'Shiro-Raion' Tatsuya to hunt pirates too dangerous or slippery for conventional Marines. A tight-knit brotherhood uniting Tyrannosaurus Zoan Captain Tatsubō, his Spider Miles childhood friend Dr. Sakuya Kimawashi, Ashura's 51-year protégé Sione Fatu, pro-wrestling fanatic 'Blitz Liger' Reginald Paul Jones, and half-Mink Ensign Jade 'Spots' Ripley.",
    seats: [
      { role: "Patron / Admiral", characterId: "ashura-tatsuya" },
      { role: "Captain", characterId: "tatsubo-tomoyuki" },
      { role: "Warrant Officer", characterId: "sione-fatu" },
      { role: "Lieutenant (Blitz Liger)", characterId: "reginald-jones" },
      { role: "Lieutenant & Unit Medic", characterId: "sakuya-kimawashi" },
      { role: "Ensign (Half-Mink)", characterId: "jade-ripley" }
    ]
  },
  {
    id: "maelstrom-unit",
    name: "Maelstrom Unit",
    category: "Marine Combat Division",
    side: "Marines",
    shipName: "Maelstrom Flagship",
    captainId: "prince-timaeus",
    summary: "Commanded by Rear Admiral Prince Timaeus and Vice-Captain Freya Wright ('Baransu', gifted her halberd Shadow's Embrace by Admiral V Shepard). Includes healer Lunaria Langston, swift officer Tite, theatrical Horu Horu no Mi recruit Aoiaka Hanamaru, and Loguetown survivor Petty Officer Selina.",
    seats: [
      { role: "Captain (Rear Admiral)", characterId: "prince-timaeus" },
      { role: "Vice-Captain (Lt. Commander)", characterId: "freya-wright" },
      { role: "Lieutenant JG", characterId: "lunaria-langston" },
      { role: "Officer ('The Whirlwind')", characterId: "tite" },
      { role: "Recruit ('Anemone')", characterId: "aoiaka-hanamaru" },
      { role: "Petty Officer ('Kiki')", characterId: "selina-kiki" }
    ]
  },
  {
    id: "storm-unit",
    name: "Storm Unit",
    category: "Marine Strike Division",
    side: "Marines",
    shipName: "Storm Strike Cruiser",
    captainId: "alexandra-ladair",
    summary: "Led by Captain Alexandra 'Alex' Ladair (wielder of the twin Zoan-infused bird blades Bao and Joe) and nightmare-manipulator Kurai Yoake, alongside Hyena Zoan Marine Theodore 'Terry' Brine.",
    seats: [
      { role: "Captain", characterId: "alexandra-ladair" },
      { role: "Vice-Captain", characterId: "kurai-yoake" },
      { role: "Marine", characterId: "terry-brine" }
    ]
  },
  {
    id: "other-marines",
    name: "Peace Keepers, G-5 & Independent Marines",
    category: "Specialized & Noncommissioned Marines",
    side: "Marines",
    shipName: "Regional Bases & Patrols",
    captainId: null,
    summary: "Specialized Marine agents, hunters, and unit officers operating outside the four primary divisions—including Peace Keepers Captain Rixx Caahd & Chunk Roccolli, G-5 Captain Ryūsei Takahashi, Lieutenant Jack Punkin, Lieutenant Tarte Charlotte, Marine Chef Basil Mednis, and Fishman-mutated Scientist Agent Mireille Nuri.",
    seats: [
      { role: "Marine Scientist Agent", characterId: "mireille-nuri" },
      { role: "Peace Keepers Captain", characterId: "rixx-caahd" },
      { role: "Peace Keepers Initiate", characterId: "chunk-roccolli" },
      { role: "G-5 Marine Captain", characterId: "ryusei-takahashi" },
      { role: "Lieutenant ('Grim Pirate Hunter')", characterId: "jack-punkin" },
      { role: "Lieutenant ('Poison Hand')", characterId: "tarte-charlotte" },
      { role: "Lieutenant (Marine Chef)", characterId: "basil-mednis" }
    ]
  },
  {
    id: "world-government",
    name: "World Government, CP8 (S.A.D.) & Polar Stars",
    category: "Cipher Pol & Celestial Dragons",
    side: "World Government",
    shipName: "Mary Geoise Authority",
    captainId: "helmen-darrow",
    summary: "The shadowy Special Activities Division of CP8—led by Helmen Darrow ('The Solution'), who personally recruited Wano prodigy Musha and Impel Down-born Marcus Kosminski ('The Gravedigger')—alongside the Logia-wielding Seven Polar Stars Alioth (Master of Justice) and Alkaid (Master of Administration).",
    seats: [
      { role: "CP8 Commander ('The Solution')", characterId: "helmen-darrow" },
      { role: "CP8 Commander (S.A.D.)", characterId: "musha" },
      { role: "CP8 Commander ('The Gravedigger')", characterId: "marcus-kosminski" },
      { role: "Polar Star — Master of Justice", characterId: "alioth" },
      { role: "Polar Star — Master of Administration", characterId: "alkaid" }
    ]
  }
];
