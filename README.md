# Ruang Reka — Editorial Portfolio (OpenCode MCP Experiment)

> **Catatan:** Project ini murni **project gabut** yang dibuat untuk menguji kemampuan berbagai **MCP (Model Context Protocol)** di dalam **OpenCode**. Seluruh kode, struktur, styling, dan animasi pada website ini dihasilkan **100% full AI** menggunakan alur kerja berbasis prompt.

---

## 🎯 Tujuan Project
- Menguji integrasi dan stabilitas konfigurasi **MCP servers** di **OpenCode** (menggunakan `npx` native tanpa `uvx`).
- Memvalidasi aturan arsitektur & standar UI kustom lewat **`AGENTS.md`**.
- Menguji **QA otomatis** (E2E, console error, responsivitas desktop & mobile) menggunakan **`playwright`** / **`chrome-devtools` MCP** dan **Lighthouse CLI**.

## ⚙️ Tech Stack & Motion
- **Styling:** Tailwind CSS v4 (`@theme` editorial tokens)
- **Motion Stack (Mandatory Separation of Concerns):**
  - **Lenis:** Global smooth inertia scroll & `e.velocity` stream
  - **GSAP + ScrollTrigger:** Parallax `scrub`, overlapping sections, scroll velocity skew, expanding circle reveal (`#contact`), dan sinkronisasi 5 dot scroll indicator
  - **Motion (`motion` / `motion/react`):** Interactive UI transitions, full-screen vertical typography menu, staggered reveals, dan focus-dimming hover
- **Signature UX:**
  - Non-fixed **burger icon** (hanya tampil di Hero `#home`, ikut ter-scroll hilang)
  - **5 right-side circular dot indicators** dengan persentase scroll (native browser scrollbar disembunyikan)
  - **Full-screen vertical typography menu** (`writing-mode: vertical-rl`)
  - **Expanding circle reveal (iris wipe)** dari section Galeri ke `#contact`

---

## 📝 Prompt Awal (Untuk Membuat Project Ini dari Nol)

Kalau mau mereplikasi atau mencoba ulang eksperimen ini di **OpenCode**, ini prompt lengkap yang digunakan dari awal:

```markdown
Scaffold a minimalist, high-contrast editorial portfolio website following all AGENTS.md standards (especially Sections 1, 2, 6, and 9).

First, ask me if I want to include a multi-language switcher (i18n) and which languages to support before writing UI strings.

### 1. Design & Typography (Anti-AI-Slop)
- Use a restrained editorial palette (deep charcoal/off-black or warm off-white + crisp contrast + 1 terracotta/orange accent color) configured cleanly via Tailwind CSS v4 `@theme` tokens.
- Pair a bold, distinctive display font (*Syne*, *Space Grotesk*, or *Clash Display*) for oversized hero headlines and vertical navigation with a clean sans-serif body font and a monospace font for indices, status labels, and technical metadata.
- No generic AI gradients, no glassmorphism overload, and no boxy uniform card grids.

### 2. Mandatory Motion Stack (`lenis` + `gsap` + `motion`)
Auto-install `tailwindcss`, `@tailwindcss/vite`, `lenis`, `gsap`, and `motion` (`motion/react` or `motion`) if missing from `package.json`. Keep strict separation of concerns so animations never fight each other:
- **Lenis:** Global smooth inertia scrolling synced directly to `gsap.ticker` and `ScrollTrigger.update` inside a single root lifecycle, plus `e.velocity` stream for damped velocity effects.
- **GSAP + ScrollTrigger:** Scroll-driven timelines, `yPercent` parallax (`scrub: true`), overlapping/sticky section transitions, directional hairline draws (`scaleX: 0 -> 1`), expanding circle reveal on `#contact`, and active right-side dot indicator tracking.
- **Motion:** Interactive UI state transitions, full-screen vertical typography menu open/close (`AnimatePresence` / curtain wipe), staggered reveals, and focus-dimming hover micro-interactions.
- Hide the native browser vertical scrollbar (`scrollbar-width: none`, `-ms-overflow-style: none`, `::-webkit-scrollbar { display: none; }`) without using `overflow: hidden` on `html`/`body`.
- Keep all animations strictly GPU-accelerated (`transform`, `opacity`, `clip-path`) and strictly respect `@media (prefers-reduced-motion: reduce)`.

### 3. Signature Navigation UX
- **Burger Icon (Home/Hero Only — NOT Fixed):** Place the clean burger icon toggle ONLY inside the `#home` Hero section header. Do NOT make it `fixed` or `sticky`; it must scroll naturally out of view when leaving the Hero.
- **Right-Side Circular Scroll Progress Indicator (Closed State):** Display a `fixed right-6 top-1/2 -translate-y-1/2` vertical column of **5 circular dots** mapped to `#home`, `#about`, `#work`, `#labs`, and `#contact` (with scroll percentage label). Switch inactive dots to **white** when entering `#contact` while keeping the active dot style unchanged. Clicking any dot smoothly scrolls to that section via `lenis.scrollTo()`.
- **Full-Screen Vertical Typography Menu (Open State):** Clicking the burger icon opens a full-screen overlay featuring oversized **vertical typography** links (`writing-mode: vertical-rl`) for all 5 sections including `CONTACT`, animated with staggered reveals via **Motion**. Include focus-dimming hover, a close button, `Escape` key support, `aria-expanded` / `aria-controls`, and `lenis.stop()` on open / `lenis.start()` on close.

### 4. Motion Choreography: Parallax, Overlapping & Velocity
- **Hero Opening (`#home`):** Masked text reveal (`power4.out`) paired with `hero section.jpg` full-bleed parallax background and `circle.png` floating accent layer with independent GSAP ScrollTrigger `yPercent` parallax.
- **Overlapping Editorial Layout:** Use sticky/layered section stacking and intentional overlapping display typography across project image edges.
- **Scroll Velocity Response:** Hook into Lenis `e.velocity` using `gsap.quickTo()` to drive subtle, damped `skewY` (clamped to `-3deg`..`3deg`) on `#work`/`#labs` items, smoothly resetting to `0` when scrolling stops.
- **Gallery → Contact Transition:** As the user scrolls past Gallery into `#contact`, gracefully scale down/fade Gallery and expand a contrasting circle (`clip-path: circle(0% -> 150%)`) pinned with `scrub: 1` before revealing `#contact` content.

### 5. Assets & Output Rules
- Load real images from `dist/img/` (handle spaces in filenames cleanly): `hero section.jpg`, `circle.png`, `foto 1.jpg` – `foto 6.jpg`, and `foto 7.png`.
- Ensure zero broken images (404), zero horizontal overflow, and smooth responsive layout on desktop (`1440×900`) and mobile (`390×844`).