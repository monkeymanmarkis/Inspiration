# Inspiration — a taste library

> AI has no taste. You do. This is a small web app for **cultivating your own taste and defeating AI slop** — Step 1 of the design workflow: curate a library of design you actually like, decode the vocabulary that makes each piece work, then copy a ready-to-paste **build brief** or **image prompt** straight into your AI build.

It's a single, dependency-free static site: a filterable gallery of design references grouped by style, with a detail view for every card.

![The Inspiration library — hero, style filters, and generated posters](assets/preview.png)

## What it does

- **Grid of references**, grouped by design *style* (Print-Tech Paper, Dither Mono, Vast Quiet Cinematic, Data-as-Texture, Classical Remix, Glitched Antiquity, Illustrated Storybook).
- **Filter chips** with live counts, including a cross-cutting **✦ Reference Styles** collection. The active filter is stored in the URL hash (`#dither-mono`), so views are shareable.
- **Design vocabulary** on every card — the keywords that name the look so you can actually ask for it.
- **Detail modal** with:
  - a larger poster/screenshot,
  - the full keyword set,
  - **Copy Brief** → a structured `BUILD BRIEF` you paste into Claude to build a whole site in that style,
  - **Copy Image Prompt** → an `IMAGE RECIPE` prompt for the hero art (fill in `[SUBJECT]` and send it to your image model).
- **Generated posters** — entries with no screenshot yet render a procedural SVG poster in the item's own palette, so the library looks designed from day one.

## Run it

```bash
python3 serve.py          # → http://localhost:8010
# or any static server:
npx serve .
```

Then open the printed URL. (Opening `index.html` directly from disk also works; the copy buttons fall back to `execCommand` when the Clipboard API is blocked on `file://`.)

## Add your own inspiration

The whole point is that this is **your** taste. Everything lives in [`js/data.js`](js/data.js) — copy an entry, edit the fields, done.

```js
{
  id: "my-find",                       // unique, kebab-case
  title: "My Find",
  descriptor: "editorial × brutalist", // the "style × style" tag
  category: "dither-mono",             // must match a CATEGORIES id
  reference: true,                     // also show under ✦ Reference Styles
  poster: "dither",                    // generated poster style (see below)
  image: "assets/my-find.png",         // OR omit / null → use the poster
  description: "One sentence on why it works.",
  tags: ["1-bit portrait", "chunky mono type", "no midtones"],
  palette: ["#f4f4f0", "#111", "#111", "#888", "#dcdcdc"], // [ground, ink, accent, muted, tint]
  imageSubject: "a close-up portrait",
  imagePrompt: "[SUBJECT: a close-up portrait] converted to 1-bit dither, ...",
  tool: { name: "get_image_2", n: 27 },  // shown in the IMAGE RECIPE line
  brief: [
    "BUILD BRIEF — My Find",
    "VIBE: ...",
    "LAYOUT: ...",
  ].join("\n"),
}
```

**To use a real screenshot:** drop the image in [`assets/`](assets/) and set `image: "assets/your-file.png"`. The screenshot replaces the generated poster everywhere.

**Adding a whole new category?** Add an object to the `CATEGORIES` array at the top of `js/data.js` (`id`, `label`, `accent` color, `blurb`). Counts, chips and dots update automatically.

### Poster styles

If you don't have a screenshot yet, pick a `poster` value and it's drawn from your `palette`:

`halftone` · `data` · `contour` · `dither` · `terminal` · `riso` · `cinematic` · `ascii` · `classical` · `glitch` · `wordmark` · `storybook` · `voxel` · `collage`

## Project layout

```
index.html        markup shell
css/styles.css    the app's own visual system (warm editorial paper)
js/data.js        ← the library. this is the file you edit
js/posters.js     procedural SVG poster generators
js/app.js         grid, filters, modal, copy-to-clipboard
serve.py          zero-dependency local server (port 8010)
assets/           put real screenshots here
```

No build step, no framework, no network calls.

## The three-step workflow this belongs to

1. **Cultivate taste** — curate this library and name the vocabulary. *(this app)*
2. **Prototype** — copy a brief, generate hero art from an image prompt.
3. **Iterate** — tweak toward something that's specifically *yours*, not the regression to the mean.
