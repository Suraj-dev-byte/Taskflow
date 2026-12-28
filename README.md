# TaskFlow

A Jira- and Linear-inspired task and project management frontend built with **semantic HTML5**, **Tailwind CSS v4**, and **Vanilla JavaScript** (zero frameworks, zero external UI libraries, zero inline `<svg>` / `<path>` icons).

> **Status:** Active frontend build — Landing Page, Workspace Shell, My Tasks static UI, Dashboard template (unwired), and 9 UI design mockup images are complete. Interactive state, SPA routing, and remaining workspace pages are planned next.

---

## Preview

| Landing Page | Dashboard | My Tasks |
| :---: | :---: | :---: |
| ![TaskFlow Landing Page](./assets/images/01-landing-page.jpg) | ![TaskFlow Dashboard](./assets/images/02-dashboard.jpg) | ![TaskFlow My Tasks](./assets/images/03-my-tasks.jpg) |

Additional design references (Overview Board, Kanban Board, Projects, Activity, Settings, and UI Components/Modals — 9 images total, `00`–`08`) are available in [`assets/images/`](./assets/images).

---

## What's Completed

### Landing Page ([`index.html`](./index.html))
- **Responsive Navbar** ([`src/js/components/Navbar.js`](./src/js/components/Navbar.js)) — Sticky header with pure-CSS interlocking logo mark, centered links (`Features`, `About`, `Contact`), `Login` / `Get Started` actions, and accessible mobile hamburger drawer (`Escape`, outside-click, link-click, and resize handling).
- **Hero Section** — Two-column responsive layout (*"Manage Projects. Simplify Work."*) with CTA links to `./app.html#/dashboard` and `#features`, plus a pure-CSS TaskFlow dashboard preview card.
- **Features Section (`#features`)** — Responsive `1 / 2 / 3`-column grid of 6 cards with pure-CSS outline icons (*Project Management, Task Tracking, Kanban Boards, Progress Monitoring, Activity Tracking, Productivity*).
- **How It Works Section (`#about`)** — 3-step ordered workflow with desktop `→` connector arrows.
- **Call to Action Section (`#get-started`)** — Dark navy banner featuring a subtle drifting indigo/sky ambient glow and masked radial dot-grid background.
- **Footer** ([`src/js/components/footer.js`](./src/js/components/footer.js)) — Semantic `<footer>` with brand logo, navigation links, and copyright notice.
- **Subtle CSS-Only Animations** ([`src/css/style.css`](./src/css/style.css)) — Gentle float with occasional tilt/nudge on the hero preview card, soft aurora dashboard background, breathing progress bars, pulsing status dots, hover tilt + shiny light sweep on Feature and How It Works cards, and ambient glow drift on the CTA banner. All animations respect `prefers-reduced-motion: reduce`.

### Workspace Shell & Pages
- **App Shell** ([`app.html`](./app.html), [`src/js/app.js`](./src/js/app.js)) — Persistent dark navy sidebar ([`Sidebar.js`](./src/js/components/Sidebar.js)) that collapses into an accessible slide-over drawer on mobile/tablet (`< lg`), paired with a sticky topbar ([`Topbar.js`](./src/js/components/Topbar.js)) featuring breadcrumb, search bar (`⌘K`), notification indicator, profile avatar, and `+ Create New` button.
- **Dashboard Template (unwired)** ([`pages/Dashboard.js`](./pages/Dashboard.js)) — Static HTML template for the greeting header, 4 KPI stat cards (*Total Projects, Total Tasks, Completed Tasks, Overdue Tasks*), Overall Task Progress bar with status breakdown pills, Recent Projects, Upcoming Deadlines, and Recent Activity (`function dashboard()` is not yet exported, imported, or rendered in `app.html`).
- **My Tasks UI (static markup)** ([`app.html`](./app.html) `<main>`) —
  - Page header with task count badge and `+ Add Task` action.
  - Responsive search, filter & sort toolbar (`Project`, `Status`, `Priority`, `Sort`) using native `<select>` controls with polished closed/open states (progressive enhancement via `@supports (appearance: base-select)` in Chromium 135+, with graceful OS fallback on Firefox/Safari).
  - Accessible 8-row task table (`scope="col"` / `scope="row"`, descriptive checkbox & trigger labels, offline initials avatars, semantic `<time>`, color-coded status and priority pills).
  - Single reusable hidden actions menu (`#task-actions-menu`) placed outside the `overflow-x-auto` wrapper to avoid clipping, ready for dynamic positioning and full ARIA menu keyboard support.
  - Routing-ready pagination footer (`#/my-tasks?page=1|2|3`) with genuinely disabled Previous button and `data-page*` hooks.

### Accessibility, SEO & Engineering Standards
- Skip-to-content links, semantic landmarks (`header`, `nav`, `main`, `aside`, `section`, `footer`), clean `h1 → h2 → h3` hierarchy.
- Visible `focus-visible` outlines, WCAG AA color contrast (e.g., `#4F46E5` primary button with white text), `40–44px` touch targets, `prefers-reduced-motion` support.
- Open Graph, Twitter Card, description, robots, and theme-color metadata on the landing page.
- Pure-CSS icons and geometric logo marks — zero `<svg>` or `<path>` elements anywhere in the project.
- Compiled static stylesheet ([`src/css/output.css`](./src/css/output.css)) generated with Tailwind CSS v4.3.5.

---

## Roadmap (Planned Next)

- [ ] Export and wire [`pages/Dashboard.js`](./pages/Dashboard.js) into SPA routing (and remove its debug `console.log`)
- [ ] Hash-based SPA routing in `src/js/app.js` (`#/dashboard`, `#/my-tasks`, `#/projects`, `#/activity`, `#/settings`)
- [ ] Interactive task actions menu (dynamic `getBoundingClientRect()` positioning, outside click, `Escape`, `ArrowUp`/`ArrowDown`/`Home`/`End`, focus return, `aria-expanded` sync)
- [ ] Live search, project/status/priority filtering, sorting, bulk checkbox selection, and pagination
- [ ] Move My Tasks markup into [`pages/MyTasks.js`](./pages/MyTasks.js) and build [`pages/Projects.js`](./pages/Projects.js), Kanban Board, [`pages/Activity.js`](./pages/Activity.js), and [`pages/Settings.js`](./pages/Settings.js)
- [ ] Create / Edit Project & Task modals, confirmation dialog, and toast notifications
- [ ] `localStorage` persistence, theme switcher, and JSON/CSV export
- [ ] Sync page `<title>`, `<meta description>`, sidebar active link (`aria-current="page"`), and topbar breadcrumb per route, and remove inline `onsubmit="return false;"` in `Topbar.js`

---

## Design System

| Token | Value | Usage |
| --- | --- | --- |
| Primary Indigo | `#4F46E5` / `#6366F1` | Buttons (AA contrast), active states, logo mark, progress bars |
| Sidebar Navy | `#111827` / `#0F172A` | Workspace sidebar, CTA banner, primary headings |
| Page Background | `#F3F4F6` / `#F8FAFC` | Workspace backdrop and alternating landing sections |
| Surface | `#FFFFFF` | Cards, navbar, topbar, tables |
| Muted Text | `#4B5563` / `#6B7280` | Body copy, labels, timestamps, metadata |
| Border | `#E5E7EB` / `#D1D5DB` | Card borders, dividers, form controls |
| Status Accents | `#16A34A` (`#DCFCE7`) / `#1D4ED8` (`#DBEAFE`) / `#F59E0B` (`#FEF3C7`) / `#EF4444` (`#FEE2E2`) | Done / In Progress / In Review / High & Overdue (dots & badges) |

Typography: **Inter** (Google Fonts with system sans-serif fallback).

---

## Project Structure

```text
taskflow/
├── index.html                  # Public landing page
├── app.html                    # Workspace app shell & current My Tasks view
├── README.md
├── .gitignore
├── assets/
│   └── images/                 # 9 UI design mockups (overview board + 8 screens, 00–08)
├── pages/
│   ├── Dashboard.js            # Unwired Dashboard HTML template
│   ├── MyTasks.js              # Placeholder for My Tasks view
│   ├── Projects.js             # Placeholder for Projects view
│   ├── Activity.js             # Placeholder for Activity view
│   └── Settings.js             # Placeholder for Settings view
└── src/
    ├── css/
    │   ├── style.css           # Tailwind v4 source, custom icons & animations
    │   └── output.css          # Compiled stylesheet linked by HTML pages
    └── js/
        ├── landing.js          # Landing page entry (Navbar + Footer)
        ├── app.js              # Workspace entry (Sidebar + Topbar)
        └── components/
            ├── Navbar.js       # Landing navbar & mobile toggle
            ├── footer.js       # Landing footer
            ├── Sidebar.js      # Workspace sidebar navigation
            └── Topbar.js       # Workspace topbar & mobile drawer toggle
```

---

## Running Locally

Because `Navbar.js`, `footer.js`, `landing.js`, and `app.js` use ES modules (`type="module"`), serve the project over HTTP rather than opening files via `file://`:

- **VS Code Live Server:** Right-click `index.html` → **Open with Live Server**.
- **Or any static server** (e.g., `npx serve .` or `python -m http.server 5500`).

### Rebuilding Tailwind CSS (optional, after editing `src/css/style.css`)

There is no local `package.json` inside this repository (`src/css/output.css` was compiled with Tailwind CSS `v4.3.5` using the parent workspace CLI):

```bash
npx @tailwindcss/cli -i ./src/css/style.css -o ./src/css/output.css
```

*(`src/css/output.css` is committed so the site works immediately without a build step.)*

---

## Repository

- **GitHub:** https://github.com/Suraj-dev-byte/Taskflow
- **Default branch:** `main`
- **License:** Not specified yet.
