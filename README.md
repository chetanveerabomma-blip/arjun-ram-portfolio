# Arjun Ram — Responsive Bento Portfolio (HTML5, Modern CSS3, WCAG 2.1 AA)

A minimal, multi-page personal portfolio for **Arjun Ram** styled with pure modern CSS3 (CSS Grid with named bento areas, Flexbox components, fluid `clamp()` typography, scroll-driven micro-interactions, glassmorphic sticky header, and light/dark theme switching). Built with zero build step and zero frameworks, deployable directly to Vercel as a static site.

## Structure

```text
/
├── index.html          # Home: 6-area bento grid (intro, about, stats, skills, projects, contact CTA)
├── about.html          # About: portrait + bio, working principles, skills, timeline, education
├── projects.html       # Projects: responsive auto-fit card gallery with hover/focus link reveal
├── contact.html        # Contact: accessible form with :user-invalid, :focus-within, aria-live status
├── css/
│   └── style.css       # Reset → Variables → Base → Layout → Components → Utilities → Media Queries
├── js/
│   ├── theme.js        # Accessible light/dark toggle (localStorage + OS sync) & mobile menu toggle
│   └── main.js         # Accessible progressive-enhancement contact form validation
├── images/             # Geometric SVGs & favicon with explicit width/height attributes
├── vercel.json         # Static hosting headers & caching for Vercel deployment
├── robots.txt          # Search engine crawl rules + sitemap location
├── sitemap.xml         # XML sitemap for all 4 pages
└── README.md
```

## Responsive Breakpoints (Mobile-First)

Base styles target `320px+` single-column mobile with touch targets ≥ `44×44px` and zero horizontal scroll. Progressive `min-width` enhancements:

| Breakpoint | Target | Home Bento Grid | Navigation |
| --- | --- | --- | --- |
| `< 600px` | Small & standard phones (`320px+`) | 1 column (`intro → about → stats → skills → projects → contact`) | Collapsible hamburger menu (`aria-expanded`) |
| `>= 600px` | Large phones / small tablets | 1 column; 2-column form name/email row & bio tiles | Collapsible hamburger menu |
| `>= 768px` | Tablets | 2-column bento grid (`intro`, `about`, `stats \| skills`, `projects`, `contact`) | Inline horizontal nav with animated underline |
| `>= 1024px` | Laptops | 6-column asymmetric bento grid (`intro`, `about \| stats`, `skills`, `projects`, `contact`); wide featured project split | Inline horizontal nav |
| `>= 1440px` | Large desktops | Container capped at `max-width: 84rem` (`1344px`) with refined rhythm | Inline horizontal nav |

## CSS Custom Properties (`css/style.css`)

All design tokens live on `:root`, with dark-mode overrides under `@media (prefers-color-scheme: dark)` (when no manual light override is set) and `[data-theme="dark"]`.

| Token | Light Mode | Dark Mode | Purpose |
| --- | --- | --- | --- |
| `--bg` | `#f4f7fc` | `#080d17` | Page background canvas |
| `--surface` | `#ffffff` | `#111827` | Card & header/footer surface |
| `--surface-2` | `#edf2f9` | `#192235` | Nested tiles, tags, inputs, stat blocks |
| `--text` | `#0f172a` | `#f8fafc` | Primary readable text (17:1+ contrast) |
| `--text-muted` | `#475569` | `#a6b4ca` | Secondary text (6.9:1+ contrast) |
| `--border` | `rgba(15, 23, 42, 0.11)` | `rgba(248, 250, 252, 0.10)` | Soft card/section border |
| `--accent` | `#1d4ed8` | `#93c5fd` | Primary brand accent (6.7:1+ light / 9.8:1+ dark) |
| `--accent-contrast` | `#ffffff` | `#080d17` | Text on solid accent surfaces |
| `--shadow` | Layered soft slate shadow | Layered deep dark shadow | Card resting elevation |
| `--radius` | `1.25rem` (`20px`) | `1.25rem` (`20px`) | Default bento card radius |
| `--space-1` … `--space-8` | `0.25rem` … `4.5rem` | — | Consistent spacing scale |
| `--font-sans` | `"Plus Jakarta Sans", system-ui, ...` | — | Primary Google Font + system fallbacks |
| `--fs-sm` … `--fs-3xl` | `clamp(...)` fluid scale | — | Responsive type hierarchy |

## How Theme Switching Works

1. **System Default:** On first visit, an inline script in `<head>` checks `localStorage.getItem("theme")`. If none is saved, it reads `prefers-color-scheme: dark` and sets `data-theme="dark"` or `data-theme="light"` on `<html>` **before first paint** (no flash of wrong theme).
2. **Manual Toggle:** Clicking the sun/moon button (`#theme-toggle`) flips `data-theme`, updates `aria-pressed` and `aria-label`, and saves the choice to `localStorage`.
3. **Smooth Transitions:** `background-color`, `color`, and `border-color` animate smoothly over `320ms` — automatically disabled when `@media (prefers-reduced-motion: reduce)` is enabled.
4. **Resetting to System Preference:** Open browser DevTools console and run `localStorage.removeItem("theme")`, then reload.

## Running Locally & Deploying to Vercel

### Local Preview
```bash
python -m http.server 8080
```
Open `http://localhost:8080`.

### Deploy to Vercel
```bash
npx vercel --prod
```
No build command is required — Vercel serves the static HTML, CSS, JS, and SVG assets directly using `vercel.json` for security headers and caching.

## Placeholder Details to Personalize

Search for `CUSTOMIZE` or `arjunram.example.com` across the HTML files, `robots.txt`, `sitemap.xml`, and `js/main.js` to replace placeholder email, domain, location, and repository links with your live URLs.
