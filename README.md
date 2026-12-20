# Harsh Kumar — Portfolio

A hand-built, single-page portfolio for **Harsh Kumar** — AI & full-stack developer, B.Tech IT undergrad at Guru Ghasidas Vishwavidyalaya (Bilaspur, India).

No framework, no build step, no template. Just semantic HTML, hand-written CSS and a small vanilla JS file. Fonts, images and the résumé are all stored locally, so the site works offline and from any static host.

- **Live:** <https://www.harsh-portfolio.xyz/> (Vercel custom domain; the apex redirects to `www`. Fallback: <https://harsh-portfolio-ten-dusky.vercel.app>)
- **Source:** <https://github.com/Harsh-jha23/portfolio>

---

## Preview it locally

**Option 1 — just open the file**

Double-click `index.html`. Everything (fonts, styles, scripts, images) uses relative paths, so the page renders straight from the filesystem. Some browsers (Chrome) log a harmless CORS note about the local font files in this mode; the fonts still load.

**Option 2 — run a tiny local server** (recommended, and closer to how it behaves when deployed)

```powershell
cd path\to\portfolio
python -m http.server 4173
# then open http://127.0.0.1:4173/
```

Any static server works (`npx serve`, VS Code Live Server, etc.).

---

## What's in here

```text
portfolio/
├─ index.html                      # all page content and inline SVG icons / cover art
├─ 404.html                        # on-brand "page not found" page (served automatically by Vercel)
├─ robots.txt                      # allow all crawlers, point to the sitemap
├─ sitemap.xml                     # single-URL sitemap for https://www.harsh-portfolio.xyz/
├─ vercel.json                     # cache + security headers for Vercel
├─ .gitignore
├─ README.md
└─ assets/
   ├─ css/style.css                # complete design system, layout, art plates, responsive rules
   ├─ js/main.js                   # nav, project tabs, reveal, copy-email, IST clock
   ├─ fonts/                       # self-hosted WOFF2 (Bricolage Grotesque, Instrument Serif, DM Mono)
   ├─ img/
   │  ├─ portrait.webp             # hero portrait (1100 × 1375)
   │  ├─ avatar.webp               # GitHub avatar
   │  ├─ favicon.svg               # "HK" monogram favicon
   │  ├─ og-image.jpg              # 1200 × 630 social share card
   │  └─ projects/                 # project screenshots / teaser used on the cover plates
   └─ docs/
      └─ Harsh_Kumar_Resume.pdf    # downloadable résumé (linked from the header, hero, mobile menu)
```

Page sections, in order:

1. **Hero** — oversized name, tilted portrait with rotating "B.Tech IT '27 · GGU" badge, short pitch, four factual stats, scrolling toolkit strip.
2. **Selected Work (01)** — five projects (Chad, IDM-VTON, Churn Prediction, Present-Me, AgriDirect), with roles and upstream credits stated on each panel, using an accessible tab index on desktop and scrollable pill tabs on tablet/mobile. Each project has a bespoke cover plate built around a real screenshot or an honest diagram.
3. **About & Toolkit (02)** — short bio, "Currently / Exploring" cards, and a 7-row toolkit card.
4. **Experience & Education (03)** — CGPA card plus the three roles from the résumé (Web Developer Intern, Cybersecurity Intern, GDGC member), then a GitHub callout.
5. **Contact (04)** — email with copy-to-clipboard button, LinkedIn, GitHub, Google Play and phone.
6. **Footer** — note that it is hand-coded, live India Standard Time clock, back-to-top link.

---

## Content sources and attribution

All copy is based on the résumé (`assets/docs/Harsh_Kumar_Resume.pdf`) and the public GitHub account [`Harsh-jha23`](https://github.com/Harsh-jha23):

| Project | Links | Imagery |
| --- | --- | --- |
| Chad | [Live demo](https://chad-project-mu.vercel.app/) · [GitHub](https://github.com/Harsh-jha23/Chad-Project) | Screenshot of the live web app |
| IDM-VTON | [GitHub](https://github.com/Harsh-jha23/IDM-VTON) | Teaser image from the repo's README assets |
| Churn Prediction | [GitHub](https://github.com/Harsh-jha23/ANN-Classification-Churn) | Illustrative 64 → 32 → 1 network diagram (no real UI was available) |
| Present-Me | [Google Play](https://play.google.com/store/apps/details?id=com.presentme.app) · [GitHub](https://github.com/Harsh-jha23/Present-me) | Play Store listing screenshots |
| AgriDirect | [GitHub](https://github.com/Harsh-jha23/agriDirect) | Screenshots of the app running locally |

Note: `presentme.in` was a parked/expired domain when this site was built, so Present-Me links to its Google Play listing instead.

---

## Editing the site

Everything is plain text and commented.

- **Text, links, projects** live directly in `index.html`. Each project is one `<article class="project">` block plus one `<button class="work-tab">` in the index.
- **Colours, fonts, spacing** are CSS custom properties at the top of `assets/css/style.css` (`:root`). Change `--accent` to re-skin the whole site.
- **Project cover art** is composed in CSS using container-query units (`cqw`), so each plate scales as a unit with its own width. Theme blocks are under `/* ----- Project cover plates ----- */`. Small-screen tweaks are at the bottom of the stylesheet inside `@container (max-width: 560px)`.
- **Résumé** — replace `assets/docs/Harsh_Kumar_Resume.pdf` with an updated file of the same name.
- **Portrait** — replace `assets/img/portrait.webp` (4:5 crop works best).
- **Social share image** — replace `assets/img/og-image.jpg` (1200 × 630). The canonical URL, `og:url`, `og:image`, `twitter:image` and JSON-LD `url` / `image` in `index.html` already point at `https://www.harsh-portfolio.xyz/`. If you move to a different domain, find-and-replace that host in `index.html`.

### Updating the live clock

The footer, hero meta line and contact header show India Standard Time, calculated in `main.js` with `Intl.DateTimeFormat(..., { timeZone: 'Asia/Kolkata' })`. No configuration is needed. If a visitor's browser lacks timezone data, the `--:--` placeholder is shown.

---

## Interactions & accessibility

- **Project index** follows the WAI-ARIA tabs pattern: `role="tablist" / "tab" / "tabpanel"`, `aria-selected`, roving `tabindex`, and keyboard support (`↑ ↓ ← →`, `Home`, `End`). Without JavaScript the `.is-tabbed` class is never added, so all five projects render stacked as normal articles.
- **Mobile menu** traps focus while open, closes on `Escape` (returning focus to the toggle) or when a link is chosen, and closes automatically when the viewport widens to desktop.
- **Reveal animations** use `IntersectionObserver` and only hide content when JavaScript has loaded (`html.js`). The whole design is disabled gracefully under `prefers-reduced-motion: reduce`.
- **Other details** — skip link, visible focus rings, semantic landmarks and headings, descriptive `alt` text, `aria-live` feedback on the copy button, and no external requests (no trackers, no CDN, no Google Fonts).
- The **copy-email button** uses the Clipboard API with an `execCommand` fallback for non-secure contexts (e.g. opening `index.html` directly via `file://`).

---

## Deploying

It is a static folder, so any static host works with zero configuration.

**Vercel (live setup)**

- Project: `harsh-portfolio` on Vercel (account `harsh-jha23`), production URL <https://harsh-portfolio-ten-dusky.vercel.app>.
- Redeploy from this folder after editing:

  ```powershell
  cd path\to\portfolio
  npx vercel deploy --prod --yes --project harsh-portfolio
  ```

- `vercel.json` sets `cleanUrls`, long-lived cache headers for `/assets/*`, and basic security headers (`nosniff`, `SAMEORIGIN`, referrer policy, empty permissions policy). `404.html` is picked up automatically.

**Custom domain (`harsh-portfolio.xyz`)**

Live. `https://www.harsh-portfolio.xyz/` serves the site and the apex `https://harsh-portfolio.xyz/` returns a 308 redirect to `www`. Canonical, Open Graph, JSON-LD, `robots.txt` and `sitemap.xml` all use `https://www.harsh-portfolio.xyz/`.

**Other hosts**

- **GitHub Pages** — push this folder to a repo and set Settings → Pages → *Deploy from a branch* → `main` / root. All in-page asset paths are relative, so a project page (`username.github.io/portfolio/`) works too (the `404.html` page uses root-absolute paths and is Vercel-oriented).
- **Netlify / Cloudflare Pages** — import the repository, choose "Other" as the framework preset, leave the build command empty and set the output/publish directory to `.`.
- **Any shared hosting / S3** — upload the whole folder and point the domain at `index.html`.

---

## Credits

- **Fonts**: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), [DM Mono](https://fonts.google.com/specimen/DM+Mono) — all SIL Open Font License, self-hosted as WOFF2 in `assets/fonts/`.
- **Icons & cover-art graphics**: hand-drawn inline SVG in `index.html` / `style.css`.
- **Project imagery**: see the table above; IDM-VTON teaser belongs to the upstream IDM-VTON project.
- **Project credits**: Chad model by Arjun Verma ([@vermarjun](https://github.com/vermarjun)), browser API integration by Harsh Kumar; IDM-VTON pipeline by [yisol/IDM-VTON](https://github.com/yisol/IDM-VTON) (CC BY-NC-SA 4.0); Churn Prediction based on [krishnaik06/ANN-Classification-Churn](https://github.com/krishnaik06/ANN-Classification-Churn) (GPL-3.0); Present-Me team project, app credit Pravesh ([@pravesh1731](https://github.com/pravesh1731)), related admin frontend at [pravesh1731/present_me_admin_frontend](https://github.com/pravesh1731/present_me_admin_frontend); AgriDirect based on [pravesh1731/agriDirect](https://github.com/pravesh1731/agriDirect) and the AgriDirect team repo [kritika1265/AgriDirect](https://github.com/kritika1265/AgriDirect) (MIT © 2025 AgriDirect Development Team).
- **Status**: personal portfolio, built in 2026.
