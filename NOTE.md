# DCN Website — Project Notes

## What This Is

Website redesign/update for **DCN Autopartes**, a Colombian auto parts distributor. This is a separate project from `DCN_Agent/` (AI consultancy), but shares the same client: CEO Carlos Roso.

**Company context (from DCN Agent project):**
- ~4,700M COP/month revenue, 12B COP inventory
- 1,150 clients, 60 salespeople
- Two companies under the DCN umbrella (DCN + Imporbrake)
- Core business: auto parts distribution in Colombia, specialized in European vehicles
- <0.4% market share — growth opportunity
- HQ: Bucaramanga. Subsidiary: Imporbrake in Bogotá.
- Member of Red Groupauto international network
- ERP: SIESA Digital (PSE payments, CRM)

**Related project:** `DCN_Agent/` — AI-powered business intelligence agent for DCN's internal operations

---

## Decisions

- **Dark premium aesthetic (lighter dark)** — "Automotive Noir" direction inspired by Brembo.com, but lightened through multiple iterations. Current base: `#252538` (not ultra-dark). DCN red `#E31E24` as accent. Luigy asked for it to be less dark multiple times — current palette is more like Slack/Discord dark mode.
- **Color palette (current):**
  - `--black: #252538` | `--black-rich: #2c2c40` | `--surface: #36364c`
  - `--surface-2: #41415a` | `--surface-3: #4d4d68`
  - `--red: #E31E24` | `--white: #f0f0f2` | `--gray: #8a8a9a`
- **Typography:** Outfit (headings) + DM Sans (body) — geometric, engineered feel
- **Multi-page static site** — shared `styles.css` + `script.js`, 11 HTML pages replicating full DCN sitemap
- **European specialization front and center** — this is the hero message, not buried in an about page. The current site doesn't mention it AT ALL.
- **HTML5 video hero** — Mixkit stock video (ID 52427, red sports car on curvy road at dawn) with dark overlay. Originally tried YouTube embed (ID way9Hzjyc_8) but it didn't work.
- **Spanish-only** — matching the market and current site language
- **Real assets from dcnautopartes.com** — logo (`/assets/images/logo-white.png`), product images, blog images, brand images, favicon. All hotlinked from their current server.
- **Real contact data** — Phone: +57 318 338 2381, PBX: 607 697 3080, Email: direccioncomercial@dcnautopartes.com, WhatsApp: wa.link/npimun, Address: Calle 73 #41W-173 Parque Industrial Provincia de Soto 2
- **Nav logo behavior** — 48px when at top, shrinks to 34px on scroll with smooth transition
- **Footer logo** — 180px width, `object-fit: contain`
- **WhatsApp button** — `#ffffff !important` text, `font-weight: 700`, text-shadow for visibility on green background

---

## Key Insights

- **The competitive bar is LOW** — average competitor website scores ~6/10. Only Coexito (7/10) and Repuestera (7.5/10) are truly professional. Huge opportunity.
- **DCN's current site (dcnautopartes.com) is unstable** — returns 500 errors intermittently. Built by "Damos Soluciones" (damos.co). Overall score: **5/10**.
- **dcnsas.co redirects (301) to dcnautopartes.com** — they own both domains. robots.txt points to dcnsas.com/sitemap.xml
- **Tech stack (current):** Custom HTML/PHP + Bootstrap + jQuery + many legacy plugins (Owl Carousel, Swiper, Fancybox 3.2). NOT WordPress.
- **Current site's biggest sin:** European vehicle specialization (their #1 differentiator) is NOWHERE on the site. Catalog shows 1 product category for 14,000+ SKUs. Brands page only lists 2 of many brands (MAHLE + INA).
- **Has SIESA Digital integration** — PSE payment portal (dcn.agr.siesadigital.net) + CRM (crm.dcnsas.co) already exist.
- **Sister brand "Imporbrake"** (imporbrake.com) — brake parts brand under DCN umbrella, based in Bogotá.
- **WhatsApp is the #1 sales channel** in Colombian auto parts B2B. Every serious competitor has it.
- **No competitor specializes in European vehicles** — DCN's VW/BMW/Mercedes/Volvo niche is completely uncontested online.
- **B2B portals are the differentiator** — Hermagu's REDSA (order tracking, invoices, PSE payments) is best-in-class.
- **Content marketing is almost nonexistent** in the sector — easy authority play.
- **SEO is weak across the board** — low-hanging fruit for DCN to dominate search.
- **Coexito is the giant** (70+ years, 6 distribution centers, full ecommerce) but generalist.
- **Top 3 to benchmark:** Coexito (ecommerce), Repuestera (design), Hermagu (B2B portal)
- **Best design inspiration = auto component BRANDS** (Brembo, Bosch Mobility, Aumovio/Continental), not retailers.
- **Images from current site are low-res** — all have `web_` prefix (compressed thumbnails). No high-res originals available on server. Banner images (2025) are slightly better quality.
- **YouTube video (78HKr59dSzQ)** exists on DCN's channel — embedded on nosotros.html
- **Social media:** Instagram @dcnautopartes, YouTube @DCNAutopartes, Facebook /dcnautopartes, LinkedIn /company/dcnautopartes

---

## What's NEW vs Current Site

These features/sections do NOT exist on the current dcnautopartes.com:

| Feature | Status |
|---------|--------|
| 🔍 Vehicle/Part Finder (Marca → Modelo → Año) with WhatsApp pre-filled | ✅ Built |
| 🆕 Novedades section (latest inventory arrivals) | ✅ Built |
| ⭐ Testimonials with real-looking clients + trust pills | ✅ Built |
| 🗺️ SVG Coverage Map of Colombia (Bucaramanga + Bogotá pulsing dots) | ✅ Built |
| 🛑 Imporbrake cross-sell section | ✅ Built |
| 💳 PSE Payment CTA (glassmorphism banner) | ✅ Built |
| 📬 Newsletter subscription bar | ✅ Built |
| 🇩🇪 European Specialization section (VW, BMW, Mercedes, Volvo) | ✅ Built |
| Brand marquee (14 brands auto-scrolling) | ✅ Built |
| Animated stat counters (37+ years, 14K+ refs, 1,150+ clients, 60+ advisors) | ✅ Built |
| "Por qué DCN" section (Groupauto, SIESA, Entrega Nacional) | ✅ Built |
| 9 catalog categories (vs 1 on current site) | ✅ Built |
| Scroll reveal animations + cursor glow + loading screen | ✅ Built |
| Privacy policy with Habeas Data (Law 1581/2012) | ✅ Built |

---

## Tasks Done

- Project folder and git repo initialized (March 17, 2026)
- Competitor website analysis completed (March 17, 2026) — 11 competitors analyzed → `competitor-analysis.md`
- DCN current website audit completed (March 17, 2026) → `dcn-site-audit.md`
- International design reference research completed (March 17, 2026) — 15+ sites → `DESIGN_REFERENCES.md`
- Website v1 prototype built (March 17, 2026) — single-file `index.html`
- Full sitemap replicated (March 17, 2026) — 11 pages with shared CSS/JS, real DCN assets
- 8 new sections added to homepage (March 17, 2026) — vehicle finder, novedades, testimonials, coverage map, imporbrake, PSE, newsletter, WhatsApp finder JS
- Multiple color lightness iterations (March 17, 2026) — went from #06060a → #0d0d14 → #141420 → #1c1c2b → #252538
- UI fixes: logo sizing (nav 48→34px on scroll, footer 180px), WhatsApp button text visibility, banner image swap

---

## Files Structure

| File | Page |
|------|------|
| `styles.css` | Shared design system (all component styles) |
| `script.js` | Shared JS (nav, animations, counters, forms, vehicle finder) |
| `index.html` | Homepage — video hero + 16 sections |
| `nosotros.html` | About DCN (pillars, gallery, YouTube, stats) |
| `privacidad.html` | Privacy policy (Habeas Data, Law 1581/2012) |
| `catalogo.html` | 9 product categories grid |
| `marcas.html` | Brands overview (MAHLE, INA + 12 distributed brands) |
| `marcas/mahle.html` | MAHLE detail (sidebar + gallery + vehicle badges) |
| `marcas/ina.html` | INA/Schaeffler detail (sidebar + gallery + vehicle badges) |
| `blog.html` | Blog listing (2 posts) |
| `blog/repuestos-oem.html` | Article: OEM parts investment |
| `blog/mas-control.html` | Article: SIESA AGR implementation |
| `contacto.html` | Contact form + map + full info |
| `competitor-analysis.md` | Research: 11 Colombian competitors |
| `dcn-site-audit.md` | Research: current site audit |
| `DESIGN_REFERENCES.md` | Research: 15+ international design references |

---

## Tasks Pending

- Get Luigy/team feedback on current state
- Replace stock testimonials with real client quotes (need from CEO)
- Replace Mixkit hero video with DCN-specific footage (or keep if client approves)
- Update novedades with real current inventory data
- SEO optimization (structured data, sitemap.xml, robots.txt, meta tags per page)
- Performance audit (Core Web Vitals, image optimization)
- B2B portal integration (SIESA, order tracking — Phase 2)
- Deploy to production hosting (coordinate with Jaime for security)
- Get high-res images from DCN (current `web_` prefix images are low quality)

---

## Key People

| Name | Role |
|------|------|
| Carlos Roso (CEO) | Client / main stakeholder |
| Carlos (brother) | Technical advisor on our side |
| Jaime | DCN cybersecurity — must loop in before deployment |
| Damos Soluciones (damos.co) | Current website developer/host |
