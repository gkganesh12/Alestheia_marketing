# Aletheia Design System & Section Reference

**Version:** 1.0
**Last Updated:** March 26, 2026
**Design Pattern:** Inspired by BetaCraft.com — dark-mode agency aesthetic

---

## 1. Color Palette

### Core Colors

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Background** | `#0a0a0a` | `rgb(10, 10, 10)` | Page background, primary surface |
| **Surface** | `rgba(255,255,255,0.03)` | — | Cards, elevated containers |
| **Surface Hover** | `rgba(255,255,255,0.05)` | — | Card hover states, glassmorphic panels |
| **Border** | `rgba(255,255,255,0.06)` | — | Default card/section borders |
| **Border Hover** | `rgba(255,255,255,0.12)` | — | Interactive hover borders |
| **Divider** | `rgba(255,255,255,0.05)` | — | Section separators, footer top border |

### Text Colors

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Heading** | `#ffffff` | `rgb(255, 255, 255)` | All headings (h1–h4), strong text |
| **Body** | `#a1a1aa` | `rgb(161, 161, 170)` | Default body text, descriptions |
| **Muted** | `#71717a` | `rgb(113, 113, 122)` | Subheadings, secondary descriptions |
| **Faint** | `#52525b` | `rgb(82, 82, 91)` | Stat labels, card subtitles, timestamps |
| **Disabled** | `#3f3f46` | `rgb(63, 63, 70)` | Footer copyright, terminal dimmed text |

### Accent / Brand Colors

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Primary (Cyan)** | `#00e5ff` | `rgb(0, 229, 255)` | CTA buttons, links, section labels, accent text, glow effects |
| **Primary Hover** | `#00b8d4` | `rgb(0, 184, 212)` | Button hover state |
| **Secondary (Purple)** | `#7c3aed` | `rgb(124, 58, 237)` | Gradient endpoint, Nirvana accent |
| **Secondary Light** | `#a78bfa` | `rgb(167, 139, 250)` | Purple icon/text lighter variant |

### Product-Specific Accent Colors

| Product | Accent Hex | Icon BG | Usage |
|---------|-----------|---------|-------|
| **Inscrape** | `#00e5ff` | `rgba(0,229,255,0.1)` | Card top border, icon highlight |
| **Nirvana** | `#7c3aed` | `rgba(124,58,237,0.1)` | Card top border, icon highlight |
| **SwarmScope** | `#f59e0b` | `rgba(245,158,11,0.1)` | Card top border, icon highlight |

### Semantic Colors

| Token | Hex | Usage |
|-------|-----|-------|
| **Success** | `#22c55e` | Deployment success, "Active" badges |
| **Warning / Amber** | `#fbbf24` | SwarmScope icons, amber highlights |
| **Danger / Red** | `#f87171` | Threat intel icon, alert states |

### Gradients

| Name | Value | Usage |
|------|-------|-------|
| **Brand Gradient** | `linear-gradient(135deg, #00e5ff, #7c3aed)` | Logo icon, avatar circles, stat numbers, rotating text |
| **CTA Background** | `linear-gradient(180deg, rgba(0,229,255,0.03) 0%, rgba(10,10,10,1) 100%)` | CTA section top glow |
| **Orb Radial** | `radial-gradient(circle at 35% 35%, rgba(0,229,255,0.15), rgba(124,58,237,0.15), transparent 70%)` | Hero sphere visual |
| **Orb Conic** | `conic-gradient(from 0deg, transparent, rgba(0,229,255,0.3), transparent, rgba(124,58,237,0.3), transparent)` | Orb rotating ring |

### Glow / Shadow Effects

| Name | Value | Usage |
|------|-------|-------|
| **Button Glow** | `box-shadow: 0 0 25px rgba(0,229,255,0.3)` | Primary CTA default |
| **Button Glow Hover** | `box-shadow: 0 0 40px rgba(0,229,255,0.5)` | Primary CTA hover |
| **Nav CTA Glow** | `box-shadow: 0 0 20px rgba(0,229,255,0.25)` | Navbar button |
| **Text Glow** | `text-shadow: 0 0 40px rgba(0,229,255,0.15)` | Hero heading |
| **Node Glow** | `box-shadow: 0 0 20px rgba(0,229,255,0.5)` | Process node center dot |
| **Label Dot Glow** | `box-shadow: 0 0 12px #00e5ff` | Section label indicator dot |

---

## 2. Typography

### Font Family

| Property | Value |
|----------|-------|
| **Primary** | `'Sora', system-ui, sans-serif` |
| **Monospace** | `monospace` (deployment terminal block) |

### Font Scale

| Element | Size | Weight | Line Height | Color |
|---------|------|--------|-------------|-------|
| **Hero H1** | `clamp(3rem, 5.5vw, 4.5rem)` | 800 | 1.05 | `#fff` |
| **Section Heading** | `clamp(2rem, 4vw, 3.2rem)` | 700 | 1.2 | `#fff` |
| **Step Number** | `clamp(5rem, 10vw, 8rem)` | 800 | 1.0 | `rgba(255,255,255,0.03)` |
| **Step Title** | `1.6rem` | 700 | — | `#fff` |
| **Product Title** | `1.4rem` | 700 | — | `#fff` |
| **Industry Title** | `1.1rem` | 600 | — | `#fff` |
| **Body / Description** | `1.05rem` | 400 | 1.7 | `#a1a1aa` or `#71717a` |
| **Section Label** | `0.8rem` | 600 | — | `#00e5ff` (uppercase, 2px letter-spacing) |
| **Nav Links** | `0.9rem` | 400 | — | `#a1a1aa` |
| **Tags / Badges** | `0.78rem` | 500–600 | — | `#a1a1aa` or `#00e5ff` |
| **Logo Text** | `1.3rem` | 700 | — | `#fff` (uppercase, 3px letter-spacing) |
| **Footer Heading** | `0.85rem` | 600 | — | `#fff` (uppercase, 1px letter-spacing) |
| **Footer Links** | `0.88rem` | 400 | — | `#52525b` |
| **Copyright** | `0.82rem` | 400 | — | `#3f3f46` |

---

## 3. Spacing & Layout

| Property | Value |
|----------|-------|
| **Max Container Width** | `1280px` |
| **Container Padding** | `0 2rem` |
| **Section Padding** | `7rem 0` (main sections), `5rem 0` (clients) |
| **Hero Padding** | `8rem 0 4rem` |
| **Footer Padding** | `4rem 0 2rem` |
| **Card Padding** | `2rem – 2.5rem` |
| **Process Step Padding** | `4rem 0` |
| **Grid Gap (Hero)** | `4rem` |
| **Grid Gap (Products)** | `2rem` |
| **Grid Gap (Industries)** | `1.5rem` |
| **Grid Gap (Footer)** | `3rem` |

---

## 4. Border Radius Tokens

| Element | Radius |
|---------|--------|
| **Buttons (Primary/Secondary)** | `10px` |
| **Nav CTA** | `8px` |
| **Cards (Product/Industry/Testimonial)** | `14px – 16px` |
| **Tags / Badges** | `50px` (pill shape) |
| **Logo Icon** | `8px` |
| **Product Icon** | `14px` |
| **Float Cards** | `12px` |
| **Marquee Items** | `12px` |
| **Social Links** | `8px` |
| **Orb / Avatars** | `50%` (circle) |

---

## 5. Animations

| Name | Duration | Easing | Description |
|------|----------|--------|-------------|
| **orb-rotate** | `20s / 8s / 15s` | `linear` | Continuous rotation of hero orb layers |
| **float-card** | `6s` | `ease-in-out` | Floating cards bob up 12px then back |
| **pulse-dot** | `2s` | default | Hero badge dot fades in/out |
| **marquee** | `30s` | `linear` | Client logos scroll left continuously |
| **scroll-reveal** | `0.8s` | `cubic-bezier(0.16, 1, 0.3, 1)` | Elements fade up from 40px below |
| **rotating-text** | `2.5s interval` | `0.3s ease` | Hero text cycles through words |
| **navbar-bg** | `0.3s` | default | Navbar opacity changes on scroll |

---

## 6. Section-by-Section Breakdown

### 6.1 Navbar

| Property | Value |
|----------|-------|
| **Position** | Fixed, top: 0, full-width, z-index: 1000 |
| **Background** | `rgba(10,10,10,0.8)` with `backdrop-filter: blur(20px)` |
| **On Scroll** | Background becomes `rgba(10,10,10,0.95)` |
| **Border** | Bottom: `1px solid rgba(255,255,255,0.05)` |
| **Layout** | Flexbox, space-between |
| **Logo** | Gradient icon (36x36px, 8px radius) + uppercase text |
| **Links** | Services, Products, Industries, Testimonials, FAQ |
| **CTA Button** | "Get in Touch" — cyan bg, dark text, glow shadow |
| **Mobile** | Hamburger toggle, vertical slide-down menu |

### 6.2 Hero Section

| Property | Value |
|----------|-------|
| **Height** | `min-height: 100vh` |
| **Layout** | 2-column grid (text left, visual right) |
| **Badge** | Pill with pulsing cyan dot: "AI-Powered Cyber Solutions" |
| **Headline** | "We Build & [rotating] That Wins" — rotating gradient text |
| **Rotating Words** | Deploy AI, Ship Fast, Stay Secure, Scale Smart |
| **Description** | Muted gray text, max-width 520px |
| **Buttons** | Primary (cyan) + Secondary (ghost/outline) |
| **Stats** | 3 inline stats: 100+ Projects, 3 SaaS Products, 99.9% Uptime |
| **Visual** | 420px animated orb with 4 floating glassmorphic cards |
| **Float Cards** | AI Engineering, Cyber Defense, SaaS Products, Threat Intel |
| **Responsive** | Visual hidden on tablet, single column |

### 6.3 Clients / Trusted By Section

| Property | Value |
|----------|-------|
| **Borders** | Top + bottom `1px solid rgba(255,255,255,0.05)` |
| **Heading** | "Startups and enterprises building with AI" |
| **Marquee** | Infinite horizontal scroll (30s), 16 items duplicated |
| **Marquee Items** | Emoji + company name in glassmorphic pill cards |
| **Stats Row** | 3 large gradient numbers: 100+, 5M+, 99% |

### 6.4 Services / Process Section

| Property | Value |
|----------|-------|
| **Label** | "Our Services" |
| **Heading** | "How We Help You Succeed" |
| **Layout** | 4 process steps, each a 2-column grid |
| **Step Numbers** | Giant faint numbers: 01, 02, 03, 04 |
| **Step Visuals** | Node tree (01, 02), deployment terminal (03), team cards (04) |
| **Tags** | Pill-shaped capability labels |
| **Divider** | Each step separated by `1px solid rgba(255,255,255,0.04)` |
| **Steps** | 1. Understanding Your Mission — 2. Architecting AI Solutions — 3. Engineering & Deploying — 4. Scaling & Protecting |

### 6.5 Products Section

| Property | Value |
|----------|-------|
| **Background** | Slightly lighter: `rgba(255,255,255,0.01)` |
| **Layout** | 3-column grid |
| **Cards** | Glassmorphic with hidden top accent border on hover |
| **Hover** | Card lifts 4px, top gradient line appears |
| **Products** | Inscrape (cyan), Nirvana (purple), SwarmScope (amber) |
| **Card Structure** | Emoji icon (56x56) > Title > Description > "Learn more" link |

### 6.6 Industries Section

| Property | Value |
|----------|-------|
| **Layout** | Auto-fit grid, min 240px columns |
| **Cards** | 5 industry cards with emoji icons |
| **Hover** | Border turns cyan, background gets subtle cyan tint |
| **Industries** | Healthcare, Finance, Defense & Gov, Legal, Supply Chain |

### 6.7 Testimonials Section

| Property | Value |
|----------|-------|
| **Background** | `rgba(255,255,255,0.01)` |
| **Layout** | Auto-fit grid, min 340px columns |
| **Cards** | Italic blockquote + author row (gradient avatar + name/role) |
| **Authors** | James Chen (CTO), Rachel Moreno (VP Eng), David Kapoor (Founder) |

### 6.8 FAQ Section

| Property | Value |
|----------|-------|
| **Layout** | Centered, max-width 760px |
| **Accordion** | Click to expand, only one open at a time |
| **Toggle Icon** | + / - in cyan (#00e5ff) |
| **Animation** | max-height transition 0.4s |
| **Questions** | 6 items covering specialization, process, team augmentation, industries, tech stack, security |

### 6.9 CTA Section

| Property | Value |
|----------|-------|
| **Background** | Subtle cyan gradient fading to dark |
| **Layout** | Centered text |
| **Heading** | "Ready to Transform Your Digital Future?" (accent word) |
| **Buttons** | Primary + Secondary |
| **Badges** | 3 trust signals with cyan dots: Free consultation, No commitment, 24h response |

### 6.10 Footer

| Property | Value |
|----------|-------|
| **Border** | Top: `1px solid rgba(255,255,255,0.05)` |
| **Layout** | 4-column grid (brand 2fr + 3 link columns 1fr each) |
| **Brand** | Logo + tagline |
| **Columns** | Services (5 links), Products (3 links), Company (4 links) |
| **Bottom Bar** | Copyright + social links (X, LinkedIn, GitHub) |
| **Social Icons** | 36x36px glassmorphic boxes with hover glow |

---

## 7. Responsive Breakpoints

| Breakpoint | Changes |
|------------|---------|
| **<= 1024px** | Hero visual hidden, process visuals hidden, product grid to 1-col, footer to 2-col |
| **<= 768px** | Nav collapses to hamburger, hero h1 shrinks to 2.5rem, stats stack vertically, footer to 1-col, testimonials to 1-col |

---

## 8. Glassmorphism Pattern

Used consistently throughout the site for elevated surfaces:

```css
background: rgba(255,255,255,0.03–0.05);
backdrop-filter: blur(10px);
border: 1px solid rgba(255,255,255,0.06–0.08);
border-radius: 12–16px;
```

This creates the semi-transparent frosted-glass look that defines the Aletheia visual identity.
