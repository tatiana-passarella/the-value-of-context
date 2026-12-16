# The Value of Context (*Il Valore del Contesto*)

**An interactive editorial study showing how the exact same offer, at the exact same price, can be perceived as worth more—or less—depending purely on visual pacing, negative space, typography, tone of voice, and price framing.**

> **[→ Open the Live Demo]([https://tatiana-passarella.github.io/valore-del-contesto/](https://tatiana-passarella.github.io/the-value-of-context/))**
> Opens in **Italian** by default, with an instant **IT / EN** switch in the top right (or open it directly in English with [`?lang=en`](https://tatiana-passarella.github.io/valore-del-contesto/?lang=en)).

---

## Why I built this

Most "premium vs. cheap" design comparisons cheat: a cluttered, low-effort page is set against a polished one, so the conclusion is obvious before you even look.

In real projects, the harder question is a different one. Two pages can be **equally well designed**, equally clear, equally usable—and still make the same product feel like a commodity or like something worth paying for:
- *Does the price show up before or after I understand what I'm buying?*
- *Is the layout asking me to compare specs, or to understand a point of view?*
- *Does the copy reassure me transactionally, or build quiet authority?*
- *Is the call to action pushing a purchase, or inviting a considered choice?*

**The Value of Context** shows the same offer in two contexts—**Functional** and **Editorial**—with the **same product, same image, and same locked price**. The only variables are composition, rhythm, typography, voice, and the moment the price appears.

---

## Explore it in 30 seconds

1. **Compare both modes:** Switch between *Functional Context* (`Contesto Funzionale`) and *Editorial Context* (`Contesto Editoriale`). The "Same offer · Same price" badge stays fixed while perceived value shifts.
2. **Explore the three sectors:** Move across a *Design Object*, an *Advisory* service, and a *Boutique Hotel* to see how the same perceptual levers behave in very different markets.
3. **Open Inspect Rationale (`Perché questa UI`):** Click the numbered pins `01–05` on the specimen or in the side panel to compare the 5 perceptual levers, zone by zone, without changing the offer or the price.

---

## What's inside

- **Fair Comparison by Design:** Both modes are deliberately well-crafted. The Functional Context is not a straw man—it reduces cognitive load and streamlines action—yet its catalog structure naturally puts visitors into comparison mode.
- **Three Real-World Sectors:** *Atelier Solis* (design lamp, € 680), *Valenti & Partners* (advisory engagement, € 4,500), and *Dimora Pietra Chiara* (boutique hotel, € 390 / night), each with its own colour palette applied through CSS custom properties.
- **5 Perceptual Levers, Side by Side:** `01` Price Framing · `02` Composition & Negative Space · `03` Typographic Hierarchy · `04` Tone of Voice & Promise · `05` Call to Action—mapped to the same zones in both modes for a true one-to-one comparison.
- **Synchronized Rationale Drawer:** Pins on the specimen and entries in the side panel stay in sync; selecting a lever in the panel scrolls to and highlights the matching zone, and a one-click hint switches to the opposite mode to compare the same 5 zones.
- **Interactive 3-Step Quick Guide:** Each step contains inline references that spotlight—and can directly activate—the matching control in the sticky control bar below.
- **Honest by Default:** No invented conversion rates, no fake A/B results. Specimen CTAs only trigger a simulated, dismissible notice; optional telemetry pushes structured events to `window.dataLayer` **only if** one already exists, and silently no-ops otherwise. Nothing is transmitted.

---

## How this project evolved (Beyond the first output)

AI-assisted coding can produce a working prototype quickly, but a first draft is rarely clear, honest, or cohesive. This project went through deliberate refinement phases to make every UI detail match its communicative goal:

1. **Foundation & a Locked Constant**
   Built the study around a single non-negotiable rule: offer, image, and price never change between modes. A persistent *Same offer · Same price* badge makes that constant visible at all times, so any difference in perceived value can only come from context.
2. **From Illustrations to Credible Specimens**
   Replaced the original illustrative SVG specimens with photographic visuals, so each sector reads as a believable product page rather than a wireframe—keeping the comparison grounded in how real pages are actually perceived.
3. **From Abstract Theory to Pinned, Comparable Zones**
   Turned generic design principles into 5 numbered levers anchored to the same zones in both modes, with plain-language *Perceptual impact* notes in Italian and English and a drawer that keeps pins, notes, and scroll position synchronized.
4. **Guided Exploration & Zero Clutter**
   Added a collapsible 3-step guide whose inline references spotlight the real controls, merged all controls into a single sticky bar (*Mode*, *Sector*, *Inspect Rationale*), and kept the header and footer sober so the specimen remains the only object under observation.

---

## Accessibility

- Semantic landmarks, `aria-pressed` toggle groups, and `aria-live` announcements when mode or sector changes.
- Full keyboard support with visible `:focus-visible` states; the rationale drawer closes with `Esc` and returns focus to its trigger.
- `<html lang>` and document title stay in sync with the active language.
- Transitions are disabled under `prefers-reduced-motion: reduce`.

---

## Technical overview

Built with **React 18 + Vite**, using Bootstrap 5 (grid & utilities) and Bootstrap Icons. The production build is committed to the repository root, so GitHub Pages can serve it directly with no CI step.

```text
valore-del-contesto/
├── index.html                   # Production entry (generated by `npm run build`)
├── assets/                      # Production bundle: JS, CSS, fonts, images (generated)
├── vite.config.js               # Vite root = src/, output = repository root, relative base './'
└── src/
    ├── index.html               # Development entry
    ├── main.jsx                 # React bootstrap
    ├── App.jsx                  # State: language, sector, mode, rationale drawer, spotlight
    ├── content/
    │   ├── uiCopy.js            # Bilingual IT/EN interface copy & Quick Guide steps
    │   └── contexts.js          # 3 sectors × 2 modes: copy, palettes, prices, rationale notes
    ├── components/              # Functional & Editorial specimens, pins, drawer, Quick Guide
    ├── styles/app.css           # Design tokens, layout, specimen & drawer styles
    ├── utils/telemetry.js       # Non-invasive dataLayer helper (no-op without GTM)
    └── assets/images/           # Source photography for the 3 sectors
```

### Run locally

```bash
npm install
npm run dev       # development server
npm run build     # cleans ./assets and rebuilds index.html + assets/ at the repository root
npm run preview   # preview the production build
```

> After changing anything in `src/`, run `npm run build` and commit the regenerated `index.html` and `assets/` so the live demo on GitHub Pages stays up to date.
