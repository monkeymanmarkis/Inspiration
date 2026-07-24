/* =============================================================================
   POSTERS — generated SVG artwork
   -----------------------------------------------------------------------------
   When an item has no real screenshot (`image: null`), the app renders one of
   these procedural posters in the item's own palette. They're deterministic
   (seeded from the id) so a card looks the same on every load, and they exist
   purely so the library feels designed from day one — swap in real screenshots
   whenever you grab them.
   ========================================================================== */

(function () {
  const W = 1000;
  const H = 640;

  /* ---- deterministic pseudo-random from a string seed ---- */
  function makeRng(seed) {
    let h = 1779033703 ^ seed.length;
    for (let i = 0; i < seed.length; i++) {
      h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    let a = h >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const P = (pal, i, fb) => (pal && pal[i]) || fb;
  const r2 = (n) => Math.round(n * 100) / 100;

  /* Faint film grain, reusable via a filter id. */
  function grain(id, opacity = 0.05, freq = 0.9) {
    return `<filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${opacity} 0"/></filter>`;
  }

  function frame(pal) {
    return `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(0,0,0,.08)"/>`;
  }

  const svg = (inner) =>
    `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;

  /* -------------------------------------------------------------- HALFTONE */
  function halftone(pal, rng) {
    const ground = P(pal, 0, "#efe9dc");
    const ink = P(pal, 2, "#26221c");
    const accent = P(pal, 1, "#c2623a");
    let dots = "";
    const cols = 30,
      rows = 20;
    const gx = W / cols,
      gy = H / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        // radius grows toward lower-left "photo", accent in a diagonal band
        const t = (x / cols) * 0.5 + (1 - y / rows) * 0.5;
        const rad = r2(Math.max(0, (t - 0.15) * gx * 0.62));
        if (rad < 0.4) continue;
        const band = Math.abs(x / cols - (1 - y / rows));
        const fill = band < 0.08 ? accent : ink;
        dots += `<circle cx="${r2(x * gx + gx / 2)}" cy="${r2(y * gy + gy / 2)}" r="${rad}" fill="${fill}"/>`;
      }
    }
    return svg(
      `<defs>${grain("gh", 0.05)}</defs>` +
        `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        `<g opacity="0.92">${dots}</g>` +
        `<rect width="${W}" height="${H}" filter="url(#gh)"/>` +
        `<line x1="60" y1="70" x2="${W - 60}" y2="70" stroke="${ink}" stroke-width="1" opacity=".5"/>` +
        `<text x="60" y="55" font-family="ui-monospace, monospace" font-size="16" letter-spacing="3" fill="${ink}" opacity=".65">FIG. 01 — HALFTONE</text>` +
        frame(pal)
    );
  }

  /* ------------------------------------------------------------------ DATA */
  function dataPoster(pal, rng) {
    const ground = P(pal, 0, "#0f1418");
    const ink = P(pal, 2, "#c8d2d8");
    const accent = P(pal, 1, "#5fe0c8");
    const dark = ground;
    let grid = "";
    for (let x = 80; x < W; x += 60)
      grid += `<line x1="${x}" y1="40" x2="${x}" y2="${H - 40}" stroke="${ink}" stroke-width=".5" opacity=".14"/>`;
    for (let y = 40; y < H; y += 60)
      grid += `<line x1="60" y1="${y}" x2="${W - 40}" y2="${y}" stroke="${ink}" stroke-width=".5" opacity=".14"/>`;
    // random-walk plotted line
    let d = "";
    let py = H / 2;
    const pts = [];
    for (let x = 80; x <= W - 60; x += 24) {
      py += (rng() - 0.5) * 70;
      py = Math.max(90, Math.min(H - 90, py));
      pts.push([x, r2(py)]);
    }
    d = pts.map((p, i) => (i ? "L" : "M") + p[0] + " " + p[1]).join(" ");
    let nodes = pts
      .filter((_, i) => i % 3 === 0)
      .map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${accent}"/>`)
      .join("");
    // concentric rings
    let rings = "";
    const cx = W - 180,
      cy = 170;
    for (let i = 1; i <= 4; i++)
      rings += `<circle cx="${cx}" cy="${cy}" r="${i * 26}" fill="none" stroke="${accent}" stroke-width="1" opacity="${0.5 - i * 0.08}"/>`;
    return svg(
      `<defs>${grain("gd", 0.04)}</defs>` +
        `<rect width="${W}" height="${H}" fill="${dark}"/>` +
        grid +
        rings +
        `<path d="${d}" fill="none" stroke="${accent}" stroke-width="2.5"/>` +
        nodes +
        `<rect width="${W}" height="${H}" filter="url(#gd)"/>` +
        `<text x="60" y="${H - 22}" font-family="ui-monospace, monospace" font-size="15" letter-spacing="2" fill="${ink}" opacity=".55">[ dataset · live ]</text>` +
        frame(pal)
    );
  }

  /* --------------------------------------------------------------- CONTOUR */
  function contour(pal, rng) {
    const ground = P(pal, 0, "#f0efe9");
    const ink = P(pal, 1, "#1e2a24");
    const accent = P(pal, 2, "#c25a3a");
    let paths = "";
    const lines = 16;
    for (let i = 0; i < lines; i++) {
      const baseY = (H / lines) * i + 20;
      const amp = 26 + rng() * 34;
      const ph = rng() * Math.PI * 2;
      const wl = 180 + rng() * 160;
      let d = `M -20 ${r2(baseY)}`;
      for (let x = 0; x <= W + 40; x += 20) {
        const y = baseY + Math.sin((x / wl) * Math.PI * 2 + ph) * amp;
        d += ` L ${x} ${r2(y)}`;
      }
      const isAccent = i === Math.floor(lines * 0.62);
      paths += `<path d="${d}" fill="none" stroke="${isAccent ? accent : ink}" stroke-width="${isAccent ? 2 : 1}" opacity="${isAccent ? 0.9 : 0.55}"/>`;
    }
    return svg(
      `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        paths +
        `<text x="60" y="46" font-family="ui-monospace, monospace" font-size="15" letter-spacing="3" fill="${ink}" opacity=".6">ELEV. +240m</text>` +
        `<text x="${W - 190}" y="${H - 30}" font-family="ui-monospace, monospace" font-size="15" letter-spacing="3" fill="${ink}" opacity=".6">48.21°N</text>` +
        frame(pal)
    );
  }

  /* ---------------------------------------------------------------- DITHER */
  function dither(pal, rng) {
    const ground = P(pal, 0, "#f4f4f0");
    const ink = P(pal, 1, "#111");
    const cell = 10;
    const cols = W / cell,
      rows = H / cell;
    // Bayer 4x4 threshold matrix
    const bayer = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];
    let cells = "";
    const cxp = W * 0.42,
      cyp = H * 0.5,
      rad = H * 0.42;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        // brightness: dark blob (a "face") lower-left, light upper-right
        const dx = (x * cell - cxp) / rad;
        const dy = (y * cell - cyp) / rad;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let bright = Math.min(1, dist * 0.9) * 0.7 + (x / cols) * 0.3;
        bright = Math.max(0, Math.min(1, bright));
        const th = (bayer[y % 4][x % 4] + 0.5) / 16;
        if (bright < th)
          cells += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="${ink}"/>`;
      }
    }
    return svg(
      `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        cells +
        `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="${ink}" stroke-width="6"/>` +
        `<text x="40" y="${H - 32}" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="4" fill="${ink}">1-BIT</text>` +
        frame(pal)
    );
  }

  /* -------------------------------------------------------------- TERMINAL */
  function terminal(pal, rng) {
    const ground = P(pal, 0, "#0d0f0c");
    const green = P(pal, 1, "#7dff9b");
    const dim = P(pal, 3, "#3a5a3f");
    let lines = "";
    let y = 70;
    for (let i = 0; i < 15; i++) {
      const indent = 40 + (rng() < 0.4 ? 24 : 0);
      const w = 120 + rng() * (W - indent - 220);
      lines += `<rect x="${indent}" y="${y}" width="${r2(w)}" height="9" rx="2" fill="${rng() < 0.25 ? green : dim}" opacity="${rng() < 0.25 ? 0.9 : 0.5}"/>`;
      if (rng() < 0.3) {
        lines += `<rect x="${indent + w + 12}" y="${y}" width="${40 + rng() * 90}" height="9" rx="2" fill="${green}" opacity=".7"/>`;
      }
      y += 34;
    }
    // scanlines
    let scan = "";
    for (let sy = 0; sy < H; sy += 4)
      scan += `<line x1="0" y1="${sy}" x2="${W}" y2="${sy}" stroke="#000" stroke-width="1" opacity=".18"/>`;
    return svg(
      `<defs>${grain("gt", 0.06)}</defs>` +
        `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        `<rect x="24" y="28" width="${W - 48}" height="${H - 56}" fill="none" stroke="${dim}" stroke-width="1.5"/>` +
        `<text x="40" y="52" font-family="ui-monospace, monospace" font-size="15" fill="${green}" opacity=".8">user@null:~$ _</text>` +
        lines +
        `<rect x="${40}" y="${y - 26}" width="14" height="20" fill="${green}"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></rect>` +
        scan +
        `<rect width="${W}" height="${H}" filter="url(#gt)"/>`
    );
  }

  /* ------------------------------------------------------------------ RISO */
  function riso(pal, rng) {
    const ground = P(pal, 0, "#f3efe6");
    const blue = P(pal, 1, "#2b4bd0");
    const red = P(pal, 2, "#f24d3d");
    function blob(cx, cy, col, off) {
      let d = `M ${cx + 180} ${cy}`;
      const n = 8;
      for (let i = 1; i <= n; i++) {
        const a = (i / n) * Math.PI * 2;
        const rad = 150 + rng() * 70;
        d += ` L ${r2(cx + Math.cos(a) * rad + off)} ${r2(cy + Math.sin(a) * rad)}`;
      }
      d += " Z";
      return `<path d="${d}" fill="${col}" opacity=".82" style="mix-blend-mode:multiply"/>`;
    }
    return svg(
      `<defs>${grain("gr", 0.09, 0.6)}</defs>` +
        `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        blob(W * 0.42, H * 0.5, blue, -8) +
        blob(W * 0.58, H * 0.52, red, 8) +
        `<rect width="${W}" height="${H}" filter="url(#gr)" opacity=".5"/>` +
        `<text x="60" y="${H - 34}" font-family="ui-monospace, monospace" font-size="15" letter-spacing="3" fill="${blue}" opacity=".8">2-COLOR · OVERPRINT</text>` +
        frame(pal)
    );
  }

  /* ------------------------------------------------------------- CINEMATIC */
  function cinematic(pal, rng) {
    const top = P(pal, 0, "#0b0e12");
    const accent = P(pal, 1, "#8fb6d6");
    const deep = P(pal, 3, "#1a222c");
    let g = "";
    for (let i = 0; i < 60; i++)
      g += `<circle cx="${r2(rng() * W)}" cy="${r2(rng() * H)}" r="${r2(rng() * 1.2)}" fill="#fff" opacity="${r2(rng() * 0.25)}"/>`;
    return svg(
      `<defs>` +
        `<linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${deep}"/></linearGradient>` +
        `<radialGradient id="cr" cx="50%" cy="78%" r="55%"><stop offset="0" stop-color="${accent}" stop-opacity=".55"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>` +
        `<radialGradient id="cv" cx="50%" cy="50%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".55"/></radialGradient>` +
        grain("gc", 0.06) +
        `</defs>` +
        `<rect width="${W}" height="${H}" fill="url(#cg)"/>` +
        `<rect width="${W}" height="${H}" fill="url(#cr)"/>` +
        g +
        `<ellipse cx="${W / 2}" cy="${H * 0.82}" rx="${W * 0.34}" ry="46" fill="${accent}" opacity=".25"/>` +
        `<rect width="${W}" height="${H}" fill="url(#cv)"/>` +
        `<rect width="${W}" height="${H}" filter="url(#gc)"/>` +
        `<text x="${W / 2}" y="${H * 0.34}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" letter-spacing="8" fill="#fff" opacity=".8">◦ ◦ ◦</text>` +
        frame(pal)
    );
  }

  /* ----------------------------------------------------------------- ASCII */
  function ascii(pal, rng) {
    const ground = P(pal, 0, "#ffffff");
    const accent = P(pal, 1, "#2b53d6");
    const chars = " .:-=+*#%@";
    let out = "";
    const cell = 20;
    const cols = Math.floor(W / cell),
      rows = Math.floor(H / cell);
    const cx = cols / 2,
      cy = rows / 2,
      rad = rows * 0.46;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const dx = (x - cx) / rad;
        const dy = (y - cy) / rad;
        const d = Math.sqrt(dx * dx + dy * dy);
        // globe: dense ring near edge, meridians
        let v = 1 - d;
        v += Math.sin(x * 0.6) * 0.12 * (d < 1 ? 1 : 0);
        if (d > 1) v = rng() < 0.05 ? 0.2 : 0;
        const idx = Math.max(0, Math.min(chars.length - 1, Math.floor(v * (chars.length - 1))));
        const ch = chars[idx];
        if (ch !== " ")
          out += `<text x="${x * cell + cell / 2}" y="${y * cell + cell * 0.8}" font-family="ui-monospace, monospace" font-size="17" text-anchor="middle" fill="${accent}" opacity="${0.35 + v * 0.6}">${ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : ch}</text>`;
      }
    }
    return svg(`<rect width="${W}" height="${H}" fill="${ground}"/>` + out + frame(pal));
  }

  /* ------------------------------------------------------------- CLASSICAL */
  function classical(pal, rng) {
    const ground = P(pal, 0, "#e7ded0");
    const dark = P(pal, 1, "#2a231c");
    const accent = P(pal, 2, "#a9603a");
    const mid = P(pal, 3, "#7d6b52");
    // cracks
    let cracks = "";
    for (let i = 0; i < 22; i++) {
      let x = 120 + rng() * (W - 240),
        y = 80 + rng() * (H - 160);
      let d = `M ${r2(x)} ${r2(y)}`;
      const seg = 3 + Math.floor(rng() * 4);
      for (let s = 0; s < seg; s++) {
        x += (rng() - 0.5) * 90;
        y += (rng() - 0.5) * 90;
        d += ` L ${r2(x)} ${r2(y)}`;
      }
      cracks += `<path d="${d}" fill="none" stroke="${dark}" stroke-width=".6" opacity=".22"/>`;
    }
    return svg(
      `<defs>` +
        `<radialGradient id="pl" cx="46%" cy="40%" r="60%"><stop offset="0" stop-color="${accent}" stop-opacity=".55"/><stop offset="1" stop-color="${dark}" stop-opacity=".85"/></radialGradient>` +
        grain("gk", 0.07, 0.5) +
        `</defs>` +
        `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        // canvas
        `<rect x="70" y="60" width="${W - 140}" height="${H - 120}" fill="url(#pl)"/>` +
        // figure silhouette
        `<g fill="${mid}" opacity=".6"><ellipse cx="${W / 2}" cy="${H * 0.46}" rx="82" ry="98"/><path d="M ${W / 2 - 150} ${H - 60} Q ${W / 2} ${H * 0.52} ${W / 2 + 150} ${H - 60} Z"/></g>` +
        cracks +
        `<rect x="70" y="60" width="${W - 140}" height="${H - 120}" fill="url(#gk)"/>` +
        // ornate double frame
        `<rect x="46" y="36" width="${W - 92}" height="${H - 72}" fill="none" stroke="${dark}" stroke-width="10" opacity=".85"/>` +
        `<rect x="64" y="54" width="${W - 128}" height="${H - 108}" fill="none" stroke="${accent}" stroke-width="2" opacity=".8"/>` +
        frame(pal)
    );
  }

  /* ----------------------------------------------------------------- GLITCH */
  function glitch(pal, rng) {
    const ground = P(pal, 0, "#0f0d10");
    const bone = P(pal, 1, "#e9e4da");
    const red = P(pal, 2, "#d23b4a");
    const blue = P(pal, 3, "#2f7fd0");
    // engraving-ish subject: vertical hatch forming an arch/bust
    let hatch = "";
    for (let x = W * 0.32; x < W * 0.68; x += 4) {
      const h = 260 - Math.abs(x - W / 2) * 0.9 + (rng() - 0.5) * 30;
      hatch += `<line x1="${r2(x)}" y1="${r2(H / 2 - h / 2)}" x2="${r2(x)}" y2="${r2(H / 2 + h / 2)}" stroke="${bone}" stroke-width="1" opacity="${0.4 + rng() * 0.4}"/>`;
    }
    // glitch slabs with rgb split
    let slabs = "";
    for (let i = 0; i < 7; i++) {
      const y = rng() * H;
      const h = 6 + rng() * 26;
      const off = (rng() - 0.5) * 70;
      slabs += `<g transform="translate(${r2(off)},0)"><rect x="0" y="${r2(y)}" width="${W}" height="${r2(h)}" fill="${rng() < 0.5 ? red : blue}" opacity=".5" style="mix-blend-mode:screen"/></g>`;
    }
    let scan = "";
    for (let sy = 0; sy < H; sy += 3)
      scan += `<line x1="0" y1="${sy}" x2="${W}" y2="${sy}" stroke="#000" stroke-width="1" opacity=".22"/>`;
    return svg(
      `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        `<g transform="translate(-3,0)" opacity=".7">${hatch}</g>` +
        `<g transform="translate(3,0)" opacity=".7">${hatch}</g>` +
        hatch +
        slabs +
        scan +
        `<text x="60" y="${H - 30}" font-family="ui-monospace, monospace" font-size="15" letter-spacing="3" fill="${red}">ERR // SIGNAL_LOST</text>` +
        frame(pal)
    );
  }

  /* --------------------------------------------------------------- WORDMARK */
  function wordmark(pal, title, rng) {
    const sky = P(pal, 0, "#bfe0f2");
    const deep = P(pal, 1, "#1c3b63");
    const sun = P(pal, 2, "#f2b53c");
    const wave = P(pal, 4, "#7fb2d9");
    const word = (title || "TYPE").toUpperCase().slice(0, 7);
    let waves = "";
    for (let i = 0; i < 4; i++) {
      const y = H * 0.72 + i * 22;
      let d = `M -20 ${r2(y)}`;
      for (let x = 0; x <= W + 40; x += 40)
        d += ` Q ${x + 20} ${r2(y - 12)} ${x + 40} ${r2(y)}`;
      waves += `<path d="${d}" fill="none" stroke="${wave}" stroke-width="3" opacity="${0.6 - i * 0.12}"/>`;
    }
    const fontSize = Math.min(210, (W - 120) / (word.length * 0.62));
    return svg(
      `<defs>` +
        `<linearGradient id="wk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="${sun}" stop-opacity=".55"/></linearGradient>` +
        grain("gw", 0.05) +
        `</defs>` +
        `<rect width="${W}" height="${H}" fill="#fbfaf5"/>` +
        // scene rectangle
        `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#wk)"/>` +
        `<circle cx="${W * 0.78}" cy="${H * 0.3}" r="70" fill="${sun}" opacity=".9"/>` +
        `<circle cx="${W * 0.2}" cy="${H * 0.26}" r="34" fill="#fff" opacity=".7"/>` +
        `<circle cx="${W * 0.26}" cy="${H * 0.24}" r="28" fill="#fff" opacity=".7"/>` +
        waves +
        // knockout: paper-colored letters would hide scene; instead paint scene INTO letters via big deep-colored text with slight transparency
        `<rect width="${W}" height="${H}" filter="url(#gw)"/>` +
        `<text x="${W / 2}" y="${H * 0.6}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="800" font-size="${r2(fontSize)}" letter-spacing="-4" fill="${deep}" opacity=".92">${word}</text>` +
        frame(pal)
    );
  }

  /* --------------------------------------------------------------- STORYBOOK */
  function storybook(pal, rng) {
    const ground = P(pal, 0, "#e7efe0");
    const green = P(pal, 1, "#33553f");
    const gold = P(pal, 2, "#e0a94a");
    const coral = P(pal, 3, "#c56b4a");
    const leaf = P(pal, 4, "#a9c39a");
    // layered hills
    let hills = "";
    const cols2 = [leaf, green];
    for (let i = 0; i < 2; i++) {
      const baseY = H * 0.62 + i * 60;
      let d = `M 0 ${H} L 0 ${r2(baseY)}`;
      for (let x = 0; x <= W; x += 60)
        d += ` Q ${x + 30} ${r2(baseY - 30 - rng() * 30)} ${x + 60} ${r2(baseY)}`;
      d += ` L ${W} ${H} Z`;
      hills += `<path d="${d}" fill="${cols2[i]}" opacity="${0.85 - i * 0.05}"/>`;
    }
    // sun + foliage dabs
    let dabs = "";
    for (let i = 0; i < 30; i++)
      dabs += `<circle cx="${r2(rng() * W)}" cy="${r2(H * 0.55 + rng() * H * 0.4)}" r="${r2(4 + rng() * 10)}" fill="${rng() < 0.3 ? gold : leaf}" opacity=".5"/>`;
    return svg(
      `<defs>` +
        `<linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf7ec"/><stop offset="1" stop-color="${ground}"/></linearGradient>` +
        grain("gs", 0.05) +
        `</defs>` +
        `<rect width="${W}" height="${H}" fill="url(#sb)"/>` +
        `<circle cx="${W * 0.74}" cy="${H * 0.28}" r="58" fill="${gold}" opacity=".9"/>` +
        hills +
        dabs +
        // a little tree
        `<rect x="${W * 0.3 - 6}" y="${H * 0.5}" width="12" height="${H * 0.2}" fill="${coral}" opacity=".8"/>` +
        `<circle cx="${W * 0.3}" cy="${H * 0.48}" r="46" fill="${green}"/>` +
        `<circle cx="${W * 0.3 - 30}" cy="${H * 0.52}" r="32" fill="${leaf}"/>` +
        `<rect width="${W}" height="${H}" filter="url(#gs)"/>` +
        frame(pal)
    );
  }

  /* ------------------------------------------------------------------ VOXEL */
  function voxel(pal, rng) {
    const ground = P(pal, 0, "#ffffff");
    const blue = P(pal, 1, "#5b7a99");
    const navy = P(pal, 2, "#2f3e57");
    const coral = P(pal, 3, "#d4694f");
    const sage = P(pal, 4, "#8ba888");

    const s = 34; // cube edge
    const originX = W / 2;
    const originY = H * 0.34;

    // iso projection
    const iso = (x, y, z) => [
      originX + (x - y) * s * 0.92,
      originY + (x + y) * s * 0.5 - z * s * 0.8,
    ];

    // small heightmap: a ridge
    const N = 7;
    const height = [];
    for (let x = 0; x < N; x++) {
      height[x] = [];
      for (let y = 0; y < N; y++) {
        const dx = x - N / 2,
          dy = y - N / 2;
        const ridge = Math.max(0, 3.4 - Math.sqrt(dx * dx + dy * dy) * 0.9);
        height[x][y] = Math.max(1, Math.round(ridge + rng() * 0.8));
      }
    }

    function cube(x, y, z, topCol, leftCol, rightCol) {
      const t = iso(x, y, z + 1);
      const tR = iso(x + 1, y, z + 1);
      const tB = iso(x + 1, y + 1, z + 1);
      const tL = iso(x, y + 1, z + 1);
      const bR = iso(x + 1, y, z);
      const bB = iso(x + 1, y + 1, z);
      const bL = iso(x, y + 1, z);
      const top = `<polygon points="${t[0]},${t[1]} ${tR[0]},${tR[1]} ${tB[0]},${tB[1]} ${tL[0]},${tL[1]}" fill="${topCol}"/>`;
      const left = `<polygon points="${tL[0]},${tL[1]} ${tB[0]},${tB[1]} ${bB[0]},${bB[1]} ${bL[0]},${bL[1]}" fill="${leftCol}"/>`;
      const right = `<polygon points="${tB[0]},${tB[1]} ${tR[0]},${tR[1]} ${bR[0]},${bR[1]} ${bB[0]},${bB[1]}" fill="${rightCol}"/>`;
      return top + left + right;
    }

    function shade(hex, f) {
      const c = hex.replace("#", "");
      const n = parseInt(c.length === 3 ? c.replace(/(.)/g, "$1$1") : c, 16);
      let r = (n >> 16) & 255,
        g = (n >> 8) & 255,
        b = n & 255;
      r = Math.round(Math.max(0, Math.min(255, r * f)));
      g = Math.round(Math.max(0, Math.min(255, g * f)));
      b = Math.round(Math.max(0, Math.min(255, b * f)));
      return `rgb(${r},${g},${b})`;
    }

    let cubes = "";
    // back-to-front so painter's algorithm works
    for (let x = 0; x < N; x++) {
      for (let y = 0; y < N; y++) {
        const h = height[x][y];
        for (let z = 0; z < h; z++) {
          let base;
          if (z === h - 1 && h >= 3) base = "#ffffff"; // snow cap
          else if (z === 0) base = sage; // grassy base
          else if ((x + y + z) % 5 === 0) base = coral; // accent patches
          else base = blue;
          cubes += cube(
            x,
            y,
            z,
            shade(base, 1.0),
            shade(base === "#ffffff" ? blue : base, 0.72),
            shade(base === "#ffffff" ? navy : base, 0.55)
          );
        }
      }
    }
    // contact shadow
    const c0 = iso(0, 0, 0),
      cN = iso(N, N, 0);
    return svg(
      `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        `<ellipse cx="${originX}" cy="${(c0[1] + cN[1]) / 2 + 40}" rx="${N * s * 0.95}" ry="${N * s * 0.28}" fill="${navy}" opacity=".08"/>` +
        cubes +
        frame(pal)
    );
  }

  /* ---------------------------------------------------------------- COLLAGE */
  function collage(pal, rng) {
    const ground = P(pal, 0, "#eee7d7");
    const dark = P(pal, 1, "#3a3226");
    const accent = P(pal, 2, "#b8642f");
    const mid = P(pal, 3, "#7d7461");
    let pieces = "";
    for (let i = 0; i < 5; i++) {
      const w = 220 + rng() * 240;
      const h = 150 + rng() * 180;
      const x = rng() * (W - w);
      const y = rng() * (H - h);
      const rot = (rng() - 0.5) * 16;
      const fill = i % 2 ? mid : dark;
      pieces += `<g transform="translate(${r2(x)},${r2(y)}) rotate(${r2(rot)} ${r2(w / 2)} ${r2(h / 2)})">
        <rect width="${r2(w)}" height="${r2(h)}" fill="${ground}" stroke="${dark}" stroke-width="1" opacity=".96"/>
        <rect x="8" y="8" width="${r2(w - 16)}" height="${r2(h - 16)}" fill="${fill}" opacity=".55"/>
        <text x="16" y="${r2(h - 14)}" font-family="ui-monospace, monospace" font-size="13" fill="${accent}">No.${10 + i}</text>
      </g>`;
    }
    return svg(
      `<defs>${grain("gco", 0.06, 0.7)}</defs>` +
        `<rect width="${W}" height="${H}" fill="${ground}"/>` +
        pieces +
        `<rect width="${W}" height="${H}" filter="url(#gco)"/>` +
        frame(pal)
    );
  }

  const GENERATORS = {
    halftone,
    data: dataPoster,
    contour,
    dither,
    terminal,
    riso,
    cinematic,
    ascii,
    classical,
    glitch,
    wordmark: (pal, rng, item) => wordmark(pal, item.title, rng),
    storybook,
    voxel,
    collage,
  };

  function render(item) {
    const rng = makeRng(item.id || item.title || "seed");
    const gen = GENERATORS[item.poster] || cinematic;
    // wordmark needs the title
    if (item.poster === "wordmark") return wordmark(item.palette, item.title, rng);
    return gen(item.palette, rng, item);
  }

  window.Posters = { render };
})();
