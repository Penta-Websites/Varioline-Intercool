# Project Memory: Varioline Intercool Redesign

## Summary
- **Project Path**: `d:\My-Work\Ai-Websites\Varioline-Intercool`
- **Repositories & Live URLs**:
  - **Penta-Websites**: [https://penta-websites.github.io/Varioline-Intercool/](https://penta-websites.github.io/Varioline-Intercool/) (`https://github.com/Penta-Websites/Varioline-Intercool.git`, remote `origin`, GitHub Pages active on `main`)
  - **Pixel-Force**: [https://pixel-force.github.io/Varioline-Intercool/](https://pixel-force.github.io/Varioline-Intercool/) (`https://github.com/Pixel-Force/Varioline-Intercool.git`, remote `pixel`, GitHub Pages active on `main`)
- **Design Direction**: Bright, authoritative corporate industrial WordPress theme using Varioline Intercool's brand palette (`#0d5ca2` Brand Blue, `#0a2540` Navy, `#ffffff` & `#f1f6fa` crisp light surfaces, `#0f9d58` Eco Green) with `Poppins` + `Inter` + `JetBrains Mono`.
- **Content & Assets Extracted from `variolineintercool.com`**:
  - `88` models (`73` Commercial across 8 categories, `15` Household across 3 categories) stored in `js/products-data.js` with full technical specifications and local product images in `images/products/` (4 models without source photos render clean SVG blueprints).
  - `25+` real client logos in `images/clients/` and `images/media/hero-overlay-*.png` (`John Keells Group`, `SPAR`).
  - Hero background video (`images/media/cover-video.mp4`), factory photo (`images/factory-plant.jpg`), Core Values (`cv1.png`–`cv4.png`), 7 Certification badges (`c1.png`–`c7.png`), and Global Presence map (`images/about/maps.png`).
- **Interactive Features**:
  - Sticky corporate navbar (`#site-header-mount { display: contents }`) + Commercial/Household mega-menu
  - `⌘K` / search modal across all 88 models
  - Printable Spec Sheet modal, 3-model Side-by-Side Comparison matrix, and persistent RFQ Quote Cart drawer auto-prefilling `contact.html`
  - Interactive LCCP Fleet Energy & CO₂e Savings Calculator (`js/lccp-calculator.js`)
  - Grid / Spec-Table toggle on `products.html`
- **Browser QA Verification (`http://localhost:8765`)**:
  - Verified desktop (1440×900) and mobile (390×844) layouts, zero 404s, zero console errors, sticky header pinning, LCCP calculator dynamic updates, and card button alignment.
