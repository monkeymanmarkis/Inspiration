/* =============================================================================
   INSPIRATION LIBRARY — DATA
   -----------------------------------------------------------------------------
   This file is the whole point. It is a curated reflection of your taste.

   Each entry captures ONE piece of design inspiration and the vocabulary that
   makes it work: what the style is called, the keywords that describe it, a
   full BUILD BRIEF you can paste into Claude to make a site in that style, and
   an IMAGE PROMPT you can paste into an image model for the hero art.

   TO ADD YOUR OWN  → copy an object below, change the fields, and (optionally)
   drop a real screenshot in /assets and set `image: "assets/your-file.png"`.
   If `image` is null the app renders a generated poster in the item's palette,
   so entries look good even before you've grabbed a screenshot.

   `category` must match a CATEGORIES id below. `reference: true` also surfaces
   the item under the ✦ Reference Styles filter.
   ========================================================================== */

const CATEGORIES = [
  {
    id: "print-tech-paper",
    label: "Print-Tech Paper",
    accent: "#c2623a",
    blurb: "Halftone dots, CMYK ink, warm paper stock and mono coordinate labels — the web pretending to be a beautifully printed technical journal.",
  },
  {
    id: "dither-mono",
    label: "Dither Mono",
    accent: "#3f3d3a",
    blurb: "1-bit dithering, Bayer grids, black-and-white grain. Early-Mac / risograph energy: harsh, honest, no gradients allowed.",
  },
  {
    id: "vast-quiet-cinematic",
    label: "Vast Quiet Cinematic",
    accent: "#5b6b82",
    blurb: "One enormous atmospheric image, acres of negative space and a whisper of type. Confidence expressed as restraint.",
  },
  {
    id: "data-as-texture",
    label: "Data-as-Texture",
    accent: "#3f7a6f",
    blurb: "Charts, contours and schematics used decoratively — the interface wears its data like a fabric instead of hiding it in a dashboard.",
  },
  {
    id: "classical-remix",
    label: "Classical Remix",
    accent: "#b0873a",
    blurb: "Renaissance painting and Roman marble dropped into a crisp modern grid. Old master, new stack.",
  },
  {
    id: "glitched-antiquity",
    label: "Glitched Antiquity",
    accent: "#93497f",
    blurb: "Antique busts and engravings run through datamosh, RGB split and scanlines. Ancient subject, corrupted signal.",
  },
  {
    id: "illustrated-storybook",
    label: "Illustrated Storybook",
    accent: "#d17a4f",
    blurb: "Painterly, hand-drawn, warm. Custom illustration doing the work a stock photo never could — narrative over generic.",
  },
];

/* Small helper so briefs stay readable in source. */
function brief(parts) {
  return parts.join("\n");
}

const ITEMS = [
  /* ---------------------------------------------------------------- PRINT-TECH */
  {
    id: "stillpage",
    title: "Stillpage",
    descriptor: "warm editorial × print DNA",
    category: "print-tech-paper",
    reference: true,
    poster: "halftone",
    description:
      "A workspace landing page that reads like a page torn from a design annual — halftone photo, warm stock, and tiny engineering labels floating in the margin.",
    tags: [
      "halftone CMYK dot texture",
      "warm paper ground",
      "mono coordinate labels",
      "serif display headline",
      "single accent word in color",
      "hairline rule dividers",
    ],
    palette: ["#efe9dc", "#c2623a", "#26221c", "#8a8172", "#d8cfbc"],
    imageSubject: "a lone tree on a hillside at golden hour",
    imagePrompt:
      "[SUBJECT: a lone tree on a hillside at golden hour] reproduced as a coarse halftone print, visible CMYK dot rosette, slightly mis-registered ink, warm cream paper stock showing through, muted ochre and warm grey, no full black, high negative space at top for a serif headline, editorial print annual feel",
    tool: { name: "get_image_2", n: 1 },
    brief: brief([
      "BUILD BRIEF — Stillpage / Print-Tech Paper",
      "",
      "VIBE: a SaaS landing page disguised as a page from a printed design journal. Calm, warm, expensive-looking.",
      "LAYOUT: single column, generous margins, hairline horizontal rules between sections. Float tiny mono labels (coordinates, figure numbers) into the outer margin.",
      "TYPE: large serif display for headlines (Fraunces / Iowan Old Style feel). Monospace for all labels, captions and buttons. Body in a quiet humanist sans.",
      "COLOR: warm paper ground #efe9dc, near-black warm ink #26221c, ONE accent word per screen in terracotta #c2623a. Nothing pure white, nothing pure black.",
      "TEXTURE: coarse halftone / CMYK dot treatment on every photo. Optional faint paper grain over the whole page.",
      "MOTION: almost none. Type fades up on scroll, images resolve from dots. No parallax, no bounce.",
      "DON'T: gradients, drop shadows, glassmorphism, purple, rounded 24px cards. This is ink on paper, not a dashboard.",
    ]),
  },
  {
    id: "spade",
    title: "SPADE",
    descriptor: "print-tech × data",
    category: "print-tech-paper",
    reference: false,
    poster: "data",
    description:
      "A finance/AI platform that treats its own data as ornament — topographic line art and mono callouts on a pale sage sheet.",
    tags: [
      "pale sage ground",
      "topographic line illustration",
      "mono data callouts",
      "thin ruled grid",
      "restrained two-color print",
    ],
    palette: ["#e6e8de", "#2b3a34", "#3f7a6f", "#9aa392", "#c9cdbd"],
    imageSubject: "a topographic contour map of a river delta",
    imagePrompt:
      "[SUBJECT: a topographic contour map of a river delta] rendered as fine single-weight contour lines only, no fill, deep pine green ink on pale sage paper, technical survey aesthetic, sparse mono coordinate labels, lots of empty margin, flat and printed, no 3D, no shading",
    tool: { name: "get_image_2", n: 2 },
    brief: brief([
      "BUILD BRIEF — SPADE / Print-Tech Data",
      "",
      "VIBE: a serious data platform that looks like a beautifully typeset technical report.",
      "LAYOUT: a visible thin ruled grid the content sits on. Numbers and stats get mono callout labels with leader lines.",
      "TYPE: tight grotesk for headlines, monospace for every number and label. Never decorate a stat — annotate it.",
      "COLOR: pale sage paper #e6e8de, pine ink #2b3a34, one green accent #3f7a6f. Two-color print discipline.",
      "TEXTURE: topographic / contour line illustrations used as section dividers and hero art. Line only, never filled.",
      "MOTION: numbers count up once; lines draw on. Otherwise still.",
      "DON'T: glossy 3D charts, neon dashboards, glowing gradients. Data here is drawn, not lit.",
    ]),
  },
  {
    id: "halftone-sails",
    title: "Halftone Sails Collage",
    descriptor: "collage × halftone",
    category: "print-tech-paper",
    reference: false,
    poster: "collage",
    description:
      "Archival sailing photography cut into a magazine collage — overlapping halftone fields, torn edges and index numbers.",
    tags: [
      "halftone dot fields",
      "archival sailing photography",
      "cut-paper collage",
      "index numbering",
      "warm monochrome",
    ],
    palette: ["#eee7d7", "#3a3226", "#b8642f", "#7d7461", "#cfc4ad"],
    imageSubject: "a vintage racing yacht under full sail",
    imagePrompt:
      "[SUBJECT: a vintage racing yacht under full sail] as a torn-edge halftone photo collage, layered scraps of archival maritime photography, coarse dot screen, sepia and warm grey duotone, hand-cut paper edges, index numbers stamped in the corners, magazine spread energy",
    tool: { name: "get_image_2", n: 3 },
    brief: brief([
      "BUILD BRIEF — Halftone Sails / Collage",
      "",
      "VIBE: a physical magazine collage scanned to the web. Tactile, layered, archival.",
      "LAYOUT: overlapping image cards at slight rotations, torn/rough edges, stamped index numbers. Intentionally imperfect alignment.",
      "TYPE: condensed serif headlines, mono captions, occasional rubber-stamp label.",
      "COLOR: warm monochrome duotone (sepia + warm grey) on cream. One rust accent.",
      "TEXTURE: heavy halftone dot screens; scanned-paper grain; subtle drop of tape/staple details.",
      "MOTION: images settle into place with a tiny rotation on load; hover lifts a scrap.",
      "DON'T: perfectly aligned flat grids, glossy full-color photos, clean vector edges.",
    ]),
  },

  /* ------------------------------------------------------------------- DITHER */
  {
    id: "grainface",
    title: "Grainface",
    descriptor: "1-bit × portrait",
    category: "dither-mono",
    reference: true,
    poster: "dither",
    description:
      "A portrait reduced to pure black-and-white dither — early-Macintosh grain used as a bold editorial hero.",
    tags: [
      "1-bit dithered portrait",
      "Bayer / ordered dither",
      "pure black on white",
      "chunky mono type",
      "no midtones",
    ],
    palette: ["#f4f4f0", "#111111", "#111111", "#888888", "#dcdcdc"],
    imageSubject: "a close-up human portrait, three-quarter light",
    imagePrompt:
      "[SUBJECT: a close-up human portrait, three-quarter light] converted to strict 1-bit black and white with ordered Bayer dithering, no greys, visible dot matrix, early-Macintosh MacPaint aesthetic, high contrast, crisp pixels, printed-zine feel",
    tool: { name: "get_image_2", n: 4 },
    brief: brief([
      "BUILD BRIEF — Grainface / Dither Mono",
      "",
      "VIBE: an early-Mac / photocopied-zine site. Harsh, confident, monochrome.",
      "LAYOUT: brutal single grid, thick black rules, oversized dithered hero image.",
      "TYPE: chunky monospace or a heavy grotesk, ALL CAPS labels, tight leading.",
      "COLOR: exactly two — near-black #111 and off-white #f4f4f0. No third color, ever.",
      "TEXTURE: everything dithered. Images become 1-bit ordered dither; backgrounds get a faint noise.",
      "MOTION: hard cuts, no easing. Optional hover invert (black↔white).",
      "DON'T: greys pretending to be shadows, gradients, color accents, soft shadows.",
    ]),
  },
  {
    id: "null-state",
    title: "Null State",
    descriptor: "terminal × brutalist",
    category: "dither-mono",
    reference: false,
    poster: "terminal",
    description:
      "A developer tool as a phosphor terminal — monospace everything, a blinking cursor, and green text on deep black.",
    tags: [
      "phosphor terminal",
      "monospace everything",
      "blinking cursor",
      "ascii box drawing",
      "green-on-black",
    ],
    palette: ["#0d0f0c", "#7dff9b", "#e9f5e9", "#3a5a3f", "#141712"],
    imageSubject: "an abstract command-line boot sequence",
    imagePrompt:
      "[SUBJECT: an abstract command-line boot sequence] as glowing green phosphor text on deep black CRT, scanlines, slight bloom, monospace characters and ascii box-drawing, retro terminal, no photographic elements",
    tool: { name: "get_image_2", n: 5 },
    brief: brief([
      "BUILD BRIEF — Null State / Terminal Brutalist",
      "",
      "VIBE: the product IS a terminal. Confident, technical, a little intimidating.",
      "LAYOUT: full-bleed black, content in a monospace column, ascii box-drawing for panels and dividers.",
      "TYPE: 100% monospace. Prompts, cursors, and [bracketed] labels everywhere.",
      "COLOR: deep black #0d0f0c ground, phosphor green #7dff9b, off-white for body. Optional amber alt.",
      "TEXTURE: faint scanlines + slight text bloom. A blinking block cursor in the hero.",
      "MOTION: typewriter reveal for the headline; cursor blink; nothing else.",
      "DON'T: rounded cards, marketing gradients, illustrations, any non-mono font.",
    ]),
  },
  {
    id: "riso-field",
    title: "Riso Field",
    descriptor: "risograph × noise",
    category: "dither-mono",
    reference: false,
    poster: "riso",
    description:
      "Two ink layers, deliberately mis-registered, blooming where they overlap — risograph print translated to a studio site.",
    tags: [
      "two-color risograph",
      "mis-registered layers",
      "grain + noise overprint",
      "flat spot colors",
      "overprint multiply",
    ],
    palette: ["#f3efe6", "#2b4bd0", "#f24d3d", "#141414", "#e7e2d6"],
    imageSubject: "overlapping abstract organic shapes",
    imagePrompt:
      "[SUBJECT: overlapping abstract organic shapes] printed risograph style in exactly two spot inks, electric blue and fluoro red, layers slightly mis-registered, grainy overprint where they overlap creating a third color, flat matte paper, no gradients, screenprint texture",
    tool: { name: "get_image_2", n: 6 },
    brief: brief([
      "BUILD BRIEF — Riso Field / Risograph Noise",
      "",
      "VIBE: a small design studio's print-inspired site. Playful, textured, hand-made.",
      "LAYOUT: bold offset blocks, elements nudged out of alignment on purpose to fake mis-registration.",
      "TYPE: heavy grotesk display, mono captions. Occasional knockout (paper showing through ink).",
      "COLOR: two spot inks only (e.g. blue #2b4bd0 + red #f24d3d) that overprint to a muddy third where they overlap. Paper ground.",
      "TEXTURE: grain/noise overlay on every fill; blend layers with multiply.",
      "MOTION: color layers drift a few pixels on hover to exaggerate the mis-register.",
      "DON'T: smooth gradients, more than two inks, photographic realism.",
    ]),
  },

  /* -------------------------------------------------------- VAST QUIET CINEMATIC */
  {
    id: "igloo",
    title: "IGLOO",
    descriptor: "cinematic dark × WebGL",
    category: "vast-quiet-cinematic",
    reference: true,
    poster: "cinematic",
    description:
      "A monochrome 3D ice world rendered in real time — glowing translucent material, near-black space, and text that decrypts on load.",
    tags: [
      "monochrome 3D ice world",
      "glowing translucent material",
      "decrypt scramble text",
      "near-black background",
      "single frozen accent hue",
    ],
    palette: ["#0b0e12", "#dfe9f2", "#8fb6d6", "#1a222c", "#33414f"],
    imageSubject: "a translucent glowing iceberg in the dark",
    imagePrompt:
      "[SUBJECT: a translucent glowing iceberg in the dark] cinematic 3D render, subsurface scattering, glowing frosted glass material, near-black background, single cold blue rim light, volumetric fog, high contrast, enormous negative space above for a single line of type",
    tool: { name: "get_image_2", n: 7 },
    brief: brief([
      "BUILD BRIEF — IGLOO / Vast Cinematic Dark",
      "",
      "VIBE: a premium product reveal. Dark, quiet, one hero object doing all the talking.",
      "LAYOUT: full-viewport hero, object centered low, a single line of type high. Everything else scrolls into darkness.",
      "TYPE: one crisp grotesk. Small, wide-tracked labels. Let the void carry the weight.",
      "COLOR: near-black ground #0b0e12, cold off-white text, ONE frozen accent (glacial blue). No warm colors.",
      "TEXTURE: translucent / frosted-glass hero material, volumetric fog, subtle grain to kill banding.",
      "MOTION: hero object slowly rotates; headline decrypts (scramble→resolve) on load; text fades on scroll.",
      "DON'T: bright backgrounds, multiple accent colors, busy layouts, stocky UI cards.",
    ]),
  },
  {
    id: "nightlife",
    title: "Nightlife",
    descriptor: "cinematic × reimagined",
    category: "vast-quiet-cinematic",
    reference: false,
    poster: "cinematic",
    description:
      "A city reimagined as a single moody wash — one enormous image, a two-word headline, nothing else competing for attention.",
    tags: [
      "single hero wash",
      "moody duotone city",
      "two-word headline",
      "extreme negative space",
      "low-key lighting",
    ],
    palette: ["#12131a", "#e7c98a", "#3a3f57", "#20222e", "#8a7f6a"],
    imageSubject: "a rain-slicked city street at night",
    imagePrompt:
      "[SUBJECT: a rain-slicked city street at night] cinematic anamorphic still, deep shadows, single warm sodium streetlight, teal-and-amber low-key grade, heavy negative space at top, film grain, atmospheric haze, moody and quiet",
    tool: { name: "get_image_2", n: 8 },
    brief: brief([
      "BUILD BRIEF — Nightlife / Cinematic Still",
      "",
      "VIBE: a film poster more than a website. One image, one idea.",
      "LAYOUT: edge-to-edge hero image, minimal nav, a two-word headline and a single CTA. Resist adding sections.",
      "TYPE: a single elegant typeface, large and sparse. Wide tracking on the small stuff.",
      "COLOR: dark cinematic grade — one warm light source against cool shadow. Teal/amber discipline.",
      "TEXTURE: film grain, atmospheric haze, gentle vignette.",
      "MOTION: slow Ken-Burns push on the hero; text fades in late and confident.",
      "DON'T: three-column feature grids, bright UI, competing accents, stock smiling faces.",
    ]),
  },
  {
    id: "long-horizon",
    title: "Long Horizon",
    descriptor: "atmospheric × minimal",
    category: "vast-quiet-cinematic",
    reference: false,
    poster: "cinematic",
    description:
      "A single desaturated landscape held for a long, quiet beat — a studio site that trusts silence.",
    tags: [
      "desaturated landscape",
      "held single frame",
      "hairline nav",
      "muted earth palette",
      "slow reveal",
    ],
    palette: ["#e9e6df", "#4a4f4a", "#a9a89c", "#2c2e2b", "#c7c2b4"],
    imageSubject: "a foggy mountain ridge fading into white",
    imagePrompt:
      "[SUBJECT: a foggy mountain ridge fading into white] minimalist cinematic photograph, desaturated muted earth tones, top of frame dissolving into pale fog for text space, tranquil, high-key, fine grain, painterly stillness",
    tool: { name: "get_image_2", n: 9 },
    brief: brief([
      "BUILD BRIEF — Long Horizon / Atmospheric Minimal",
      "",
      "VIBE: a design studio that says less. Serene, assured, unhurried.",
      "LAYOUT: one landscape hero, a hairline top nav, one sentence of copy. Massive breathing room.",
      "TYPE: light-weight serif or humanist sans, generous line-height, small quiet labels.",
      "COLOR: muted earth greys and greens, high-key, low saturation. No punchy accent.",
      "TEXTURE: soft fog, subtle grain, images fading to the paper at the edges.",
      "MOTION: barely-there fade and drift. The restraint is the feature.",
      "DON'T: loud CTAs, saturated colors, dense grids, anything that hurries the eye.",
    ]),
  },

  /* --------------------------------------------------------- DATA-AS-TEXTURE */
  {
    id: "ascii-web",
    title: "ASCII Web Section",
    descriptor: "editorial × data-art",
    category: "data-as-texture",
    reference: true,
    poster: "ascii",
    description:
      "Illustrations built entirely from blue ASCII characters, set on a clean white editorial ground with serif headlines.",
    tags: [
      "blue ASCII-character illustrations",
      "white editorial ground",
      "serif headlines",
      "monospace body accents",
      "text-as-image",
    ],
    palette: ["#ffffff", "#2b53d6", "#101010", "#8aa0e6", "#eef1fb"],
    imageSubject: "a globe drawn from ascii characters",
    imagePrompt:
      "[SUBJECT: a globe drawn from ascii characters] composed entirely of monospace letters and symbols, cobalt blue characters on pure white, dense where dark and sparse where light, text-as-image, crisp, no photographic elements, editorial data-art",
    tool: { name: "get_image_2", n: 10 },
    brief: brief([
      "BUILD BRIEF — ASCII Web Section / Data-Art Editorial",
      "",
      "VIBE: a smart editorial site where the images are literally made of text.",
      "LAYOUT: clean white grid, serif headlines, ASCII-art illustrations sitting where photos would.",
      "TYPE: refined serif for headlines, monospace for the ASCII art and captions, quiet sans for body.",
      "COLOR: pure white ground, cobalt blue #2b53d6 for the ASCII art, near-black text. One color rule.",
      "TEXTURE: the ASCII characters ARE the texture — density maps tone. Optional subtle blinking character.",
      "MOTION: ASCII art assembles character-by-character on scroll into view.",
      "DON'T: photos, gradients, drop shadows. If it needs an image, draw it in text.",
    ]),
  },
  {
    id: "cogni",
    title: "Cogni",
    descriptor: "data × texture",
    category: "data-as-texture",
    reference: false,
    poster: "data",
    description:
      "An AI product that wears its model internals as decoration — node graphs and vector fields drift behind the copy.",
    tags: [
      "node-graph background",
      "vector field texture",
      "mono metric labels",
      "cool technical palette",
      "live-but-quiet motion",
    ],
    palette: ["#0f1418", "#5fe0c8", "#c8d2d8", "#1b2429", "#39525a"],
    imageSubject: "a force-directed node graph",
    imagePrompt:
      "[SUBJECT: a force-directed node graph] fine glowing nodes and edges on near-black, cool teal and cyan, subtle depth blur, technical diagram used as ambient texture, sparse mono labels, elegant not busy",
    tool: { name: "get_image_2", n: 11 },
    brief: brief([
      "BUILD BRIEF — Cogni / Data-as-Texture",
      "",
      "VIBE: an AI/infra product that treats its own machinery as the aesthetic.",
      "LAYOUT: copy in the foreground, a slow living data-graphic in the background at low contrast.",
      "TYPE: precise grotesk, monospace metrics, small [bracketed] labels annotating regions.",
      "COLOR: dark technical ground, one cool accent (teal/cyan), muted greys.",
      "TEXTURE: node graphs, vector fields, contour meshes — always low-contrast, ambient, never a real chart.",
      "MOTION: the background graphic breathes slowly; foreground stays still and legible.",
      "DON'T: literal dashboards, loud data-viz, warm colors, decorative 3D blobs.",
    ]),
  },
  {
    id: "linq",
    title: "linq",
    descriptor: "contour × data",
    category: "data-as-texture",
    reference: false,
    poster: "contour",
    description:
      "Contour lines flow across a pale ground like a weather map, carrying a calm, data-literate brand.",
    tags: [
      "flowing contour lines",
      "pale technical ground",
      "thin uniform strokes",
      "mono figure labels",
      "quiet single accent",
    ],
    palette: ["#f0efe9", "#1e2a24", "#c25a3a", "#9fae9c", "#d7d3c6"],
    imageSubject: "smooth flowing contour lines across a field",
    imagePrompt:
      "[SUBJECT: smooth flowing contour lines across a field] uniform thin dark strokes on pale stone paper, weather-map / topographic feel, gentle curves, occasional small rust accent line, sparse mono numeric labels, flat and calm",
    tool: { name: "get_image_2", n: 12 },
    brief: brief([
      "BUILD BRIEF — linq / Contour Data",
      "",
      "VIBE: a calm, data-literate brand — a weather map that learned typography.",
      "LAYOUT: contour lines run edge to edge behind and between sections, guiding the eye like isobars.",
      "TYPE: clean grotesk headlines, monospace labels tucked against the contours.",
      "COLOR: pale stone ground, dark ink contours, one rust accent line used sparingly.",
      "TEXTURE: single-weight flowing contour lines everywhere; no fills, no shading.",
      "MOTION: contours draw on and gently undulate; content stays put.",
      "DON'T: thick gradients, filled shapes, more than one accent, literal charts.",
    ]),
  },

  /* --------------------------------------------------------- CLASSICAL REMIX */
  {
    id: "break-the-pattern",
    title: "Break the Pattern",
    descriptor: "classical × grain",
    category: "classical-remix",
    reference: true,
    poster: "classical",
    description:
      "A crop of the Creation of Adam under heavy canvas grain, paired with a blunt modern headline — old master, new message.",
    tags: [
      "Creation of Adam crop",
      "canvas grain texture",
      "blunt modern headline",
      "warm gallery palette",
      "serif × grotesk pairing",
    ],
    palette: ["#e7ded0", "#2a231c", "#a9603a", "#7d6b52", "#cbbda5"],
    imageSubject: "two hands almost touching, fresco style",
    imagePrompt:
      "[SUBJECT: two hands almost touching, fresco style] cropped extreme close-up of a Renaissance ceiling fresco, heavy canvas and craquelure texture, warm aged varnish tones, dramatic chiaroscuro, painterly, gallery lighting, space to the side for a modern headline",
    tool: { name: "get_image_2", n: 13 },
    brief: brief([
      "BUILD BRIEF — Break the Pattern / Classical Remix",
      "",
      "VIBE: a Renaissance masterpiece hijacked for a blunt modern statement. Reverent and irreverent at once.",
      "LAYOUT: a large cropped classical painting on one side, a hard modern headline on the other. Strong asymmetry.",
      "TYPE: a heavy contemporary grotesk against the old painting; small serif or mono captions for contrast.",
      "COLOR: warm aged-varnish palette pulled from the painting — ochres, umbers, cream. One terracotta accent.",
      "TEXTURE: canvas weave + craquelure over the image; subtle paper grain on the page.",
      "MOTION: slow scale on the painting; headline snaps in hard. Tension between old and new.",
      "DON'T: cartoonish filters, neon, glossy UI, decorative flourishes competing with the art.",
    ]),
  },
  {
    id: "juris",
    title: "Juris",
    descriptor: "classical × soft-futurism",
    category: "classical-remix",
    reference: true,
    poster: "classical",
    description:
      "A Renaissance Lady Justice floats on a soft sky-blue ground, with a single serif word set in emphatic italic.",
    tags: [
      "Renaissance Lady Justice painting",
      "soft sky-blue ground",
      "serif italic emphasis word",
      "airy pastel palette",
      "classical subject, modern calm",
    ],
    palette: ["#dfe8f0", "#20304a", "#b98a4a", "#8fa6bd", "#f0e9dc"],
    imageSubject: "a Renaissance allegory of Justice with scales",
    imagePrompt:
      "[SUBJECT: a Renaissance allegory of Justice with scales] classical oil painting figure cut out and floated on a soft pale sky-blue ground, gentle even light, muted pastel harmony, generous empty space, serene soft-futurist calm, room above for an italic serif headline",
    tool: { name: "get_image_2", n: 14 },
    brief: brief([
      "BUILD BRIEF — Juris / Classical Soft-Futurism",
      "",
      "VIBE: a law/finance brand that feels timeless and calm — old allegory, soft future.",
      "LAYOUT: a floated classical figure with lots of pale space around it; one emphatic italic word in the headline.",
      "TYPE: a high-contrast serif; set one key word in italic as the emphasis. Quiet sans for the rest.",
      "COLOR: airy sky-blue ground, deep navy ink, a single warm gold accent from the painting.",
      "TEXTURE: soft — clean cut-out figure, gentle gradient sky, maybe a whisper of grain. Not gritty.",
      "MOTION: the figure drifts slowly; the italic word underlines itself on load.",
      "DON'T: heavy grunge, dark backgrounds, loud color, more than one accent.",
    ]),
  },

  /* ------------------------------------------------------- GLITCHED ANTIQUITY */
  {
    id: "castle",
    title: "Castle",
    descriptor: "antique × glitch",
    category: "glitched-antiquity",
    reference: true,
    poster: "glitch",
    description:
      "An ornate engraving of a fortress corrupted by RGB split and scanlines — heritage meets datamosh.",
    tags: [
      "antique engraving",
      "RGB channel split",
      "scanline corruption",
      "ornate blackletter accents",
      "signal-error texture",
    ],
    palette: ["#0f0d10", "#e9e4da", "#d23b4a", "#2f7fd0", "#4a4550"],
    imageSubject: "an old engraving of a stone fortress",
    imagePrompt:
      "[SUBJECT: an old engraving of a stone fortress] fine antique line engraving corrupted with RGB channel split, horizontal datamosh tearing, scanlines and VHS noise, near-black ground, red and blue chromatic aberration, glitched heritage aesthetic",
    tool: { name: "get_image_2", n: 15 },
    brief: brief([
      "BUILD BRIEF — Castle / Glitched Antiquity",
      "",
      "VIBE: a heritage brand whose signal is breaking up. Ancient authority, corrupted transmission.",
      "LAYOUT: centered antique imagery, ornate framing, deliberate glitch tears slicing across sections.",
      "TYPE: an ornate serif or restrained blackletter for display; monospace error-codes as captions.",
      "COLOR: near-black ground, bone-white type, red/blue chromatic-aberration accents only where things 'break'.",
      "TEXTURE: engraving line-work + RGB split + scanlines + occasional datamosh block.",
      "MOTION: glitch bursts on hover/scroll; type flickers and re-registers. Restrained, not seizure-inducing.",
      "DON'T: constant chaotic glitching, neon everywhere, clean flat modern imagery.",
    ]),
  },
  {
    id: "fault-line",
    title: "Fault Line",
    descriptor: "marble × datamosh",
    category: "glitched-antiquity",
    reference: false,
    poster: "glitch",
    description:
      "A classical marble bust sliced and shifted by datamosh — pristine antiquity glitched out of alignment.",
    tags: [
      "marble bust",
      "datamosh slicing",
      "pixel-sort streaks",
      "cold stone palette",
      "displaced blocks",
    ],
    palette: ["#101215", "#e6e6e2", "#57e0d0", "#c94f6d", "#33383d"],
    imageSubject: "a white marble bust of a Roman emperor",
    imagePrompt:
      "[SUBJECT: a white marble bust of a Roman emperor] photographed on dark ground then datamoshed — horizontal pixel-sort streaks, displaced blocks, subtle chromatic split, cold cyan and magenta glitch accents, high-contrast, classical subject in digital decay",
    tool: { name: "get_image_2", n: 16 },
    brief: brief([
      "BUILD BRIEF — Fault Line / Marble Datamosh",
      "",
      "VIBE: cold, sculptural, breaking apart. A museum piece corrupted mid-render.",
      "LAYOUT: one marble subject, dark space around it, glitch streaks aligned to a strict grid so chaos stays composed.",
      "TYPE: austere grotesk; pixel-sorted headline on hover; mono captions.",
      "COLOR: cold stone greys on near-black, cyan/magenta glitch accents used sparingly.",
      "TEXTURE: pixel-sort streaks, displaced blocks, faint chromatic split.",
      "MOTION: subject holds still; glitch resolves and re-corrupts on interaction.",
      "DON'T: warm tones, ornamental clutter, random glitch with no grid discipline.",
    ]),
  },

  /* ----------------------------------------------------- ILLUSTRATED STORYBOOK */
  {
    id: "marble",
    title: "MARBLE",
    descriptor: "playful × cinematic illustration",
    category: "illustrated-storybook",
    reference: true,
    poster: "wordmark",
    description:
      "A giant chunky wordmark masks a storybook sky and sea — playful, illustrated, and cinematic all at once.",
    tags: [
      "giant chunky wordmark",
      "wordmark masking sky",
      "storybook sea illustration",
      "serif subhead",
      "bright optimistic palette",
    ],
    palette: ["#bfe0f2", "#1c3b63", "#f2b53c", "#e4685a", "#7fb2d9"],
    imageSubject: "a whimsical island in a bright cartoon sea",
    imagePrompt:
      "[SUBJECT: a whimsical island in a bright cartoon sea] painterly children's-book illustration, big fluffy clouds, cheerful blue sky, warm sun, gentle waves, storybook gouache texture, optimistic saturated-but-soft palette, wide composition meant to sit behind giant masked type",
    tool: { name: "get_image_2", n: 17 },
    brief: brief([
      "BUILD BRIEF — MARBLE / Playful Cinematic Illustration",
      "",
      "VIBE: joyful and cinematic — a storybook world you fall into. Big, warm, confident.",
      "LAYOUT: an enormous wordmark filling the width, its letterforms masking an illustrated sky/sea behind them.",
      "TYPE: a heavy display face big enough to become the layout; a friendly serif subhead beneath.",
      "COLOR: bright optimistic storybook palette — sky blue, warm sun-gold, coral. Soft, not neon.",
      "TEXTURE: painterly gouache illustration; soft grain; gentle cloud shapes.",
      "MOTION: the masked scene drifts slowly inside the letters (parallax); subhead fades up.",
      "DON'T: stock photos, flat corporate vector blobs, muted grey UI, cynical minimalism.",
    ]),
  },
  {
    id: "vitra",
    title: "Vitra",
    descriptor: "painterly × lush illustration",
    category: "illustrated-storybook",
    reference: true,
    poster: "storybook",
    description:
      "A lush painterly scene in a split-panel layout — 'good things are on the way,' rendered as warm hand-illustration.",
    tags: [
      "painterly lush illustration",
      "split-panel layout",
      "warm hopeful message",
      "hand-drawn foliage",
      "soft product buttons",
    ],
    palette: ["#e7efe0", "#33553f", "#e0a94a", "#c56b4a", "#a9c39a"],
    imageSubject: "a lush garden path with soft morning light",
    imagePrompt:
      "[SUBJECT: a lush garden path with soft morning light] rich painterly illustration, hand-drawn foliage and flowers, warm hopeful atmosphere, soft golden light, gouache texture, layered greens with gold and coral accents, cozy and generous, room on one side for copy",
    tool: { name: "get_image_2", n: 18 },
    brief: brief([
      "BUILD BRIEF — Vitra / Painterly Lush Illustration",
      "",
      "VIBE: warm, hopeful, hand-made. A brand that feels grown rather than manufactured.",
      "LAYOUT: split panel — lush illustration on one side, generous copy and soft buttons on the other.",
      "TYPE: a friendly high-contrast serif for the message; rounded sans for UI.",
      "COLOR: layered garden greens with warm gold and coral accents on a soft cream ground.",
      "TEXTURE: painterly gouache foliage, soft grain, gentle organic edges.",
      "MOTION: foliage sways a touch; content fades up softly. Nothing sharp.",
      "DON'T: hard geometric UI, cold greys, stock imagery, sharp neon accents.",
    ]),
  },
  {
    id: "stillness",
    title: "Stillness",
    descriptor: "editorial × voxel 3D",
    category: "illustrated-storybook",
    reference: true,
    poster: "voxel",
    description:
      "A meditation landscape built entirely from blocks — voxel mountains and river, calm subject, clean white ground.",
    tags: [
      "voxel-rendered landscape",
      "pixel mountains and river",
      "serif headline with green emphasis",
      "clean white ground",
      "muted blue-coral-green palette",
      "soft product buttons",
    ],
    palette: ["#ffffff", "#5b7a99", "#2f3e57", "#d4694f", "#8ba888"],
    imageSubject: "a serene mountain landscape with river and pine trees",
    imagePrompt:
      "[SUBJECT: a serene mountain landscape with river and pine trees] built entirely from small 3D voxels, Minecraft-diorama style, low-poly cubes, STRICT muted palette: slate-blue and dusty navy with white snow, coral-salmon accent patches, sage-green foliage, no browns, soft even studio light, isolated diorama on a clean white ground with generous empty space above for typography",
    tool: { name: "get_image_2", n: 26 },
    brief: brief([
      "BUILD BRIEF — Stillness / Editorial Voxel 3D",
      "",
      "VIBE: calm and digital — a meditation product whose world is lovingly built from blocks.",
      "LAYOUT: a centered voxel diorama floating on white, serif headline above with one word in green, soft buttons below.",
      "TYPE: a warm serif headline (emphasis word in sage green), quiet sans for body, mono for tiny labels.",
      "COLOR: clean white ground; muted blue-coral-green voxel palette; no browns, nothing saturated.",
      "TEXTURE: the voxels are the texture — soft even studio light, gentle contact shadow, isolated diorama.",
      "MOTION: the diorama rotates slowly; buttons have a soft press; headline fades up.",
      "DON'T: dark backgrounds, realistic 3D, gritty texture, loud color, hard shadows.",
    ]),
  },
];

/* Attach a stable 1-based index to each item for the "NN / total" label. */
ITEMS.forEach((item, i) => {
  item.index = i + 1;
});

window.LIBRARY = { CATEGORIES, ITEMS };
