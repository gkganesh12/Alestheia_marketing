# Product Requirements Document (PRD)

## Aletheia — Company Website

**Document Version:** 1.0
**Date:** March 26, 2026
**Author:** Aletheia Product Team
**Status:** Approved for Development

---

## 1. Executive Summary

Aletheia is an AI agency and SaaS company operating at the intersection of artificial intelligence and cybersecurity. This PRD defines the requirements for the company's primary marketing website — a single-page, high-conversion site designed to communicate Aletheia's value proposition, showcase its services and products, and drive leads through consultation requests.

The website follows a dark-mode, premium agency aesthetic inspired by BetaCraft.com, adapted with a cyan-and-purple cyber/AI visual identity. It serves as the primary digital touchpoint for prospective clients, partners, and talent.

---

## 2. Product Vision & Goals

### 2.1 Vision

Position Aletheia as a premium, trust-worthy AI agency and SaaS provider through a website that communicates technical depth, cybersecurity expertise, and operational excellence — all within seconds of landing.

### 2.2 Business Goals

| Goal | Metric | Target |
|------|--------|--------|
| Lead generation | Free consultation requests per month | 50+ in first 90 days |
| Brand awareness | Unique visitors per month | 10,000+ in first 90 days |
| Product visibility | Click-throughs to product pages | 15% of visitors |
| Talent attraction | Career page visits | 5% of visitors |
| Credibility | Time on site | >2 minutes average |

### 2.3 User Goals

Visitors should be able to:

- Understand what Aletheia does within 5 seconds of landing
- See the full range of services and how the engagement process works
- Learn about the three SaaS products (Inscrape, Nirvana, SwarmScope)
- Read social proof from real clients
- Get answers to common questions without contacting sales
- Reach out for a free consultation with minimal friction

---

## 3. Target Audience

### 3.1 Primary Personas

**Startup Founder / CTO (Early-Stage)**
Age 28–45. Needs to build an AI-powered product or add AI capabilities to an existing product. Budget-conscious but values speed-to-market. Looking for a technical partner, not just a vendor.

**VP of Engineering / CTO (Scale-Up)**
Age 35–55. Runs a growing engineering org. Needs team augmentation, cybersecurity hardening, or AI integration. Values reliability, process maturity, and on-time delivery.

**Enterprise Decision Maker (CISO / CTO)**
Age 40–60. Oversees technology and security at a large organization. Evaluates vendors on compliance, track record, and industry-specific expertise. Risk-averse, needs strong social proof.

### 3.2 Secondary Personas

**SaaS Buyer** — Evaluating Inscrape, Nirvana, or SwarmScope as standalone products.
**Job Seeker** — AI engineers, security analysts, and DevSecOps professionals looking at career opportunities.

---

## 4. Product Scope

### 4.1 In Scope (v1.0)

| Feature | Priority | Status |
|---------|----------|--------|
| Single-page marketing website | P0 | Built |
| Responsive design (mobile + tablet + desktop) | P0 | Built |
| Hero section with animated rotating text | P0 | Built |
| Client trust section with scrolling marquee | P0 | Built |
| 4-step service process breakdown | P0 | Built |
| SaaS product showcase (3 products) | P0 | Built |
| Industry verticals section | P1 | Built |
| Client testimonials | P0 | Built |
| FAQ accordion | P1 | Built |
| CTA section with contact link | P0 | Built |
| Sticky navigation with blur backdrop | P0 | Built |
| Full footer with link architecture | P1 | Built |
| Scroll-reveal animations | P1 | Built |
| Mobile hamburger menu | P0 | Built |
| Dark theme with glassmorphism design system | P0 | Built |

### 4.2 Out of Scope (Future Phases)

| Feature | Phase | Notes |
|---------|-------|-------|
| Blog / content hub | v1.1 | Requires CMS integration |
| Case studies with detail pages | v1.1 | Need client approval for content |
| Individual product landing pages | v1.2 | Separate sub-sites for each SaaS |
| Career board with job listings | v1.1 | Integrate with ATS |
| Contact form with backend | v1.1 | Currently mailto link |
| Analytics & tracking | v1.0.1 | GA4 / Mixpanel integration |
| SEO metadata & sitemap | v1.0.1 | Technical SEO pass |
| Cookie consent banner | v1.0.1 | GDPR/CCPA compliance |
| Multi-language support | v2.0 | Internationalization |
| Dark/light mode toggle | v2.0 | Currently dark-only |

---

## 5. Information Architecture

### 5.1 Page Structure (Top-to-Bottom)

```
1. Navbar (fixed)
   ├── Logo
   ├── Nav Links: Services | Products | Industries | Testimonials | FAQ
   └── CTA: "Get in Touch"

2. Hero
   ├── Badge: "AI-Powered Cyber Solutions"
   ├── Headline: "We Build & [Deploy AI / Ship Fast / Stay Secure / Scale Smart] That Wins"
   ├── Description
   ├── CTAs: "Let's Talk" + "See How We Work"
   ├── Stats: 100+ Projects | 3 SaaS Products | 99.9% Uptime
   └── Visual: Animated orb with floating service cards

3. Clients / Trust Section
   ├── Heading: "Startups and enterprises building with AI"
   ├── Scrolling logo marquee (8 companies, duplicated)
   └── Stats: 100+ projects | 5M+ endpoints | 99% satisfaction

4. Services / Process (4 steps)
   ├── 01: Understanding Your Mission
   ├── 02: Architecting AI Solutions
   ├── 03: Engineering & Deploying
   └── 04: Scaling & Protecting

5. Products
   ├── Inscrape (web intelligence)
   ├── Nirvana (workflow automation)
   └── SwarmScope (threat intelligence)

6. Industries
   ├── Healthcare
   ├── Finance
   ├── Defense & Gov
   ├── Legal
   └── Supply Chain

7. Testimonials
   ├── James Chen, CTO @ SecureStack
   ├── Rachel Moreno, VP Eng @ VoltEdge
   └── David Kapoor, Founder @ NeuralPath

8. FAQ (6 questions, accordion)

9. CTA / Contact
   ├── Heading: "Ready to Transform Your Digital Future?"
   ├── CTAs: "Get in Touch" + "Explore Services"
   └── Trust badges: Free consultation | No commitment | 24h response

10. Footer
    ├── Brand + tagline
    ├── Services links (5)
    ├── Products links (3)
    ├── Company links (4)
    └── Copyright + Social: X, LinkedIn, GitHub
```

### 5.2 Navigation Map

| Nav Item | Target | Type |
|----------|--------|------|
| Services | `#services` | Scroll anchor |
| Products | `#products` | Scroll anchor |
| Industries | `#industries` | Scroll anchor |
| Testimonials | `#testimonials` | Scroll anchor |
| FAQ | `#faq` | Scroll anchor |
| Get in Touch | `#contact` | Scroll anchor |
| Let's Talk | `#contact` | Scroll anchor |
| Get in Touch (CTA) | `mailto:hello@aletheia.ai` | Email |

---

## 6. Functional Requirements

### 6.1 Navigation

| ID | Requirement | Priority |
|----|-------------|----------|
| NAV-01 | Navbar must remain fixed at top on all viewport sizes | P0 |
| NAV-02 | Navbar background must transition from semi-transparent to opaque on scroll (>50px) | P1 |
| NAV-03 | Navbar must use backdrop-filter blur for glassmorphic effect | P1 |
| NAV-04 | All nav links must smooth-scroll to their target sections | P0 |
| NAV-05 | On mobile (<768px), nav links collapse into hamburger menu | P0 |
| NAV-06 | Hamburger menu must toggle open/close with slide-down animation | P0 |

### 6.2 Hero Section

| ID | Requirement | Priority |
|----|-------------|----------|
| HERO-01 | Hero must occupy full viewport height (min-height: 100vh) | P0 |
| HERO-02 | Rotating text must cycle through 4 phrases every 2.5 seconds with fade animation | P1 |
| HERO-03 | Animated orb must rotate continuously with multi-layered rings | P2 |
| HERO-04 | 4 floating service cards must animate with staggered bobbing | P2 |
| HERO-05 | Primary CTA must link to contact section | P0 |
| HERO-06 | Hero stats must display 3 key metrics inline | P0 |
| HERO-07 | On tablet/mobile, orb visual must be hidden to preserve readability | P0 |

### 6.3 Clients Section

| ID | Requirement | Priority |
|----|-------------|----------|
| CLI-01 | Logo marquee must scroll infinitely left (30s duration) | P1 |
| CLI-02 | Marquee must contain 8 placeholder companies, duplicated for seamless loop | P1 |
| CLI-03 | Stats row must display 3 gradient-styled large numbers | P1 |

### 6.4 Services Section

| ID | Requirement | Priority |
|----|-------------|----------|
| SVC-01 | 4 process steps must render in order with giant numbered indicators (01–04) | P0 |
| SVC-02 | Each step must have a 2-column layout: text (left) + visual (right) | P0 |
| SVC-03 | Step visuals must include: node tree (01, 02), terminal (03), team cards (04) | P1 |
| SVC-04 | Service tags must render as pill-shaped badges | P1 |
| SVC-05 | Each step must animate into view via scroll-reveal (IntersectionObserver) | P1 |
| SVC-06 | On tablet/mobile, visuals are hidden and layout becomes single-column | P0 |

### 6.5 Products Section

| ID | Requirement | Priority |
|----|-------------|----------|
| PRD-01 | 3 product cards must display in a grid | P0 |
| PRD-02 | Each card must have a unique accent color (cyan, purple, amber) | P1 |
| PRD-03 | On hover, cards must lift 4px and reveal top accent border with gradient | P1 |
| PRD-04 | Each card must have: icon, title, description, and "Learn more" link | P0 |
| PRD-05 | Grid collapses to single column on tablet/mobile | P0 |

### 6.6 Industries Section

| ID | Requirement | Priority |
|----|-------------|----------|
| IND-01 | 5 industry cards in responsive auto-fit grid (min 240px) | P0 |
| IND-02 | Cards must show hover state: cyan border + tinted background | P1 |
| IND-03 | Each card has: emoji icon, title, description | P0 |

### 6.7 Testimonials

| ID | Requirement | Priority |
|----|-------------|----------|
| TST-01 | 3 testimonial cards in responsive grid | P0 |
| TST-02 | Each card: italic blockquote + author info (gradient avatar, name, role) | P0 |
| TST-03 | Cards must animate in via scroll-reveal | P1 |

### 6.8 FAQ

| ID | Requirement | Priority |
|----|-------------|----------|
| FAQ-01 | 6 FAQ items in accordion format | P0 |
| FAQ-02 | Only one FAQ may be open at a time (exclusive toggle) | P1 |
| FAQ-03 | Expand/collapse must animate via max-height transition (0.4s) | P1 |
| FAQ-04 | Toggle icon: "+" when closed, "-" when open, styled in cyan | P1 |

### 6.9 CTA Section

| ID | Requirement | Priority |
|----|-------------|----------|
| CTA-01 | Section must have subtle top-gradient background glow | P2 |
| CTA-02 | Primary CTA must link to email (hello@aletheia.ai) | P0 |
| CTA-03 | 3 trust badges displayed inline with cyan dot indicators | P1 |

### 6.10 Footer

| ID | Requirement | Priority |
|----|-------------|----------|
| FTR-01 | 4-column grid: brand (2fr) + 3 link columns (1fr each) | P0 |
| FTR-02 | Footer links must highlight to cyan on hover | P1 |
| FTR-03 | Social links (X, LinkedIn, GitHub) in glassmorphic icon boxes | P1 |
| FTR-04 | Copyright line: "2026 Aletheia, Inc." | P0 |
| FTR-05 | Responsive: 2-col on tablet, 1-col on mobile | P0 |

---

## 7. Non-Functional Requirements

### 7.1 Performance

| ID | Requirement | Target |
|----|-------------|--------|
| PERF-01 | First Contentful Paint (FCP) | < 1.5s |
| PERF-02 | Largest Contentful Paint (LCP) | < 2.5s |
| PERF-03 | Cumulative Layout Shift (CLS) | < 0.1 |
| PERF-04 | Total page weight (uncompressed) | < 100KB (current: ~35KB) |
| PERF-05 | Zero external JS dependencies | Maintained |
| PERF-06 | Single HTTP request for page load (self-contained HTML) | Maintained |

### 7.2 Accessibility

| ID | Requirement | Target |
|----|-------------|--------|
| A11Y-01 | Semantic HTML structure (nav, main, section, footer) | Implemented |
| A11Y-02 | Skip-to-main-content link | To add |
| A11Y-03 | Sufficient color contrast (WCAG AA) for text on dark background | To audit |
| A11Y-04 | Keyboard navigable FAQ accordion | To verify |
| A11Y-05 | ARIA labels on interactive elements | To add |
| A11Y-06 | Reduced motion preference support | To add |

### 7.3 Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Mobile Safari (iOS) | 14+ |
| Chrome Mobile (Android) | 90+ |

### 7.4 Security

| ID | Requirement |
|----|-------------|
| SEC-01 | No user data collected on v1.0 (no forms, no cookies) |
| SEC-02 | All external resources loaded over HTTPS |
| SEC-03 | CSP headers to be configured on deployment |
| SEC-04 | No inline event handlers beyond essential toggle (to refactor) |

---

## 8. Content Requirements

### 8.1 Brand Voice

Aletheia's website copy should be: technical but accessible, confident without being arrogant, concise and action-oriented, security-conscious in tone. Avoid: jargon overload, vague buzzwords without substance, overly salesy language.

### 8.2 Key Messaging

| Section | Primary Message |
|---------|----------------|
| Hero | "We build AI that wins — and protect everything around it." |
| Services | "A proven 4-step process from strategy to scale." |
| Products | "Three proprietary SaaS tools giving you an unfair advantage." |
| Industries | "Deep expertise across regulated, high-stakes sectors." |
| Testimonials | "Trusted by CTOs, founders, and engineering leaders." |
| CTA | "Free consultation, no commitment, response within 24 hours." |

### 8.3 Content Inventory

| Content Type | Count | Status |
|-------------|-------|--------|
| Hero headline + description | 1 | Written |
| Service process steps | 4 | Written |
| Product descriptions | 3 | Written |
| Industry descriptions | 5 | Written |
| Testimonials | 3 | Placeholder (need real quotes) |
| FAQ items | 6 | Written |
| CTA copy | 1 | Written |
| Footer links | 15 | Mapped |

---

## 9. Technical Architecture

### 9.1 Current Implementation

| Aspect | Detail |
|--------|--------|
| **Framework** | Vanilla HTML/CSS/JS (zero dependencies) |
| **Styling** | Embedded CSS with custom properties |
| **Font** | Google Fonts — Sora (300–800 weights) |
| **Animations** | CSS keyframes + JS IntersectionObserver |
| **Interactivity** | FAQ accordion, rotating hero text, navbar scroll, hamburger menu |
| **File Size** | ~35KB single HTML file |
| **Hosting Ready** | Any static host (Vercel, Netlify, Cloudflare Pages, S3) |

### 9.2 Recommended Tech Stack (Production)

| Layer | Recommendation | Rationale |
|-------|---------------|-----------|
| Framework | Next.js 14+ (App Router) | SSG/SSR, image optimization, routing |
| Styling | Tailwind CSS | Matches design token system, utility-first |
| CMS | Sanity or Contentful | Blog, case studies, FAQ content management |
| Hosting | Vercel | Edge deployment, analytics, preview builds |
| Analytics | Mixpanel + GA4 | User behavior + traffic analytics |
| Forms | Resend + React Email | Consultation request form backend |
| Monitoring | Sentry | Error tracking |

---

## 10. SaaS Products — Overview

### 10.1 Inscrape

| Attribute | Detail |
|-----------|--------|
| **Category** | Web Intelligence Platform |
| **Tagline** | "Extract, structure, and analyze data from any source at scale" |
| **Key Features** | AI-driven extraction, built-in compliance, anti-detection, structured output |
| **Target Users** | Data teams, market researchers, competitive intelligence analysts |
| **Accent Color** | Cyan (`#00e5ff`) |

### 10.2 Nirvana

| Attribute | Detail |
|-----------|--------|
| **Category** | Workflow Automation |
| **Tagline** | "Intelligent workflow automation that eliminates friction" |
| **Key Features** | Task orchestration, AI-powered decision trees, process optimization |
| **Target Users** | Operations teams, project managers, business process owners |
| **Accent Color** | Purple (`#7c3aed`) |

### 10.3 SwarmScope

| Attribute | Detail |
|-----------|--------|
| **Category** | Threat Intelligence & Monitoring |
| **Tagline** | "Real-time threat intelligence and anomaly detection" |
| **Key Features** | Swarm-intelligence algorithms, adaptive threat detection, digital perimeter monitoring |
| **Target Users** | Security teams, CISOs, SOC analysts |
| **Accent Color** | Amber (`#f59e0b`) |

---

## 11. Success Metrics & KPIs

### 11.1 Launch Metrics (First 30 Days)

| Metric | Target |
|--------|--------|
| Page loads | 5,000+ |
| Avg. session duration | >2 min |
| Bounce rate | <50% |
| CTA clicks (Let's Talk / Get in Touch) | >200 |
| Consultation requests | 20+ |
| Mobile vs. desktop split | Track baseline |

### 11.2 Growth Metrics (90 Days)

| Metric | Target |
|--------|--------|
| Organic traffic | 30% of total visits |
| Product section click-through | 15% of visitors |
| Returning visitors | 20%+ |
| Testimonials expanded to | 6+ real quotes |
| Blog launched | v1.1 shipped |

---

## 12. Risk Register

| Risk | Impact | Likelihood | Mitigation |
|------|--------|-----------|------------|
| Placeholder testimonials reduce credibility | High | Medium | Collect real client quotes before launch |
| No form backend limits lead capture | High | High | Implement Resend form in v1.0.1 |
| Missing SEO metadata hurts organic discovery | Medium | High | Add meta tags, OG tags, sitemap in v1.0.1 |
| Single-page limits future content scaling | Medium | Low | Migrate to Next.js in v1.2 |
| No analytics = flying blind | High | High | Add GA4/Mixpanel before launch |
| Accessibility gaps create legal exposure | Medium | Medium | Conduct WCAG AA audit in v1.0.1 |

---

## 13. Release Plan

| Phase | Scope | Timeline |
|-------|-------|----------|
| **v1.0** (Current) | Single-page site with all 10 sections, responsive, animated | Complete |
| **v1.0.1** | Analytics, SEO metadata, contact form, accessibility audit | Week 1-2 post-launch |
| **v1.1** | Blog/CMS integration, case studies, career page, real testimonials | Month 2 |
| **v1.2** | Next.js migration, individual product landing pages | Month 3-4 |
| **v2.0** | Internationalization, dark/light toggle, customer portal links | Month 6+ |

---

## 14. Appendix

### 14.1 Design Reference

The visual design is documented in the companion file: **aletheia-design-system.md**, which includes the complete color palette, typography scale, spacing tokens, animation specs, and section-by-section layout breakdowns.

### 14.2 File Manifest

| File | Description |
|------|-------------|
| `aletheia.html` | Complete single-page website (864 lines) |
| `aletheia-design-system.md` | Design system & section reference document |
| `aletheia-prd.md` | This document — Product Requirements Document |

### 14.3 Glossary

| Term | Definition |
|------|-----------|
| **Glassmorphism** | Semi-transparent frosted-glass UI pattern using backdrop-filter blur |
| **SaaS** | Software as a Service — cloud-hosted subscription products |
| **SOC** | Security Operations Center — 24/7 threat monitoring team |
| **DevSecOps** | Development + Security + Operations integrated practice |
| **CTA** | Call to Action — buttons/links that drive user conversion |
| **WCAG** | Web Content Accessibility Guidelines — accessibility standard |
| **SSG/SSR** | Static Site Generation / Server Side Rendering |