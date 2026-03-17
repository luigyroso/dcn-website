# DCN Autopartes — Current Website Audit

**Date:** March 17, 2026
**URL:** https://www.dcnautopartes.com
**Alt domain:** dcnsas.co (301 redirects to dcnautopartes.com)

---

## 1. Current URL & Domains

- **Primary:** `www.dcnautopartes.com`
- **Legacy:** `dcnsas.co` — redirects (301) to the primary domain
- **CRM portal:** `crm.dcnsas.co` (linked from footer)
- **Payment portal:** `dcn.agr.siesadigital.net` (SIESA Digital — PSE online payments)
- **Sister brand:** `imporbrake.com` (linked from navbar — brake parts brand)

---

## 2. Design Style & Layout

### Overall Impression: 5/10 — Functional but undercooked

- **Template-based design** — clearly a purchased Bootstrap template (likely "Flavor" or similar industrial theme), customized with DCN branding
- **Dark navbar** with white text on a charcoal/dark gray background — sticky header
- **Hero section has a MAJOR problem** — the slider/carousel area renders as mostly blank white space with barely visible light-gray text. The slider images appear to not load properly via WebFetch (500 errors), though they load in-browser with significant delay. Content includes social media handles and small thumbnail images
- **Section dividers** use the red `//` motif as a design accent — consistent throughout
- **Layout is standard single-page scroll:** Hero > About > Products > Testimonials > Blog > Footer
- **Excessive whitespace** — large empty gaps between sections make the page feel unfinished
- **Counter animation bug** — the "37+ years of experience" counter shows "0" if you scroll past it too quickly (waypoints.js timing issue)

### Visual Hierarchy Issues
- Hero section doesn't immediately communicate what DCN does
- No clear primary CTA above the fold
- The "PAGA EN LINEA AQUI" (Pay Online Here) red circle badge in the top-right is always floating — feels cluttered
- WhatsApp chat widget in bottom-left is standard but the chat window says "Desconectado" (Disconnected)
- A popup modal for "Gestiona tu Cartera facil!" (Manage your portfolio easily) fires on page load — annoying UX

---

## 3. Key Sections / Pages

### Navigation Structure
| Page | URL | Notes |
|------|-----|-------|
| Inicio (Home) | `/` | Main landing page |
| Quienes somos > Nosotros | `/quienes-somos/nosotros` | About us (returns 500 via fetch) |
| Quienes somos > Politica de privacidad | `/quienes-somos/politica-de-privacidad-y-tratamiento-de-datos-personales` | Privacy policy |
| Nuestras Marcas | `/nuestras-marcas/mahle` | Brand portfolio |
| Catalogo | `/catalogo/accesorios-de-carroceria` | Product catalog |
| Contacto | `/contacto` | Contact page |
| Blog | `/blog/noticias-y-novedades` | News & updates |

### Homepage Sections (top to bottom)
1. **Hero slider** — 6 slides (social media promo, blog posts, etc.)
2. **About DCN** — "+37 years of experience" counter, "Lideres en Repuestos de Calidad" headline, warehouse photos, 4 value props (Compromiso Duradero, Calidad y Experiencia, Innovacion y Confiabilidad, Liderazgo en el Mercado)
3. **Products CTA** — "Repuestos Confiables - Soluciones para cada necesidad de transporte" + "YO COMPRO CALIDAD!" tagline with WhatsApp contact link + single product category card (Accesorios de Carroceria)
4. **Testimonials** — carousel with 5 client quotes (Laura Gutierrez, Carlos Sanchez, Ana Lopez, Maria Rodriguez, Juan Perez) — these look like **fake/generic testimonials** with stock-style photos
5. **Blog/News** — horizontal carousel showing only 2 blog posts (both from 2025)
6. **Contact bar** — phone numbers, address, emails
7. **Footer** — 4 columns: "Siempre Contigo" (contact), "Acceso Rapido" (quick links), "Publicaciones" (recent posts), "Boletin" (newsletter signup)

### Brands Page — VERY THIN
- Only lists **2 brands**: MAHLE and INA
- This is a huge missed opportunity — DCN distributes parts for VW Group, BMW, Mercedes, Volvo and has ~14,000 product references. The brands page shows almost none of this

### Catalog Page — BARELY FUNCTIONAL
- Shows only **1 product category card** ("Repuestos para Vehiculos" > "Accesorios de Carroceria")
- Has a search bar but no indication of what it searches
- No product details, no pricing, no filtering, no real catalog functionality
- For a company with 14,000+ references, this is critically underbuilt

---

## 4. Branding

### Logo
- Shield/badge shape with bold "DCN" text in white, "AUTOPARTES" below in smaller text
- Dark charcoal/navy background within the shield
- Clean, masculine, industrial feel — actually not bad

### Color Palette
| Color | Usage | Hex (approx) |
|-------|-------|------|
| **Red** | Primary accent, CTAs, buttons, highlights, section headers | `#E31E24` (bright red) |
| **Dark Charcoal** | Navbar, footer, backgrounds | `#1A1A2E` or `#2D2D3F` |
| **White** | Body background, text on dark | `#FFFFFF` |
| **Light Gray** | Secondary text, borders | `#6C757D` |
| **Black** | Body text | `#333333` |

### Typography
- **Headings:** Bold sans-serif (appears to be a geometric/industrial sans — possibly Poppins or Montserrat)
- **Body:** Standard sans-serif
- **Section labels:** Uppercase, letter-spaced, red color (e.g., "REPUESTOS CONFIABLES", "TESTIMONIOS")

### Brand Voice
- Corporate/formal Spanish
- Tagline: "YO COMPRO CALIDAD!" (I Buy Quality!)
- Value props feel generic and interchangeable with any B2B distributor

---

## 5. Content Quality: 4/10

### What exists
- About section copy is decent but generic — talks about being leaders and quality without specifics
- Blog has only **2 posts** (March 2025 and August 2025) — very low activity
- Blog topics are relevant (OEM parts value, transparency/efficiency systems)
- Testimonials appear fabricated — generic names, stock-looking photos, cookie-cutter quotes

### What's missing
- **No mention of European vehicle specialization** — their biggest differentiator is invisible
- **No specific brand partnerships highlighted** — only MAHLE and INA shown, but they carry way more
- **No product catalog worth mentioning** — 1 category for 14,000+ references
- **No case studies or real client stories**
- **No team/leadership section**
- **No coverage area/distribution map**
- **No "why DCN" competitive advantages section**
- **No stats/numbers** beyond years of experience (no mention of 14,000 references, 1,150 clients, national coverage, 2,000m2 warehouse)

---

## 6. Mobile Responsiveness

### Signals
- **Has viewport meta tag:** `width=device-width, initial-scale=1, shrink-to-fit=no` -- good
- **Bootstrap-based** — framework is inherently responsive
- **Hamburger menu** exists (Toggle navigation button)
- **However:** The hero slider issues, excessive whitespace, and floating "PAGA EN LINEA" badge are likely worse on mobile
- The left-side vertical social media sidebar (Instagram/YouTube/Facebook/LinkedIn tabs) would likely be problematic on mobile

---

## 7. Technology Stack

| Component | Technology |
|-----------|-----------|
| **Framework** | Custom HTML/PHP (not WordPress, not Laravel) |
| **CSS Framework** | Bootstrap (bundle.min.js included) |
| **JS Libraries** | jQuery, Owl Carousel, Swiper, CounterUp, Magnific Popup, Fancybox 3.2, SweetAlert2, Waypoints |
| **Forms** | CSRF tokens present (custom backend), reCAPTCHA v3 |
| **Analytics** | Google Tag Manager (gtag.js) |
| **Chat** | WhatsApp Business widget |
| **Payments** | SIESA Digital (PSE integration) — external portal |
| **Language** | Spanish (`lang="es"`) |
| **Hosting** | "Damos Soluciones" (damos.co) — likely the agency that built it |
| **CRM** | Custom at crm.dcnsas.co |

---

## 8. What They Do Well

1. **Logo is solid** — the DCN shield badge is clean and professional
2. **Color scheme works** — red + dark charcoal is appropriate for automotive/industrial
3. **Footer is comprehensive** — contact info, quick links, newsletter, recent posts, social media all present
4. **WhatsApp integration** — right channel for Colombian B2B
5. **PSE payment portal** — online payment capability exists (via SIESA Digital)
6. **SIESA Digital CRM integration** — they have enterprise software backing
7. **SSL active** — site runs on HTTPS
8. **Blog exists** — at least the infrastructure is there even if content is thin
9. **Social media presence** — Instagram, YouTube, Facebook, LinkedIn all linked
10. **"Imporbrake" cross-brand** — shows they're building a brand ecosystem

---

## 9. What Needs Improvement (Critical Issues)

### CRITICAL
1. **Site instability** — returns 500 errors intermittently. WebFetch couldn't reach it. This is a deal-breaker for credibility
2. **Hero section broken** — first thing visitors see is a janky slider with barely visible text and slow-loading images
3. **Catalog is essentially non-existent** — 1 product category card for a company with 14,000+ SKUs
4. **Brands page shows only 2 of many brands** — massive missed opportunity
5. **Annoying popup on load** — "Gestiona tu Cartera" modal is disruptive and irrelevant to new visitors

### HIGH PRIORITY
6. **European vehicle specialization is INVISIBLE** — their biggest competitive advantage is nowhere on the site
7. **Fake-looking testimonials** — generic names + stock photos destroy trust
8. **WhatsApp widget shows "Desconectado"** — sends the wrong message
9. **Blog barely alive** — 2 posts in 12+ months
10. **No product search or filtering** — useless for B2B buyers looking for specific parts
11. **Zero SEO signals** — no structured data, thin content, no keyword targeting visible

### MEDIUM PRIORITY
12. **Excessive whitespace** between sections — feels unfinished
13. **Counter animation broken** — shows "0" instead of "37"
14. **Left sidebar social links** — unusual placement, takes up valuable screen real estate
15. **"PAGA EN LINEA AQUI" floating badge** — always visible, clutters the UI
16. **No coverage/distribution map**
17. **No team section**
18. **No concrete differentiators** — copy is all generic "quality and excellence" fluff
19. **Email addresses getting cut off** in the contact bar (responsive issue)

### LOW PRIORITY
20. **jQuery + many legacy plugins** — tech debt, could be modernized
21. **Fancybox 3.2 is outdated** (current is 5.x)
22. **No dark mode or accessibility features**
23. **Footer "Disenhado y hospedado por Damos Soluciones"** — unnecessary third-party credit

---

## 10. Summary & Recommendation

DCN's current website is a **5/10 at best**. It's a basic Bootstrap template with minimal customization, critically thin content, and technical instability. For a company doing ~4,700M COP/month with 14,000 product references and a unique European vehicle niche, this site is doing ZERO justice to the business.

**The opportunity is massive** because:
- Their biggest differentiator (European vehicle parts) isn't even mentioned
- Competitors are barely average (sector scores ~6/10)
- A proper B2B catalog + CRM integration could be a game-changer
- Content marketing in this niche is wide open

**Priority rebuild areas:**
1. Fix stability / hosting issues
2. Build a real product catalog with search/filter
3. Hero section that instantly communicates the European vehicle specialization
4. Real testimonials and case studies from actual clients
5. Brand portfolio page showcasing all partnerships
6. B2B portal (order tracking, invoicing — like Hermagu's REDSA)
7. SEO-optimized content strategy for European vehicle parts keywords
