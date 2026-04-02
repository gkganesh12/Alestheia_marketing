# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Aletheia is a single-page marketing website for an AI agency and cybersecurity company. It's a React + Vite app with a dark-mode, premium agency aesthetic (cyan/purple color scheme). The site showcases services, SaaS products (Inscrape, Nirvana, SwarmScope), and drives consultation leads.

## Commands

- `npm run dev` — Start dev server with HMR
- `npm run build` — Production build (outputs to `dist/`)
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint

## Architecture

- **Single-page app** with no routing — all sections render in `App.jsx` as a vertical scroll layout
- **Component structure**: Each section is a self-contained component pair (`ComponentName.jsx` + `ComponentName.css`) in `src/components/`
- **Section order** (top to bottom): Navbar → Hero → Clients → Services → Products → Industries → Testimonials → FAQ → CTA → Footer
- **Scroll animations**: `App.jsx` sets up an `IntersectionObserver` that adds a `visible` class to `.reveal` elements when they enter the viewport
- **Styling**: Plain CSS (no CSS-in-JS or utility framework). Global styles in `src/index.css`, component styles co-located with components
- **Font**: Sora (loaded via Google Fonts in `index.html`)

## Design System

Design tokens and section specs are documented in `System_design.md`. Key values:
- Background: `#0a0a0a`, Primary accent (cyan): `#00e5ff`, Secondary (purple): `#7c3aed`
- Body text: `#a1a1aa`, Headings: `#ffffff`

Full product requirements are in `PRD.md`.

## ESLint Config

- Uses flat config (`eslint.config.js`)
- `no-unused-vars` ignores variables starting with uppercase or underscore (`varsIgnorePattern: '^[A-Z_]'`)
- React Hooks and React Refresh plugins enabled
