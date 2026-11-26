# FAWAD — Mission Log

Personal portfolio of **Fawad**, an aspiring Full Stack Developer and Creative Web Developer.
A cinematic, multi-page site with a 3D astronaut, scroll storytelling and a black + neon-violet design system.

**Stack:** React 19 · Vite 8 · React Router 8 · GSAP + ScrollTrigger + SplitText · Motion for React · Lenis ·
Three.js + React Three Fiber + Drei · EmailJS · lucide-react. JavaScript only (no TypeScript).

---

## 1. Quick start (Windows PowerShell)

1. Install **Node.js 22.22 or newer** (LTS from https://nodejs.org). Check with:
   ```powershell
   node -v
   ```
2. Extract the ZIP, then in VS Code use **File → Open Folder** and choose the `fawad-portfolio` folder
   (the one that contains `package.json`).
3. Open **Terminal → New Terminal** and run:
   ```powershell
   npm install
   npm run dev
   ```
   The site opens at **http://localhost:5173**.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with instant reload |
| `npm run build` | Production build into `dist/` (also regenerates `sitemap.xml` + `robots.txt`) |
| `npm run preview` | Serves the production build at http://localhost:4173 |
| `npm run lint` | Checks the code for problems |
| `npm run sitemap` | Regenerates only the sitemap |

> **"running scripts is disabled on this system"** → run once:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (answer **Y**), then try again.
>
> **"Could not read package.json"** → your terminal is in the wrong folder. `cd` into the folder that
> contains `package.json` (type `dir` to check).

---

## 2. The pages

| # | Route | Page |
|---|---|---|
| 01 | `/` | Home — 3D astronaut hero, intro, featured work, skills, journey, services, CTA |
| 02 | `/about` | About — editorial story in chapters, portrait area, morphing 3D form |
| 03 | `/projects` | Projects — featured showcases, filterable archive (`?category=react`) |
| 04 | `/projects/:slug` | Project detail — case study, gallery + lightbox, related, previous / next |
| 05 | `/skills` | Skills — 3D orbit system built from the skills data, technology cards |
| 06 | `/journey` | Journey — scroll-driven timeline over a 3D warp tunnel |
| 07 | `/services` | Services — capabilities, process, collaboration CTA |
| 08 | `/achievements` | Achievements — constellation; real items or designed empty slots |
| 09 | `/journal`, `/journal/:slug` | Journal — filterable entries and article pages |
| 10 | `/contact` | Contact — EmailJS form, direct details, 3D transmission beacon |
| 11 | `/playground`, `/playground/:slug` | Playground — interactive experiments, each in its own lab page |
| — | anything else | 404 "Lost in space" with a drifting astronaut |

Also on every page: glass navbar, fullscreen menu (desktop/tablet), dedicated phone menu, footer,
page transitions, scroll progress, back-to-top, custom cursor (mouse only), optional UI sounds, and a
first-visit intro loader.

---

## 3. Where to edit what

All content lives in **`src/data/`** and all settings in **`src/config/`** — you never need to touch
page components to update the site.

**The TODO rule:** any text that starts with `TODO` (or is empty) is **hidden automatically**.
In VS Code press **Ctrl + Shift + F** and search `TODO` to see everything still to fill in.

| What | File |
|---|---|
| Name, roles, hero headline, intro, **profile photo**, education | `src/data/profile.js` |
| About page chapters, quote, quick facts, home statement | `src/data/about.js` |
| **Projects** (8 slots) | `src/data/projects.js` — see section 4 |
| Skills and categories | `src/data/skills.js` |
| **Journey timeline** | `src/data/journey.js` (years only) |
| Services and process | `src/data/services.js` |
| Achievements | `src/data/achievements.js` |
| Journal articles | `src/data/journal.js` |
| **Playground experiments** | `src/data/playground.js` — see section 4b |
| **Social links** (GitHub, LinkedIn, Instagram, Facebook, WhatsApp, Email) | `src/config/social.config.js` |
| Contact email, location, reply note, form limits | `src/config/contact.config.js` |
| **EmailJS IDs** | `src/config/emailjs.config.js` or `.env` — see section 5 |
| Menu items and order | `src/config/navigation.config.js` |
| Site URL, SEO defaults, availability, loader / cursor / sound switches, astronaut model | `src/config/site.config.js` |
| Colours, fonts, spacing, motion | `src/styles/tokens.css` |

### Images
Put images in `public/images/` (see `public/images/README.md`) and write paths starting with `/images/…`.
Use `.webp`, ideally under 300 KB. Missing or empty images show a designed placeholder — never a broken image.

- **Profile photo:** `public/images/profile/fawad.webp`, then in `src/data/profile.js` set
  `photo: { src: '/images/profile/fawad.webp', alt: 'Portrait of Fawad' }`.
- **Project cover:** `public/images/projects/<slug>/cover.webp` → `cover: '/images/projects/<slug>/cover.webp'`.
- **Project screenshots:** add `{ src: '/images/projects/<slug>/shot-1.webp', alt: '…', caption: '…' }`
  to `screenshots`. They appear in a gallery that opens a full-screen lightbox.

---

## 4. Projects

`src/data/projects.js` holds **8 slots**.

- A project is **published** when its `title` is filled and `category` is one of
  `html`, `css`, `javascript`, `react`. Slots 5–8 stay hidden until you fill them.
- `featured: true` shows it as a large showcase on Home and Projects (Nexora Store, NEBULON, Cineflix now).
- Every published project gets its own page at `/projects/<slug>` automatically.
- **Live Demo** and **GitHub** buttons appear only when real URLs are set (Nexora has no GitHub on purpose).
- Each case-study block (objective, design approach, features, screenshots, process) appears only when
  filled in. While objective, design approach and process are all empty, the page shows
  "The full story is being written".
- **Add a 9th project:** copy one object, give it a new unique `slug`, fill it in. Nothing else to change.

---

## 4b. Playground

`/playground` lists the experiments and each one opens at `/playground/<slug>` with its live lab,
controls, a short "how it works" write-up and previous / next links. Five are built in:

| Code | Slug | What it is |
|---|---|---|
| EXP-01 | `magnetic-field` | Canvas 2D particle grid that bends around the pointer; click for a shockwave (also the live background of the Playground hero) |
| EXP-02 | `energy-orb` | Three.js / R3F orb with a custom noise shader; sliders, palettes, wire shell, drag to rotate |
| EXP-03 | `variable-type` | Type your own word and stretch the variable fonts (weight, width, size, tracking); copy the CSS |
| EXP-04 | `warp-drive` | 3D hyperspace tunnel; hold the stage, the button or **Space** to boost |
| EXP-05 | `orbit-sandbox` | Gravity simulation; click to add a planet in orbit, drag to launch one |

In `src/data/playground.js` you can reorder them, rename them, edit the texts, or hide one with
`show: false`. To add **your own demo hosted elsewhere** (CodePen, Vercel, Netlify…), copy the
commented example at the bottom of that file, set `kind: 'external'` and a real `url` — it gets a
card and a page with a "Launch experiment" button. Every experiment pauses when off screen, works
with touch and keyboard, and respects reduced-motion settings.

---

## 5. EmailJS (contact form)

Until EmailJS is configured, the form still works: it validates the message and offers to open it in
the visitor's email app, addressed to `fawadk.shalmani@gmail.com`.

1. Create a free account at https://www.emailjs.com.
2. **Email Services → Add New Service** → Gmail → connect `fawadk.shalmani@gmail.com`. Copy the **Service ID**.
3. **Email Templates → Create New Template**. Suggested content:
   - **Subject:** `Portfolio: {{subject}}`
   - **Content:** `From {{from_name}} ({{from_email}})` and on a new line `{{message}}`
   - **Reply To:** `{{reply_to}}`  ·  **To Email:** `fawadk.shalmani@gmail.com`

   Save and copy the **Template ID**.
4. **Account → General** → copy your **Public Key**.
5. Either paste the three values into `src/config/emailjs.config.js`, **or** copy `.env.example` to `.env`
   and fill `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
   Restart `npm run dev` after editing `.env`.
6. **Account → Security:** once your domain is live, add it to the allowed origins.

The Public Key is meant to be public. **Never** put your EmailJS **Private Key** in this project.

**Spam protection built in:** a hidden honeypot field, a minimum time before sending, EmailJS
`blockHeadless`, and a rate limit of one message per 30 seconds per browser.

---

## 6. Deployment (any static host)

`npm run build` creates a static `dist/` folder. Before building for real:

1. Set your domain once: create `.env` (from `.env.example`) with `VITE_SITE_URL=https://your-domain.com`.
   It is used for canonical links, Open Graph tags, `sitemap.xml` and `robots.txt`.
2. This is a single-page app, so the host must serve `index.html` for unknown paths
   (so `/projects/nebulon` works when opened directly or refreshed):

| Host | What to add |
|---|---|
| Netlify | file `public/_redirects` containing: `/*  /index.html  200` |
| Vercel | file `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` |
| Cloudflare Pages | nothing — the SPA fallback is automatic |
| Apache / cPanel / Hostinger shared | `.htaccess` in `public/` with: `RewriteEngine On`, `RewriteCond %{REQUEST_FILENAME} !-f`, `RewriteCond %{REQUEST_FILENAME} !-d`, `RewriteRule . /index.html [L]` |

3. If you use EmailJS, set the `VITE_EMAILJS_*` variables in the host's environment settings too
   (or keep them in `emailjs.config.js`).

---

## 7. SEO and accessibility

- Unique title, description, canonical URL and Open Graph / Twitter tags per page; `noindex` on 404s and drafts.
- Structured data: Person + WebSite on every page, CreativeWork per project, BlogPosting per article.
- `sitemap.xml` and `robots.txt` regenerated on every build from the real data.
- Social previews use `public/og/og-default.jpg` (1200×630).
- Semantic landmarks, one `h1` per page, skip link, visible focus rings, keyboard-friendly menus and
  lightbox (focus trapped, Escape closes), labelled form fields with announced errors, WCAG AA contrast.
- **Reduced motion** (Windows: Settings → Accessibility → Visual effects → Animation effects off):
  smooth scrolling, curtains, cursor and continuous 3D motion switch off; 3D scenes render one still frame.

---

## 8. Performance notes

- Every page and every 3D scene is its own file, downloaded only when needed. Three.js is never in the
  first download.
- 3D quality adapts to the device (high / medium / low): pixel ratio, particle counts and the nebula shader
  scale down on phones, and resolution drops automatically if the frame rate falls.
- Scenes pause when scrolled off screen. Shaders compile in parallel where the browser supports it.
- No WebGL? Every 3D area falls back to a CSS backdrop; the site works normally.
- **three.js is pinned to 0.182.x** on purpose: newer releases log a deprecation warning from inside
  React Three Fiber 9. Upgrade both together once React Three Fiber adopts `THREE.Timer`.

---

## 9. Customising the 3D astronaut

The coded astronaut lives in `src/three/objects/Astronaut.jsx` (colours, pose, proportions).
To use a **licensed realistic model** instead: put the `.glb` in `public/models/`, then in
`src/config/site.config.js` set `astronaut.modelPath: '/models/astronaut.glb'` (and `modelScale` /
`modelCredit` as needed — the credit appears in the footer). The GLB loader is downloaded only when set.
Keep the model under ~3 MB (compress it at https://gltf.report).

---

## 10. Project structure

```
fawad-portfolio/
├─ public/            favicon set, og image, robots.txt, sitemap.xml, manifest, images/, models/
├─ scripts/           generate-sitemap.js (runs before every build)
├─ src/
│  ├─ app/            App, router (lazy routes), providers
│  ├─ layouts/        RootLayout (nav, menus, transitions, cursor, loader), PageShell, BootFallback
│  ├─ pages/          one file per route (+ RouteError)
│  ├─ experiments/    Playground labs (MagneticField, OrbLab, TypeLab, WarpDrive, OrbitSandbox) + engines/
│  ├─ sections/       home/ projects/ project-detail/ about/ skills/ journey/ services/
│  │                  achievements/ contact/
│  ├─ components/     brand/ nav/ footer/ ui/ cards/ media/ text/ form/ feedback/ cursor/
│  │                  transition/ seo/ playground/ (Lab frame + controls)
│  ├─ three/          canvas/ (SceneCanvas, CompiledRender) · objects/ (Astronaut, Orb, PointField,
│  │                  Nebula) · scenes/ (Hero, About, Skills, Journey, Contact, Lost,
│  │                  OrbLab, Warp) · shaders/
│  ├─ animations/     GSAP setup, motion presets, scroll reveals
│  ├─ hooks/          media queries, reduced motion, quality tier, in-view, magnetic, menu behaviour
│  ├─ context/        smooth scroll (Lenis), sound, loader
│  ├─ config/         site, social, contact, EmailJS, navigation
│  ├─ data/           all editable content
│  ├─ styles/         tokens, fonts, reset, typography, utilities, global
│  └─ utils/          content (TODO rule), projects, journal, SEO, structured data, validators…
├─ index.html
├─ vite.config.js
└─ package.json
```

---

## 11. Credits

- Fonts: Archivo, Instrument Serif, Manrope, JetBrains Mono — SIL Open Font License, via Fontsource.
- Logo, monogram, favicon, astronaut, technology glyphs: original work made for this project.
- Brand icons (GitHub, Instagram, Facebook, WhatsApp): Simple Icons, CC0. LinkedIn: simplified original mark.
