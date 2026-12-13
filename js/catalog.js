/* ==========================================================================
   VARIOLINE INTERCOOL — catalog.js
   Hero Slider + Showcase Switcher, Homepage Product Categories & Flagships,
   and Complete 88-Model Catalog Filter Engine
   ========================================================================== */

(function () {
  "use strict";

  const PRODUCTS = window.VARIOLINE_PRODUCTS || [];
  const CATEGORIES = window.VARIOLINE_CATEGORIES || [];

  function escapeHtml(s) {
    return window.VariolineApp ? window.VariolineApp.escapeHtml(s) : String(s ?? "");
  }

  function renderVisual(p) {
    return window.VariolineApp ? window.VariolineApp.renderProductVisual(p) : "";
  }

  function isEcoRefrigerant(ref) {
    return /r-?290|r-?600a/i.test(ref || "");
  }

  function renderProductCard(p) {
    const compareIds = window.VariolineApp ? window.VariolineApp.getCompareIds() : [];
    const isComparing = compareIds.includes(p.id);
    const eco = isEcoRefrigerant(p.refrigerant);

    return `
      <article class="product-card">
        <div class="product-card__media">
          <div class="product-card__badges">
            <span class="badge-pill">${escapeHtml(p.segment)}</span>
            ${p.refrigerant ? `<span class="badge-pill ${eco ? "badge-pill--eco" : "badge-pill--blue"}">${escapeHtml(p.refrigerant)}</span>` : ""}
          </div>
          ${renderVisual(p)}
        </div>

        <div class="product-card__body">
          <span class="product-card__cat">${escapeHtml(p.categoryName)}</span>
          <h3 class="product-card__title">${escapeHtml(p.name)}</h3>

          <div class="product-card__specs">
            <div>
              <div class="mini-spec__k">Capacity</div>
              <div class="mini-spec__v">${escapeHtml(p.volume || "Standard")}</div>
            </div>
            <div>
              <div class="mini-spec__k">Temp Range</div>
              <div class="mini-spec__v">${escapeHtml(p.temperature || "Controlled")}</div>
            </div>
            <div style="grid-column:1/-1;">
              <div class="mini-spec__k">Dimensions (WxDxH mm)</div>
              <div class="mini-spec__v">${escapeHtml(p.dimensions || "See datasheet")}</div>
            </div>
          </div>

          <div class="product-card__actions">
            <button type="button" class="btn btn--secondary btn--xs" data-spec-open="${p.id}">Spec Sheet</button>
            <button type="button" class="btn btn--ghost btn--xs ${isComparing ? "is-active" : ""}" data-compare-add="${p.id}">${isComparing ? "✓ Added" : "Compare"}</button>
            <button type="button" class="btn btn--primary btn--xs" data-rfq-add="${p.id}">+ RFQ</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- Hero Slider & Featured Showcase Switcher (index.html) ---------- */
  function initHero() {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".slider-dot");
    if (slides.length) {
      let currentSlide = 0;
      const showSlide = (idx) => {
        currentSlide = (idx + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
        dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
      };
      dots.forEach((d, i) => d.addEventListener("click", () => showSlide(i)));
      setInterval(() => showSlide(currentSlide + 1), 6500);
    }

    const stageImg = document.getElementById("heroStageImg");
    if (!stageImg) return;
    const featuredSlugs = ["svc-1000sy", "ppg-26f", "hmc-2400", "3df-618"];
    const stageModels = featuredSlugs.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(Boolean);
    if (!stageModels.length) return;

    const tagEl = document.getElementById("heroStageTag");
    const tempEl = document.getElementById("heroStageTemp");
    const volEl = document.getElementById("heroStageVol");
    const refEl = document.getElementById("heroStageRef");
    const dimEl = document.getElementById("heroStageDim");
    const specBtn = document.getElementById("heroStageSpecBtn");
    const rfqBtn = document.getElementById("heroStageRfqBtn");
    const tabsWrap = document.getElementById("heroStageTabs");

    function selectModel(idx) {
      const m = stageModels[idx];
      if (!m) return;
      stageImg.style.opacity = "0";
      setTimeout(() => {
        stageImg.src = m.image;
        stageImg.alt = m.name;
        stageImg.style.opacity = "1";
      }, 120);
      if (tagEl) tagEl.textContent = `${m.name} · ${m.categoryName}`;
      if (tempEl) tempEl.textContent = m.temperature || "Controlled";
      if (volEl) volEl.textContent = m.volume || "Commercial";
      if (refEl) refEl.textContent = m.refrigerant || "Eco-Cool";
      if (dimEl) dimEl.textContent = m.dimensions || "Standard";
      if (specBtn) specBtn.setAttribute("data-spec-open", m.id);
      if (rfqBtn) rfqBtn.setAttribute("data-rfq-add", m.id);
      tabsWrap?.querySelectorAll(".stage-tab").forEach((b, i) => b.classList.toggle("is-active", i === idx));
    }

    if (tabsWrap) {
      tabsWrap.innerHTML = stageModels
        .map((m, i) => `<button type="button" class="stage-tab ${i === 0 ? "is-active" : ""}" data-stage-idx="${i}">${escapeHtml(m.name)}</button>`)
        .join("");
      tabsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-stage-idx]");
        if (btn) selectModel(Number(btn.getAttribute("data-stage-idx")));
      });
    }
    selectModel(0);
  }

  /* ---------- Homepage Category Segment Tabs (All / Commercial / Household) ---------- */
  function initHomeCategories() {
    const grid = document.getElementById("homeCategoryGrid");
    const tabs = document.getElementById("homeCategoryTabs");
    if (!grid || !tabs) return;

    const categoryCards = [
      { slug: "counter-tops", name: "Counter Tops", count: 3, seg: "commercial", img: "images/products/ctc-050.png" },
      { slug: "back-bar-coolers", name: "Back Bar Coolers", count: 5, seg: "commercial", img: "images/products/ucc-200s.png" },
      { slug: "coolers", name: "Coolers", count: 21, seg: "commercial", img: "images/products/svc-1000sy.jpg" },
      { slug: "conservators", name: "Conservators", count: 16, seg: "commercial", img: "images/products/ppg-26f.jpg" },
      { slug: "meat-chillers", name: "Meat Chillers", count: 4, seg: "commercial", img: "images/products/hmc-2400.png" },
      { slug: "milk-chillers", name: "Milk Chillers", count: 2, seg: "commercial", img: "images/products/mlk-500-hp.png" },
      { slug: "food-services", name: "Food Services", count: 18, seg: "commercial", img: "images/products/sbf-1500.png" },
      { slug: "miscellaneous", name: "Miscellaneous", count: 4, seg: "commercial", img: "images/products/vdo-13.png" },
      { slug: "refrigerators", name: "Refrigerators", count: 2, seg: "household", img: "images/products/hc-689wen.jpg" },
      { slug: "chest-freezers", name: "Chest Freezers", count: 10, seg: "household", img: "images/products/3df-618.png" },
      { slug: "water-dispenser", name: "Water Dispenser", count: 3, seg: "household", img: "images/products/trb30d.png" },
    ];

    function renderCats(segFilter = "all") {
      const items = segFilter === "all" ? categoryCards : categoryCards.filter((c) => c.seg === segFilter);
      grid.innerHTML = items
        .map(
          (c) => `
        <a href="products.html?cat=${encodeURIComponent(c.slug)}" class="cat-card">
          <div class="cat-card__img">
            <img src="${c.img}" alt="${escapeHtml(c.name)}" loading="lazy">
          </div>
          <div class="cat-card__body">
            <div>
              <span class="cat-card__seg">${escapeHtml(c.seg)}</span>
              <div class="cat-card__title">${escapeHtml(c.name)}</div>
            </div>
            <span class="cat-card__count">${c.count}</span>
          </div>
        </a>`
        )
        .join("");
    }

    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-home-seg]");
      if (!btn) return;
      tabs.querySelectorAll("[data-home-seg]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderCats(btn.getAttribute("data-home-seg"));
    });

    renderCats("all");
  }

  function initHomeFeatured() {
    const grid = document.getElementById("homeFeaturedGrid");
    if (!grid) return;
    const picks = ["svc-1000sy", "ppg-26f", "hmc-2400", "ucc-300s", "ctc-050", "mlk-500-hp", "sbf-1800", "3df-618"];
    const items = picks.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean);
    grid.innerHTML = items.map(renderProductCard).join("");
  }

  /* ---------- Full 88-Model Catalog (products.html) ---------- */
  function initFullCatalog() {
    const host = document.getElementById("catalogResultsHost");
    if (!host) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      seg: params.get("seg") || "all",
      cat: params.get("cat") || "all",
      ref: "all",
      q: params.get("q") || "",
      sort: "featured",
      view: "grid",
    };

    const searchInput = document.getElementById("catalogSearch");
    const segPills = document.getElementById("segmentPills");
    const catPills = document.getElementById("categoryPills");
    const refSelect = document.getElementById("refrigerantFilter");
    const sortSelect = document.getElementById("catalogSort");
    const countLabel = document.getElementById("catalogCountLabel");
    const viewGridBtn = document.getElementById("viewGridBtn");
    const viewTableBtn = document.getElementById("viewTableBtn");

    if (searchInput && state.q) searchInput.value = state.q;

    const subCats = CATEGORIES.filter((c) => c.parent !== 0 && c.count > 0).sort((a, b) => b.count - a.count);
    if (catPills) {
      catPills.innerHTML =
        `<button type="button" class="filter-pill ${state.cat === "all" ? "is-active" : ""}" data-cat="all">All Categories (${PRODUCTS.length})</button>` +
        subCats
          .map(
            (c) =>
              `<button type="button" class="filter-pill ${state.cat === c.slug ? "is-active" : ""}" data-cat="${escapeHtml(c.slug)}">${escapeHtml(c.name)} (${c.count})</button>`
          )
          .join("");
    }

    function applyFiltersAndRender() {
      const q = state.q.trim().toLowerCase();
      let filtered = PRODUCTS.filter((p) => {
        if (state.seg !== "all" && p.segment !== state.seg) return false;
        if (state.cat !== "all" && p.category !== state.cat) return false;
        if (state.ref !== "all") {
          const r = (p.refrigerant || "").toLowerCase();
          if (state.ref === "eco" && !/r-?290|r-?600a/i.test(r)) return false;
          if (state.ref === "r134a" && !/134a/i.test(r)) return false;
          if (state.ref === "r404a" && !/404a/i.test(r)) return false;
        }
        if (q) {
          const blob = `${p.name} ${p.categoryName} ${p.segment} ${p.volume} ${p.temperature} ${p.refrigerant} ${p.dimensions}`.toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      });

      if (state.sort === "az") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      else if (state.sort === "za") filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
      else if (state.sort === "cap-desc") {
        const parseNum = (v) => { const m = String(v || "").match(/[\d.]+/); return m ? parseFloat(m[0]) : 0; };
        filtered = [...filtered].sort((a, b) => parseNum(b.volume) - parseNum(a.volume));
      }

      if (countLabel) countLabel.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} models`;

      if (!filtered.length) {
        host.innerHTML = `<div class="wp-card" style="text-align:center;padding:42px 24px;"><h3 class="heading-md" style="margin-bottom:8px;">No matching products found</h3><p style="color:var(--text-body);margin-bottom:18px;">Reset your filters to inspect all 88 Varioline Intercool models.</p><button type="button" class="btn btn--primary btn--sm" id="resetCatalogFilters">Reset Filters</button></div>`;
        return;
      }

      if (state.view === "table") {
        host.innerHTML = `
          <div class="spec-table-wrap">
            <table class="spec-table">
              <thead>
                <tr><th>Model</th><th>Category</th><th>Capacity</th><th>Operating Temp</th><th>Dimensions (mm)</th><th>Refrigerant</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${filtered.map((p) => `
                  <tr>
                    <td><strong>${escapeHtml(p.name)}</strong></td>
                    <td>${escapeHtml(p.categoryName)} (${escapeHtml(p.segment)})</td>
                    <td>${escapeHtml(p.volume || "—")}</td>
                    <td>${escapeHtml(p.temperature || "—")}</td>
                    <td class="mono" style="font-size:0.8rem;">${escapeHtml(p.dimensions || "—")}</td>
                    <td>${escapeHtml(p.refrigerant || "—")}</td>
                    <td>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="btn btn--secondary btn--xs" data-spec-open="${p.id}">Specs</button>
                        <button type="button" class="btn btn--primary btn--xs" data-rfq-add="${p.id}">+ RFQ</button>
                      </div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`;
      } else {
        host.innerHTML = `<div class="products-grid">${filtered.map(renderProductCard).join("")}</div>`;
      }
    }

    segPills?.querySelectorAll("[data-seg]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-seg") === state.seg);
      btn.addEventListener("click", () => {
        state.seg = btn.getAttribute("data-seg");
        segPills.querySelectorAll("[data-seg]").forEach((b) => b.classList.toggle("is-active", b === btn));
        applyFiltersAndRender();
      });
    });

    catPills?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.cat = btn.getAttribute("data-cat");
      catPills.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
      applyFiltersAndRender();
    });

    searchInput?.addEventListener("input", () => { state.q = searchInput.value; applyFiltersAndRender(); });
    refSelect?.addEventListener("change", () => { state.ref = refSelect.value; applyFiltersAndRender(); });
    sortSelect?.addEventListener("change", () => { state.sort = sortSelect.value; applyFiltersAndRender(); });
    viewGridBtn?.addEventListener("click", () => { state.view = "grid"; viewGridBtn.classList.add("is-active"); viewTableBtn?.classList.remove("is-active"); applyFiltersAndRender(); });
    viewTableBtn?.addEventListener("click", () => { state.view = "table"; viewTableBtn.classList.add("is-active"); viewGridBtn?.classList.remove("is-active"); applyFiltersAndRender(); });

    host.addEventListener("click", (e) => {
      if (e.target.closest("#resetCatalogFilters")) {
        state.seg = "all"; state.cat = "all"; state.ref = "all"; state.q = "";
        if (searchInput) searchInput.value = "";
        if (refSelect) refSelect.value = "all";
        segPills?.querySelectorAll("[data-seg]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-seg") === "all"));
        catPills?.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-cat") === "all"));
        applyFiltersAndRender();
      }
    });

    applyFiltersAndRender();

    const openModel = params.get("model");
    if (openModel && window.VariolineApp) {
      setTimeout(() => window.VariolineApp.openSpecModal(openModel), 120);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHero();
    initHomeCategories();
    initHomeFeatured();
    initFullCatalog();
  });
})();
