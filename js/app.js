/* =============================================================================
   INSPIRATION LIBRARY — APP
   Renders the filter bar + card grid, opens the detail modal, and handles the
   two copy actions (Brief / Image Prompt). No framework, no build step.
   ========================================================================== */

(function () {
  const { CATEGORIES, ITEMS } = window.LIBRARY;
  const catById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  const $ = (sel, el = document) => el.querySelector(sel);
  const el = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const escapeHtml = (s = "") =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------------------------------------------------------- state */
  let activeFilter = "all"; // "all" | "reference" | category id

  const isVisible = (item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "reference") return !!item.reference;
    return item.category === activeFilter;
  };
  const countFor = (filter) => {
    if (filter === "all") return ITEMS.length;
    if (filter === "reference") return ITEMS.filter((i) => i.reference).length;
    return ITEMS.filter((i) => i.category === filter).length;
  };

  /* --------------------------------------------------------------- thumbs */
  function thumbMarkup(item) {
    if (item.image) {
      return `<img class="thumb-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />`;
    }
    return `<div class="thumb-poster">${window.Posters.render(item)}</div>`;
  }

  /* ----------------------------------------------------------- filter bar */
  function renderFilters() {
    const bar = $("#filters");
    bar.innerHTML = "";
    const total = ITEMS.length;

    const chips = [{ id: "all", label: "All", accent: "var(--ink)" }, ...CATEGORIES];
    chips.forEach((c) => {
      const active = activeFilter === c.id;
      const chip = el(
        `<button class="chip${active ? " is-active" : ""}" data-filter="${c.id}" style="--chip:${c.accent || "var(--ink)"}">
           ${c.id !== "all" ? '<span class="chip-dot"></span>' : ""}
           <span class="chip-label">${escapeHtml(c.label)}</span>
           <span class="chip-count">${countFor(c.id)}</span>
         </button>`
      );
      bar.appendChild(chip);
    });

    // ✦ Reference styles — a cross-cutting collection
    const ref = el(
      `<button class="chip chip-ref${activeFilter === "reference" ? " is-active" : ""}" data-filter="reference">
         <span class="chip-star">✦</span>
         <span class="chip-label">Reference Styles</span>
         <span class="chip-count">${countFor("reference")}</span>
       </button>`
    );
    bar.appendChild(ref);

    $("#lib-total").textContent = total;
  }

  /* ------------------------------------------------------------- the grid */
  function renderGrid() {
    const grid = $("#grid");
    const items = ITEMS.filter(isVisible);
    const total = ITEMS.length;
    grid.innerHTML = "";

    if (!items.length) {
      grid.appendChild(el(`<p class="empty">Nothing here yet — add an entry to <code>js/data.js</code>.</p>`));
      return;
    }

    items.forEach((item) => {
      const cat = catById[item.category] || { label: "—", accent: "var(--ink)" };
      const tagsShown = item.tags.slice(0, 3);
      const extra = item.tags.length - tagsShown.length;
      const card = el(
        `<article class="card" data-id="${item.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(item.title)}">
           <div class="card-thumb">${thumbMarkup(item)}</div>
           <div class="card-body">
             <div class="card-head">
               <h3 class="card-title">${escapeHtml(item.title)}</h3>
               <span class="card-descriptor">${escapeHtml(item.descriptor)}</span>
             </div>
             <div class="card-tags">
               ${tagsShown.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
               ${extra > 0 ? `<span class="tag tag-more">+${extra}</span>` : ""}
             </div>
             <div class="card-foot">
               <span class="card-cat"><span class="cat-dot" style="background:${cat.accent}"></span>${escapeHtml(cat.label)}</span>
               <span class="card-index">${String(item.index).padStart(2, "0")} / ${total}</span>
             </div>
           </div>
         </article>`
      );
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------- the modal */
  const modal = $("#modal");
  let lastFocused = null;

  function highlightSubject(prompt) {
    // Emphasise the leading [SUBJECT: ...] bracket, keep the rest plain.
    const m = prompt.match(/^(\[SUBJECT:[^\]]*\])([\s\S]*)$/);
    if (!m) return escapeHtml(prompt);
    return `<span class="subject">${escapeHtml(m[1])}</span>${escapeHtml(m[2])}`;
  }

  function openModal(id) {
    const item = ITEMS.find((i) => i.id === id);
    if (!item) return;
    const cat = catById[item.category] || { label: "—", accent: "var(--ink)" };
    lastFocused = document.activeElement;

    const recipe = `IMAGE RECIPE — FILL [SUBJECT], send to Higgsfield ${item.tool?.name || "get_image"} # ${item.tool?.n ?? item.index}`;

    modal.querySelector(".modal-card").innerHTML = `
      <div class="modal-hero">${thumbMarkup(item)}</div>
      <div class="modal-scroll">
        <div class="modal-head">
          <div>
            <h2 class="modal-title">${escapeHtml(item.title)}</h2>
            <p class="modal-cat"><span class="cat-dot" style="background:${cat.accent}"></span>${escapeHtml(cat.label)}${item.reference ? ' · <span class="ref-flag">✦ reference</span>' : ""}</p>
          </div>
          <span class="modal-descriptor">${escapeHtml(item.descriptor)}</span>
        </div>

        <p class="modal-desc">${escapeHtml(item.description)}</p>

        <div class="modal-tags">
          ${item.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>

        <p class="recipe-label">${escapeHtml(recipe)}</p>
        <pre class="recipe-box">${highlightSubject(item.imagePrompt)}</pre>
      </div>

      <div class="modal-actions">
        <button class="btn btn-brief" data-copy="brief">Copy Brief</button>
        <button class="btn btn-image" data-copy="image">Copy Image Prompt</button>
        <button class="btn btn-close" data-close>Close</button>
      </div>`;

    modal.dataset.id = id;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".btn-image").focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  }

  async function copy(text, btn) {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      // Fallback for file:// / insecure contexts where the Clipboard API is blocked.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch (_) {}
      document.body.removeChild(ta);
    }
    const label = btn.textContent;
    btn.textContent = ok ? "Copied ✓" : "Press ⌘/Ctrl+C";
    btn.classList.add("is-copied");
    setTimeout(() => {
      btn.textContent = label;
      btn.classList.remove("is-copied");
    }, 1400);
  }

  /* ------------------------------------------------------------- wiring */
  function applyHash() {
    const raw = (location.hash || "#all").slice(1).toLowerCase();
    const valid =
      raw === "all" || raw === "reference" || CATEGORIES.some((c) => c.id === raw);
    activeFilter = valid ? raw : "all";
    renderFilters();
    renderGrid();
  }

  function init() {
    // filter clicks -> update hash (keeps localhost/#category shareable)
    $("#filters").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      location.hash = chip.dataset.filter;
    });

    // card open (click + keyboard)
    $("#grid").addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (card) openModal(card.dataset.id);
    });
    $("#grid").addEventListener("keydown", (e) => {
      const card = e.target.closest(".card");
      if (card && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    });

    // modal interactions
    modal.addEventListener("click", (e) => {
      if (e.target.dataset.close !== undefined || e.target === modal) return closeModal();
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        const item = ITEMS.find((i) => i.id === modal.dataset.id);
        if (!item) return;
        copy(copyBtn.dataset.copy === "brief" ? item.brief : item.imagePrompt, copyBtn);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });

    window.addEventListener("hashchange", applyHash);
    applyHash();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
