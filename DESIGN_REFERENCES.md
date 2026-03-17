# DCN Autopartes — Website Design Reference Guide

> Research compiled March 17, 2026
> Goal: Find the best international auto parts / industrial B2B websites to inspire a futuristic 2030-style redesign for DCN Autopartes.

---

## TL;DR — The Design Playbook

Most auto parts distributor websites are **stuck in 2015**. The industry is ripe for disruption with modern web design. The best inspiration comes from a mix of:

1. **Premium auto component brands** (Brembo, Motul, Liqui Moly) — they nail brand storytelling
2. **Forward-thinking industrial B2B sites** (ZF, Bosch Mobility, Aumovio/Continental) — they balance tech credibility with modern aesthetics
3. **Outside-the-industry innovators** — the best web design trends are happening in tech, luxury, and SaaS

---

## TIER 1: Premium Brand Websites (Best Design Inspiration)

### 1. Brembo — brembo.com ⭐⭐⭐⭐⭐
**The gold standard for auto parts brand websites.**

- **Color Scheme:** Deep black (#010101) backgrounds, white typography, stark contrast. Dual light/dark mode sections.
- **Hero Section:** Full-viewport height hero slider with tagline "Turning Energy into Inspiration." Uses `svh` viewport units with multiple height options (60%, 80%, 100%).
- **Typography:** Confident, premium. Text animations use a "twister" effect — spans translate 50px downward with staggered opacity transitions.
- **Animations:** Cubic-bezier easing (0, 0.55, 0.45, 1) for sophisticated entrance sequences. Pagination dots adapt color based on slide background (light/dark detection). Nothing feels frivolous.
- **Navigation:** Multi-level dropdowns organized by vehicle type. Logo variants adapt for different backgrounds automatically.
- **UX Innovations:** Video controls integrated into slider, dynamic image scaling with object-fit, modular placeholder system.
- **Why It Slaps:** Minimal visual clutter, generous whitespace, precision engineering reflected even in the CSS calculations. It FEELS like a performance brand.

**STEAL THIS:** Dark hero sections, text entrance animations, adaptive color systems, the "less is more" premium feel.

---

### 2. Bosch Mobility — bosch-mobility.com ⭐⭐⭐⭐⭐
**The "software-defined future" approach.**

- **Color Scheme:** Clean whites/grays + Bosch signature blue. High-contrast product photography.
- **Hero Section:** Large embedded video with "Let's make it real" tagline. Quote from leadership establishes thought leadership immediately.
- **Layout:** Six modular focus area cards (Motion, Service, ADAS, Energy, Software, Compute) — scannable, modern card architecture.
- **Typography:** Clean sans-serif, tons of whitespace.
- **UX Innovations:** Video-first approach with autoplay controls. Contextual links auto-populate contact forms. Timeline-based news.
- **Why It Slaps:** Positions an auto parts/tech company as a SOFTWARE company. Forward-looking messaging without being cheesy.

**STEAL THIS:** Video-first hero, thought leadership quotes, modular card system for product categories, "future of mobility" narrative framing.

---

### 3. Aumovio (Continental Automotive) — aumovio.com ⭐⭐⭐⭐½
**The futuristic rebrand done right.**

- **Color Scheme:** Orange-to-purple gradient as signature identity. Hero features "a futuristic concept car on a purple road with orange-yellow radar waves." BOLD.
- **Hero Section:** "The Adaptive Powerhouse for Future Mobility" — clean, single-line tagline with concept car imagery.
- **Layout:** Card-based modular system. Solution areas (Software-defined Vehicles, Electric Mobility, Safety) as distinct clickable cards.
- **Navigation:** Multi-level dropdown that scales intelligently for complex product portfolios.
- **Why It Slaps:** The gradient palette is genuinely futuristic. The rebrand from "Continental Automotive" to "Aumovio" shows how an established company can feel brand new.

**STEAL THIS:** Bold gradient color scheme, futuristic imagery with radar/tech overlays, clean card-based product architecture.

---

### 4. Motul — motul.com ⭐⭐⭐⭐
**Heritage brand with modern execution.**

- **Color Scheme:** Sophisticated dark palette, black backgrounds, bright accent colors. High-contrast product photography.
- **Hero Section:** Dynamic full-width carousel with flagship products and partnership callouts (McLaren collab). CTAs like "Dónde comprar."
- **Navigation:** Four main categories with mega-menu system. Clean and intuitive.
- **UX Innovations:** Lubricant Advisor Tool (personalized product matching), 180+ country/language variants, Instagram feed integration.
- **Why It Slaps:** Balances 170+ years of heritage with modern digital experience. The Lubricant Advisor is genius UX.

**STEAL THIS:** Product advisor/finder tool, heritage + modern balance, dark photography-forward approach, social media integration.

---

### 5. Liqui Moly — liqui-moly.com ⭐⭐⭐⭐
**German engineering meets brand personality.**

- **Color Scheme:** Corporate blue (#00519e), clean neutrals, success green (#009f10), danger red (#e2001a).
- **Hero Section:** "FOR THE DRIVERS" — emotional connection over product promotion. Values-first approach.
- **Typography:** DIN Pro — geometric sans-serif that screams precision. Consistent throughout.
- **UX Innovations:** Vehicle selection tool with KBA number search. Workshop B2B services portal. 4000+ product SKUs browsable.
- **Why It Slaps:** "Made in Germany" quality communicated through design precision, not just copy.

**STEAL THIS:** DIN Pro or similar geometric typeface, values-first hero messaging, sophisticated vehicle search tool.

---

## TIER 2: Strong Industrial B2B Sites

### 6. ZF Group — zf.com ⭐⭐⭐⭐
- **Hero:** "How Software Shapes Tomorrow's Mobility" — tech-forward messaging
- **Layout:** Modular cards with expandable (+) indicators. Five narrative story pieces.
- **Color:** Corporate blue palette, clean and authoritative
- **UX:** Story-driven content, vertical market segmentation, compliance sections prominently placed
- **Steal:** Expandable card interactions, story-driven content approach, specific data metrics for credibility

### 7. MAHLE — mahle.com ⭐⭐⭐½
- **Color:** Deep navy blue (#1e2a63) + white
- **Hero:** Rotating banners with video integration (Admiral Cloud player)
- **Layout:** Icon-based data visualization (11 R&D centers, 67,708 employees)
- **UX:** Responsive slick carousel, 4-to-1 column responsive grid
- **Steal:** Data visualization with icons, video-embedded banners, info-dense but clean layout

### 8. Schaeffler — schaeffler.com ⭐⭐⭐½
- **Hero:** Rotating gallery slider with "We pioneer motion" messaging
- **Layout:** Card-based for news, products, resources. Multi-audience approach.
- **UX:** Stock ticker integration, event calendars, downloadable resources, media basket
- **Steal:** Multi-stakeholder navigation, performance monitoring, corporate "tomorrow" magazine concept

### 9. FORVIA HELLA — hella.com ⭐⭐⭐
- **Layout:** Carousel hero + grid-based news cards
- **UX:** Multi-tab login for business partners (EASY, ePPAP, WebEDI portals), sustainability-forward messaging
- **Steal:** Partner portal integration, sustainability positioning, innovation award showcasing

---

## TIER 3: Auto Parts Retailers (What NOT to Copy + Some Good Ideas)

### 10. Dorman Products — dormanproducts.com ⭐⭐⭐½
**Best of the traditional auto parts retailers.**
- **Color:** White + dark gray (#2f3338) + orange (#Fb6317) accent
- **Hero:** 5-slide full-width carousel with mobile-specific background images
- **Typography:** Responsive scaling (h1 reduces to 28px on mobile)
- **UX:** Year/Make/Model filtering, video integration, Schema.org structured data
- **Steal:** Orange accent color for CTAs, responsive image strategy, YMM search pattern

### 11. Continental Aftermarket — continental-aftermarket.com ⭐⭐⭐
- **Hero:** Product-focused carousel (wipers, turbochargers, batteries)
- **UX:** Real-time 3D product viewer, QR code authentication for products, "Watch and Work" service videos
- **Steal:** 3D product viewer, QR authentication system, service video content strategy

### 12. Summit Racing — summitracing.com ⭐⭐⭐
- **Color:** Navy blue + red (classic motorsport palette)
- **Navigation:** 25+ department categories, "Shop Your Passion" segmentation
- **UX:** "My Garage" social community platform, Vehicle/Engine dual-search, Beat-A-Price guarantee
- **Steal:** Community/social features, passion-based navigation segmentation, rewards integration

### 13. NAPA — napa.com ⭐⭐⭐
- **Typography:** Poppins (extralight, regular, bold) + Open Sans + Din-Next
- **UX:** CSS view transitions (slide-horizontal, slide-vertical), advanced security hardening, service worker architecture
- **Steal:** Page transition animations, Poppins typography system, enterprise-grade architecture

### 14. PartsAvatar — partsavatar.ca ⭐⭐½
- **Hero:** Banner carousel with value propositions ("Lowest Prices in Canada")
- **UX:** Saved Vehicles, 24/7 live chat, physical pickup locations
- **Steal:** Trust signals (review counts, star ratings), value proposition carousel

### 15. RockAuto — rockauto.com ⭐½
- **The anti-example.** Web 1.0 aesthetics. Alphabetical manufacturer catalog. Zero design.
- **But:** Their search-first approach and saved vehicles system are functionally excellent.
- **Lesson:** Function over form works for loyalists, but won't attract new customers.

---

## TIER 4: Other Notable References

### Niterra (NGK/NTK) — ngkntk.com ⭐⭐⭐
- Custom fonts (NimbusSanNov), colored geometric SVG accents, Part Finder tool, 90+ region selector

### BILSTEIN — bilstein.com ⭐⭐⭐
- Modular product category cards (Performance, Workshop, Off-Road, Motorsport), QR code authentication, regional portals

### MANN-FILTER — mann-filter.com ⭐⭐⭐
- Distinctive yellow-green branding, grid-based product cards, "Best Brand" award badges, online catalog search

### Michelin — michelin.com ⭐⭐⭐⭐
- Astro framework (cutting-edge), lazy-loading with blur effects, intersection observer animations, multi-stakeholder navigation

### ECS Tuning — ecs-tuning.com ⭐⭐⭐½
- Dark theme (navy #101c36), glassmorphism with `backdrop-filter: blur(6px)`, fluid typography with `clamp()`, frosted glass cards

---

## DESIGN ELEMENTS TO STEAL FOR DCN 2030

### Color Palette Direction
| Approach | Colors | Vibe | Reference |
|----------|--------|------|-----------|
| **Dark Premium** | Black + white + neon accent | Luxury, tech | Brembo |
| **Futuristic Gradient** | Orange-to-purple | Bold, innovative | Aumovio |
| **Corporate Blue Evolved** | Deep navy + electric blue + white | Trust + modernity | Liqui Moly, ZF |
| **Colombian Heat** | Dark base + vibrant warm accents (orange/gold) | Regional identity + premium | Dorman + custom |

### Hero Section Approaches (Ranked)
1. **Full-viewport video hero** with single-line bold tagline (Bosch Mobility style)
2. **Dark cinematic hero** with text entrance animations (Brembo style)
3. **Gradient hero** with futuristic auto imagery (Aumovio style)
4. **Values-first hero** with emotional messaging (Liqui Moly style)
5. **Product carousel hero** with dynamic slides (Motul style)

### Typography Recommendations
- **Primary:** DIN Pro, Poppins, or Inter — geometric sans-serifs that feel precise
- **Display:** Clash Display, Space Grotesk, or Cabinet Grotesk — for hero headlines
- **Approach:** Use `clamp()` for fluid responsive sizing. Bold hero text, light body text.

### Must-Have UX Features for DCN
1. **Vehicle/Part Finder Tool** — Year/Make/Model search (industry standard, Motul/Dorman/Summit)
2. **Product Catalog with Smart Search** — Predictive search, category filtering
3. **3D Product Viewer** — For key products (Continental Aftermarket has this)
4. **B2B Portal Integration** — Partner login, order tracking (HELLA pattern)
5. **WhatsApp Integration** — Critical for Colombian market
6. **Multi-city Coverage Map** — Interactive map showing distribution reach
7. **Brand Showcase** — Logo wall of distributed brands with filtering

### Animation & Interaction Patterns
- **Text entrance animations** — Staggered opacity + translate (Brembo)
- **Page transitions** — Slide horizontal/vertical (NAPA)
- **Scroll-triggered reveals** — Intersection observer pattern (Michelin)
- **Glassmorphism cards** — Frosted glass with backdrop-filter blur (ECS Tuning)
- **Cursor-following effects** — Subtle parallax on hero images
- **Smooth scrolling** — CSS scroll-behavior + JS-enhanced for sections

### Layout Architecture
- **Hero** → Full viewport, dark, cinematic
- **Trust Bar** → Logos of brands distributed (auto-scrolling marquee)
- **About/Stats** → Icon-based data visualization (MAHLE style) — "X years", "X clients", "X brands"
- **Product Categories** → Card-based grid with hover animations
- **Vehicle Finder** → Interactive search tool
- **Why DCN** → Values/differentiators section
- **Testimonials** → Client quotes with company logos
- **Contact/CTA** → WhatsApp + form + locations map
- **Footer** → Comprehensive with social links

### Tech Stack Suggestions for 2030 Feel
- **Framework:** Astro (like Michelin) or Next.js — for performance + modern DX
- **Animations:** GSAP or Framer Motion — for premium scroll animations
- **3D Elements:** Three.js or Spline — for interactive product views
- **Typography:** Variable fonts with fluid sizing
- **Images:** WebP/AVIF with blur-up lazy loading
- **Performance:** Core Web Vitals optimized, <2s load time

---

## KEY INSIGHT

The auto parts industry has a **massive design gap**. Most sites look like they were built in 2015. Even the "good" ones (Dorman, Summit) are just competent e-commerce — nothing memorable.

The real inspiration comes from **auto component BRANDS** (Brembo, Bosch, Aumovio) that treat their websites like brand experiences, not just catalogs.

**DCN's opportunity:** Be the first Colombian auto parts distributor with a website that looks like it belongs in 2030. The bar is SO low that even a moderately modern site would stand out dramatically. But we're not going for "moderately modern" — we're going for jaw-dropping.

---

## Sites That Were Inaccessible (Blocked/403)
- AutoZone (autozone.com) — blocked
- O'Reilly Auto Parts (oreillyauto.com) — blocked
- Euro Car Parts (eurocarparts.com) — connection failed
- Autodoc (autodoc.de / autodoc.co.uk) — blocked
- CARiD (carid.com) — blocked
- Mister Auto (mister-auto.com) — blocked
- FCP Euro (fcpeuro.com) — blocked
- DENSO (denso.com) — blocked
- DCN Autopartes (dcnautopartes.com) — server error 500
