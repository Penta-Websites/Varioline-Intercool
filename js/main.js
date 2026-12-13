/* ==========================================================================
   VARIOLINE INTERCOOL — main.js
   WordPress Corporate Header, Mega Menu, Footer, Search, Spec Sheet,
   Side-by-Side Comparison & RFQ Quote Cart
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_RFQ = "varioline_rfq_cart";
  const STORAGE_COMPARE = "varioline_compare_ids";

  const PRODUCTS = window.VARIOLINE_PRODUCTS || [];
  const CATEGORIES = window.VARIOLINE_CATEGORIES || [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    let wrap = $(".toast-container");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-container";
      wrap.setAttribute("aria-live", "polite");
      document.body.appendChild(wrap);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    wrap.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 220ms ease";
      setTimeout(() => toast.remove(), 240);
    }, 2800);
  }

  function productBlueprintSvg(name, category) {
    return `
      <svg viewBox="0 0 240 200" width="180" height="150" aria-hidden="true">
        <rect x="28" y="18" width="184" height="164" rx="10" fill="#e8f3fc" stroke="#0d5ca2" stroke-width="1.8" stroke-dasharray="5 4"/>
        <rect x="46" y="34" width="148" height="110" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
        <line x1="46" y1="70" x2="194" y2="70" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="46" y1="106" x2="194" y2="106" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="120" y="166" text-anchor="middle" fill="#0a2540" font-family="Poppins, sans-serif" font-size="13" font-weight="700">${escapeHtml(name)}</text>
        <text x="120" y="180" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="9">${escapeHtml(category)}</text>
      </svg>`;
  }

  function renderProductVisual(product, extraClass = "") {
    if (product.image) {
      return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} — ${escapeHtml(product.categoryName)}" loading="lazy" class="${extraClass}">`;
    }
    return productBlueprintSvg(product.name, product.categoryName);
  }

  function getActivePage() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function buildHeader() {
    const host = $("#site-header-mount");
    if (!host) return;
    const active = getActivePage();

    const commCats = CATEGORIES.filter((c) => c.parent === 32);
    const houseCats = CATEGORIES.filter((c) => c.parent === 34);
    const isAct = (href) => (active === href ? "is-active" : "");

    host.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>

      <!-- Top Corporate Utility Bar -->
      <div class="top-utility-bar">
        <div class="container top-utility-inner">
          <div class="top-utility-group">
            <a href="tel:+924235978245" class="top-utility-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>Head Office: +92-42-35978245</span>
            </a>
            <a href="tel:+923115499999" class="top-utility-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              <span>Sales &amp; Service Helpline: +92-311-54-99-999</span>
            </a>
            <a href="mailto:info@variolineintercool.com" class="top-utility-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>info@variolineintercool.com</span>
            </a>
          </div>

          <div class="top-utility-group">
            <span class="top-utility-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>3-KM Kahna Kacha Road, Lahore, Pakistan</span>
            </span>
            <div class="top-social-links">
              <a href="https://www.facebook.com/variolineintercool" target="_blank" rel="noopener" class="top-social-link" aria-label="Varioline Intercool Facebook">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/varioline-intercool-pakistan-pvt-ltd./" target="_blank" rel="noopener" class="top-social-link" aria-label="Varioline Intercool LinkedIn">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Sticky White WordPress Navigation Bar -->
      <header class="site-header" id="siteHeader">
        <div class="container navbar-inner">
          <a href="index.html" class="brand-logo" aria-label="Varioline Intercool Home">
            <img src="images/varioline-logo.png" alt="Varioline Intercool">
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="index.html" class="nav-link ${isAct("index.html")}">Home</a>
            <a href="about.html" class="nav-link ${isAct("about.html")}">About Us</a>
            <a href="sustainability.html" class="nav-link ${isAct("sustainability.html")}">Sustainability</a>
            <div class="nav-item">
              <a href="products.html" class="nav-link ${isAct("products.html")}">
                Products
                <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
              </a>
              <div class="mega-menu" role="menu">
                <div class="mega-menu__grid">
                  <div>
                    <div class="mega-menu__title">Commercial (73)</div>
                    <div class="mega-menu__list">
                      ${commCats.map((c) => `<a href="products.html?cat=${encodeURIComponent(c.slug)}" class="mega-menu__link"><span>${escapeHtml(c.name)}</span><span class="mega-menu__count">(${c.count})</span></a>`).join("")}
                    </div>
                  </div>
                  <div>
                    <div class="mega-menu__title">Household (15)</div>
                    <div class="mega-menu__list mega-menu__list--single">
                      ${houseCats.map((c) => `<a href="products.html?cat=${encodeURIComponent(c.slug)}" class="mega-menu__link"><span>${escapeHtml(c.name)}</span><span class="mega-menu__count">(${c.count})</span></a>`).join("")}
                    </div>
                  </div>
                </div>
                <div class="mega-menu__footer">
                  <span>Browse all 88 models &amp; technical datasheets</span>
                  <a href="products.html" class="btn btn--primary btn--xs">All Products →</a>
                </div>
              </div>
            </div>
            <a href="services.html" class="nav-link ${isAct("services.html")}">Services</a>
            <a href="clients.html" class="nav-link ${isAct("clients.html")}">Clients</a>
            <a href="suppliers.html" class="nav-link ${isAct("suppliers.html")}">Suppliers</a>
            <a href="careers.html" class="nav-link ${isAct("careers.html")}">Careers</a>
            <a href="contact.html" class="nav-link ${isAct("contact.html")}">Contact Us</a>
          </nav>

          <div class="nav-actions">
            <button type="button" class="icon-btn" data-cmd-open aria-label="Search models and pages" title="Search Products">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>

            <button type="button" class="icon-btn" data-rfq-open aria-label="Open Request for Quote list" title="RFQ Quote List">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span class="cart-badge" id="rfqCartCount" data-count="0">0</span>
            </button>

            <a href="contact.html" class="btn btn--primary btn--sm nav-cta-desktop">Get a Quote</a>

            <button type="button" class="icon-btn mobile-toggle" data-drawer-open aria-label="Open menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer__backdrop" data-drawer-close></div>
        <div class="mobile-drawer__panel">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <img src="images/varioline-logo.png" alt="Varioline Intercool" style="height:34px;">
              <button type="button" class="icon-btn" data-drawer-close aria-label="Close menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            <nav class="mobile-drawer__links" aria-label="Mobile Navigation">
              <a href="index.html" class="mobile-drawer__link ${isAct("index.html")}">Home</a>
              <a href="about.html" class="mobile-drawer__link ${isAct("about.html")}">About Us</a>
              <a href="sustainability.html" class="mobile-drawer__link ${isAct("sustainability.html")}">Sustainability</a>
              <a href="products.html" class="mobile-drawer__link ${isAct("products.html")}">All Products (88)</a>
              <a href="products.html?seg=commercial" class="mobile-drawer__link">Commercial (73)</a>
              <a href="products.html?seg=household" class="mobile-drawer__link">Household (15)</a>
              <a href="services.html" class="mobile-drawer__link ${isAct("services.html")}">Services</a>
              <a href="clients.html" class="mobile-drawer__link ${isAct("clients.html")}">Clients</a>
              <a href="suppliers.html" class="mobile-drawer__link ${isAct("suppliers.html")}">Suppliers</a>
              <a href="careers.html" class="mobile-drawer__link ${isAct("careers.html")}">Careers</a>
              <a href="contact.html" class="mobile-drawer__link ${isAct("contact.html")}">Contact Us</a>
            </nav>
          </div>
          <div style="padding-top:16px;border-top:1px solid var(--border-light);display:flex;flex-direction:column;gap:10px;">
            <div style="font-size:0.84rem;color:var(--text-body);">Helpline: <strong>+92-311-54-99-999</strong></div>
            <a href="contact.html" class="btn btn--primary">Get a Quote</a>
          </div>
        </div>
      </div>
    `;
  }

  function buildFooter() {
    const host = $("#site-footer-mount");
    if (!host) return;
    host.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="background:#ffffff;display:inline-block;padding:8px 14px;border-radius:var(--radius-sm);margin-bottom:16px;">
                <img src="images/varioline-logo.png" alt="Varioline Intercool" style="height:36px;">
              </div>
              <p style="font-size:0.9rem;line-height:1.7;margin-bottom:16px;">
                Varioline Intercool offers a complete range of refrigeration solutions for the food and beverage industry globally, combining German partner engineering with energy-efficient manufacturing since 1995.
              </p>
              <p style="font-size:0.85rem;color:#94a3b8;">
                <strong>Helpline:</strong> <a href="tel:+923115499999" style="color:#60b8ff;">+92-311-54-99-999</a>
              </p>
            </div>

            <div>
              <div class="footer-title">Commercial</div>
              <ul class="footer-links">
                <li><a href="products.html?cat=counter-tops">Counter Tops (3)</a></li>
                <li><a href="products.html?cat=back-bar-coolers">Back Bar Coolers (5)</a></li>
                <li><a href="products.html?cat=coolers">Coolers (21)</a></li>
                <li><a href="products.html?cat=conservators">Conservators (16)</a></li>
                <li><a href="products.html?cat=meat-chillers">Meat Chillers (4)</a></li>
                <li><a href="products.html?cat=milk-chillers">Milk Chillers (2)</a></li>
                <li><a href="products.html?cat=food-services">Food Services (18)</a></li>
                <li><a href="products.html?cat=miscellaneous">Miscellaneous (4)</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-title">Household</div>
              <ul class="footer-links">
                <li><a href="products.html?cat=refrigerators">Refrigerators (2)</a></li>
                <li><a href="products.html?cat=chest-freezers">Chest Freezers (10)</a></li>
                <li><a href="products.html?cat=water-dispenser">Water Dispenser (3)</a></li>
                <li><a href="sustainability.html">Sustainability &amp; LCCP</a></li>
                <li><a href="services.html">Post-Sales Services</a></li>
                <li><a href="clients.html">Our Clients</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-title">Company</div>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="about.html#certifications">Certifications</a></li>
                <li><a href="about.html#global-presence">Global Presence</a></li>
                <li><a href="suppliers.html">Suppliers &amp; Ethics</a></li>
                <li><a href="careers.html">Careers</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-title">Head Office &amp; Factory</div>
              <p style="font-size:0.86rem;line-height:1.7;">
                3-KM Kahna Kacha Road,<br>
                Kahna, Lahore, Pakistan<br><br>
                <strong>Phone:</strong> <a href="tel:+924235978245" style="color:#60b8ff;">+92-42-35978245</a><br>
                <strong>Email:</strong> <a href="mailto:info@variolineintercool.com" style="color:#60b8ff;">info@variolineintercool.com</a>
              </p>
              <p style="font-size:0.8rem;color:#94a3b8;margin-top:10px;">
                Regional Offices: Rawalpindi · Lahore · Faisalabad · Karachi
              </p>
            </div>
          </div>

          <div class="footer-bottom">
            <span>Varioline Intercool - All Rights Reserved.</span>
            <span>ISO 9001 · ISO 14001 · ISO 45001 · ISO 13485 · CE · Sedex · SASO · SABS · NOM</span>
          </div>
        </div>
      </footer>
    `;
  }

  function buildGlobalOverlays() {
    if ($("#globalOverlaysMount")) return;
    const div = document.createElement("div");
    div.id = "globalOverlaysMount";
    div.innerHTML = `
      <!-- Search Modal -->
      <div class="modal-backdrop" id="cmdModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Search Products">
        <div class="modal-dialog cmd-dialog">
          <div class="cmd-input-row">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" class="cmd-input" id="cmdSearchInput" placeholder="Search 88 models (e.g. SVC-1000SY, PPG-26F, Meat Chiller)..." autocomplete="off">
            <button type="button" class="btn btn--xs btn--secondary" data-cmd-close>Close</button>
          </div>
          <div class="cmd-results" id="cmdResults"></div>
        </div>
      </div>

      <!-- Product Specification Sheet Modal -->
      <div class="modal-backdrop" id="specModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="specModalTitle">
        <div class="modal-dialog">
          <div class="modal-header">
            <div>
              <span class="section-kicker" id="specModalCat" style="margin-bottom:4px;">Specifications</span>
              <h2 class="heading-md" id="specModalTitle">Model</h2>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn--secondary btn--sm no-print" id="specPrintBtn">Print Spec Sheet</button>
              <button type="button" class="icon-btn no-print" data-spec-close aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
          </div>
          <div id="specModalBody"></div>
        </div>
      </div>

      <!-- Side-by-Side Comparison Modal -->
      <div class="modal-backdrop" id="compareModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Compare Models">
        <div class="modal-dialog" style="max-width:1040px;">
          <div class="modal-header">
            <div>
              <span class="section-kicker" style="margin-bottom:4px;">Technical Comparison</span>
              <h2 class="heading-md">Compare Refrigeration Models</h2>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn--secondary btn--sm" id="clearCompareBtn">Clear All</button>
              <button type="button" class="icon-btn" data-compare-close aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
          </div>
          <div id="compareModalBody"></div>
        </div>
      </div>

      <!-- Sticky Compare Tray -->
      <div class="compare-tray no-print" id="compareTray" aria-live="polite">
        <span class="mono" style="font-size:0.8rem;" id="compareTrayLabel">0 models selected</span>
        <button type="button" class="btn btn--white btn--xs" id="openCompareModalBtn">Compare Specs</button>
        <button type="button" class="btn btn--outline-white btn--xs" id="trayClearBtn">Clear</button>
      </div>

      <!-- RFQ Quote Drawer -->
      <div class="rfq-drawer" id="rfqDrawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Request for Quote List">
        <div class="rfq-drawer__backdrop" data-rfq-close></div>
        <div class="rfq-drawer__panel">
          <div class="rfq-drawer__head" style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <span style="font-size:0.72rem;font-weight:700;color:var(--brand-blue);text-transform:uppercase;">Corporate Procurement</span>
              <h3 class="heading-md" style="font-size:1.25rem;">RFQ Quote List</h3>
            </div>
            <button type="button" class="icon-btn" data-rfq-close aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          <div class="rfq-drawer__body" id="rfqDrawerBody"></div>
          <div class="rfq-drawer__foot" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
              <span>Total Requested Units</span>
              <strong class="mono" id="rfqTotalUnits">0 units</strong>
            </div>
            <a href="contact.html?rfq=1" class="btn btn--primary" style="width:100%;">Proceed to Request Quote →</a>
            <button type="button" class="btn btn--secondary btn--sm" id="rfqClearBtn" style="width:100%;">Clear List</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);
  }

  /* ---------- RFQ State ---------- */
  function getRfqCart() {
    try { return JSON.parse(localStorage.getItem(STORAGE_RFQ) || "[]"); } catch { return []; }
  }
  function saveRfqCart(cart) {
    localStorage.setItem(STORAGE_RFQ, JSON.stringify(cart));
    renderRfqUi();
  }
  function addToRfq(productId, qty = 1) {
    const prod = PRODUCTS.find((p) => String(p.id) === String(productId) || p.slug === productId);
    if (!prod) return;
    const cart = getRfqCart();
    const existing = cart.find((i) => i.id === prod.id);
    if (existing) existing.qty += qty;
    else cart.push({ id: prod.id, slug: prod.slug, name: prod.name, categoryName: prod.categoryName, image: prod.image, qty });
    saveRfqCart(cart);
    showToast(`Added ${prod.name} to RFQ Quote List`);
  }
  function updateRfqQty(productId, delta) {
    const cart = getRfqCart()
      .map((item) => (item.id === productId ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    saveRfqCart(cart);
  }
  function renderRfqUi() {
    const cart = getRfqCart();
    const totalUnits = cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = $("#rfqCartCount");
    if (badge) {
      badge.textContent = totalUnits;
      badge.setAttribute("data-count", String(totalUnits));
    }
    const totalLabel = $("#rfqTotalUnits");
    if (totalLabel) totalLabel.textContent = `${totalUnits} unit${totalUnits === 1 ? "" : "s"}`;
    const body = $("#rfqDrawerBody");
    if (!body) return;
    if (!cart.length) {
      body.innerHTML = `<div class="wp-card" style="text-align:center;"><p style="color:var(--text-body);margin-bottom:14px;">Your quote list is empty. Add any commercial or household model to request bulk or export pricing.</p><a href="products.html" class="btn btn--primary btn--sm">Browse All 88 Models</a></div>`;
      return;
    }
    body.innerHTML = cart
      .map(
        (item) => `
      <div class="rfq-item">
        ${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="rfq-item__thumb">` : `<div class="rfq-item__thumb" style="display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:0.65rem;">${escapeHtml(item.name.slice(0, 6))}</div>`}
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;font-size:0.94rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.name)}</div>
          <div style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(item.categoryName)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="icon-btn" style="width:28px;height:28px;" data-rfq-dec="${item.id}" aria-label="Decrease">-</button>
          <span class="mono" style="min-width:22px;text-align:center;font-size:0.85rem;">${item.qty}</span>
          <button type="button" class="icon-btn" style="width:28px;height:28px;" data-rfq-inc="${item.id}" aria-label="Increase">+</button>
        </div>
      </div>`
      )
      .join("");
  }

  /* ---------- Compare State ---------- */
  function getCompareIds() {
    try { return JSON.parse(localStorage.getItem(STORAGE_COMPARE) || "[]"); } catch { return []; }
  }
  function saveCompareIds(ids) {
    localStorage.setItem(STORAGE_COMPARE, JSON.stringify(ids));
    renderCompareTray();
    $$("[data-compare-add]").forEach((btn) => {
      const id = Number(btn.getAttribute("data-compare-add"));
      const active = ids.includes(id);
      btn.classList.toggle("is-active", active);
      btn.textContent = active ? "✓ Added" : "Compare";
    });
  }
  function toggleCompare(productId) {
    const id = Number(productId);
    let ids = getCompareIds();
    if (ids.includes(id)) {
      ids = ids.filter((x) => x !== id);
      saveCompareIds(ids);
      showToast("Removed from comparison");
    } else {
      if (ids.length >= 3) {
        showToast("Compare up to 3 models at a time");
        return;
      }
      ids.push(id);
      saveCompareIds(ids);
      const prod = PRODUCTS.find((p) => p.id === id);
      showToast(`Added ${prod ? prod.name : "model"} to comparison (${ids.length}/3)`);
    }
  }
  function renderCompareTray() {
    const ids = getCompareIds();
    const tray = $("#compareTray");
    const label = $("#compareTrayLabel");
    if (!tray || !label) return;
    if (ids.length > 0) {
      tray.classList.add("is-visible");
      const names = ids.map((id) => PRODUCTS.find((p) => p.id === id)?.name).filter(Boolean);
      label.textContent = `Compare (${ids.length}/3): ${names.join(" · ")}`;
    } else {
      tray.classList.remove("is-visible");
    }
  }
  function openCompareModal() {
    const ids = getCompareIds();
    const models = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    const body = $("#compareModalBody");
    if (!body) return;
    if (!models.length) {
      body.innerHTML = `<p style="color:var(--text-body);">Select up to 3 models to compare technical specifications side by side.</p>`;
    } else {
      const allLabels = [];
      models.forEach((m) => m.specs.forEach((s) => { if (!allLabels.includes(s.label)) allLabels.push(s.label); }));
      body.innerHTML = `
        <div class="spec-table-wrap">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Specification</th>
                ${models.map((m) => `
                  <th>
                    <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;">
                      <div style="width:84px;height:84px;background:var(--bg-soft);border-radius:8px;padding:6px;display:flex;align-items:center;justify-content:center;">${renderProductVisual(m)}</div>
                      <span style="font-size:1rem;color:var(--text-dark);">${escapeHtml(m.name)}</span>
                      <span class="badge-pill badge-pill--blue">${escapeHtml(m.categoryName)}</span>
                    </div>
                  </th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${allLabels.map((lbl) => `
                <tr>
                  <td><strong>${escapeHtml(lbl)}</strong></td>
                  ${models.map((m) => {
                    const found = m.specs.find((s) => s.label === lbl);
                    return `<td>${found ? escapeHtml(found.value) : "—"}</td>`;
                  }).join("")}
                </tr>`).join("")}
            </tbody>
          </table>
        </div>`;
    }
    openModal("#compareModal");
  }

  /* ---------- Spec Sheet Modal ---------- */
  function openSpecModal(productIdOrSlug) {
    const prod = PRODUCTS.find((p) => String(p.id) === String(productIdOrSlug) || p.slug === productIdOrSlug);
    if (!prod) return;
    $("#specModalCat").textContent = `${prod.segment.toUpperCase()} · ${prod.categoryName}`;
    $("#specModalTitle").textContent = prod.name;
    $("#specModalBody").innerHTML = `
      <div class="modal-spec-layout">
        <div>
          <div class="modal-studio-box">${renderProductVisual(prod)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;" class="no-print">
            <button type="button" class="btn btn--primary" style="flex:1;" data-rfq-add="${prod.id}">+ Add to RFQ Quote</button>
            <button type="button" class="btn btn--secondary" data-compare-add="${prod.id}">${getCompareIds().includes(prod.id) ? "✓ Added" : "Compare"}</button>
          </div>
        </div>
        <div>
          <div class="spec-table-wrap">
            <table class="spec-table">
              <thead><tr><th>Parameter</th><th>Specification</th></tr></thead>
              <tbody>
                ${prod.specs.map((s) => `<tr><td>${escapeHtml(s.label)}</td><td><strong>${escapeHtml(s.value)}</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          <p style="font-size:0.78rem;color:var(--text-muted);margin-top:10px;">
            Note: Specifications &amp; price subject to change without prior notice for improvement of product aesthetics and/or functions.
          </p>
        </div>
      </div>`;
    openModal("#specModal");
  }

  /* ---------- Search Modal ---------- */
  function renderCommandResults(query = "") {
    const box = $("#cmdResults");
    if (!box) return;
    const q = query.trim().toLowerCase();
    const matchedProds = PRODUCTS.filter((p) => {
      if (!q) return true;
      return `${p.name} ${p.categoryName} ${p.segment} ${p.refrigerant} ${p.volume}`.toLowerCase().includes(q);
    }).slice(0, q ? 14 : 7);

    if (!matchedProds.length) {
      box.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);">No matching models for "${escapeHtml(query)}".</div>`;
      return;
    }
    box.innerHTML = matchedProds
      .map(
        (p) => `
      <button type="button" class="cmd-item" data-cmd-product="${p.id}">
        <div>
          <strong>${escapeHtml(p.name)}</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(p.categoryName)} · ${escapeHtml(p.volume || "Standard")} · ${escapeHtml(p.refrigerant || "Eco-Cool")}</div>
        </div>
        <span class="badge-pill badge-pill--blue">View Specs</span>
      </button>`
      )
      .join("");
  }

  function openModal(selector) {
    const el = $(selector);
    if (!el) return;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(el) {
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (!$$(".modal-backdrop.is-open, .rfq-drawer.is-open, .mobile-drawer.is-open").length) {
      document.body.style.overflow = "";
    }
  }

  function initInteractions() {
    window.addEventListener("scroll", () => {
      $("#siteHeader")?.classList.toggle("is-scrolled", window.scrollY > 40);
    }, { passive: true });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-drawer-open]")) {
        $("#mobileDrawer")?.classList.add("is-open");
        document.body.style.overflow = "hidden";
      }
      if (e.target.closest("[data-drawer-close]")) {
        $("#mobileDrawer")?.classList.remove("is-open");
        document.body.style.overflow = "";
      }
      if (e.target.closest("[data-cmd-open]")) {
        renderCommandResults("");
        openModal("#cmdModal");
        setTimeout(() => $("#cmdSearchInput")?.focus(), 80);
      }
      if (e.target.closest("[data-cmd-close]") || e.target === $("#cmdModal")) closeModal($("#cmdModal"));
      const cmdProd = e.target.closest("[data-cmd-product]");
      if (cmdProd) {
        closeModal($("#cmdModal"));
        openSpecModal(cmdProd.getAttribute("data-cmd-product"));
      }
      const specTrigger = e.target.closest("[data-spec-open]");
      if (specTrigger) openSpecModal(specTrigger.getAttribute("data-spec-open"));
      if (e.target.closest("[data-spec-close]") || e.target === $("#specModal")) closeModal($("#specModal"));
      if (e.target.closest("#specPrintBtn")) window.print();

      const cmpBtn = e.target.closest("[data-compare-add]");
      if (cmpBtn) toggleCompare(cmpBtn.getAttribute("data-compare-add"));
      if (e.target.closest("#openCompareModalBtn")) openCompareModal();
      if (e.target.closest("[data-compare-close]") || e.target === $("#compareModal")) closeModal($("#compareModal"));
      if (e.target.closest("#clearCompareBtn") || e.target.closest("#trayClearBtn")) {
        saveCompareIds([]);
        closeModal($("#compareModal"));
      }

      if (e.target.closest("[data-rfq-open]")) {
        $("#rfqDrawer")?.classList.add("is-open");
        renderRfqUi();
      }
      if (e.target.closest("[data-rfq-close]")) $("#rfqDrawer")?.classList.remove("is-open");
      const rfqAdd = e.target.closest("[data-rfq-add]");
      if (rfqAdd) addToRfq(rfqAdd.getAttribute("data-rfq-add"), 1);
      const inc = e.target.closest("[data-rfq-inc]");
      if (inc) updateRfqQty(Number(inc.getAttribute("data-rfq-inc")), 1);
      const dec = e.target.closest("[data-rfq-dec]");
      if (dec) updateRfqQty(Number(dec.getAttribute("data-rfq-dec")), -1);
      if (e.target.closest("#rfqClearBtn")) {
        saveRfqCart([]);
        showToast("Cleared RFQ Quote List");
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "cmdSearchInput") renderCommandResults(e.target.value);
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        renderCommandResults("");
        openModal("#cmdModal");
        setTimeout(() => $("#cmdSearchInput")?.focus(), 80);
      }
      if (e.key === "Escape") {
        $$(".modal-backdrop.is-open").forEach((m) => closeModal(m));
        $("#rfqDrawer")?.classList.remove("is-open");
        $("#mobileDrawer")?.classList.remove("is-open");
        document.body.style.overflow = "";
      }
    });
  }

  function initRevealObserver() {
    const els = $$(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
  }

  window.VariolineApp = {
    renderProductVisual,
    escapeHtml,
    showToast,
    openSpecModal,
    addToRfq,
    getRfqCart,
    saveRfqCart,
    getCompareIds,
  };

  document.addEventListener("DOMContentLoaded", () => {
    buildHeader();
    buildFooter();
    buildGlobalOverlays();
    initInteractions();
    renderRfqUi();
    renderCompareTray();
    initRevealObserver();
  });
})();
