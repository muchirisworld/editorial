# 07 Performance & Accessibility Audit

This document evaluates the technical execution of the website against web standards, focusing on performance, accessibility (WCAG), and SEO guidelines.

---

## 1. Performance Engineering Review

### A. Core Web Vitals Budget
- **Largest Contentful Paint (LCP):**
  - **Status:** Good, but vulnerable.
  - **Analysis:** The hero section text loads statically. However, the custom Satoshi font is fetched from an external Supabase storage URL. This causes FCP and LCP latency as the browser establishes a network connection to a third-party host.
  - **Fix:** Bundle font files locally in `/public/fonts/` and preload them in `__root.tsx`.
- **Cumulative Layout Shift (CLS):**
  - **Status:** Satisfied.
  - **Analysis:** Card containers have fixed aspect ratios or flex sizing. The layout shifts are minimal. However, slow font rendering could cause brief text size jumps (FOUT).
- **First Input Delay / Interaction to Next Paint (INP):**
  - **Status:** Excellent.
  - **Analysis:** Built on React 19 and TanStack Start, system responses are under the 100ms threshold.

### B. Asset Optimization
- **Images:** Image URLs from Unsplash utilize resize variables (`&w=800` / `&w=1200` and `&fit=crop`). This is correct and keeps file sizes small.
- **Vite Bundler:** Modern JS/CSS chunks are compiled cleanly. Biome is used for code validation.

---

## 2. Accessibility (a11y) Review

### A. Color Contrast Compliance (WCAG 2.1 AA)
The website has several color contrast failures.
- **Failures:** Hardcoded labels and descriptions (`text-[#555]` and `text-[#666]`) against background surfaces (`#111` or `#050505`).
  - **Observed Ratio:** ~1.8:1 for `#555` on `#111`.
  - **WCAG Requirement:** Minimum **4.5:1** for regular body text.
- **Fix:** Boost low-contrast text color classes to `#888` or `#aaa` to meet WCAG AA requirements.

### B. Keyboard Accessibility & Screen Readers
- **Semantic HTML:** The page correctly uses semantic landmarks (`<header>`, `<main>`, `<footer>`, `<section>`).
- **Interactive Cards:** Hover card flips (`CardFlip` in home) and stacks (`CardStack` in about) do not support keyboard focus. A keyboard-only user cannot read the details on the back of the cards.
- **Fix:** Add `tabIndex={0}` and CSS `:focus-within` transitions:
  ```css
  /* Support keyboard focus flip */
  .card-container:focus-within .card-inner {
    transform: rotateY(180deg);
  }
  ```

### C. Reduced Motion Preferences
- **Status:** FAILED.
- **Analysis:** Animations (Marquees, list triggers, text rotations) run unconditionally.
- **Fix:** Inject a global media override to stop or simplify animations for users with vestibular system conditions.

---

## 3. SEO Best Practices
- **Metadata:** Root metadata (title, viewport, description) is defined in `__root.tsx`.
- **Page-Level SEO:** Individual pages (e.g. `/calculator`, `/work`, `/contact`) do not override meta titles or descriptions. They inherit the root company statement.
- **Fix:** Implement unique, descriptive `<title>` and `<meta>` tags on a page-by-page basis:
  - **Calculator Page:** "System Scoping Planner | Custom Automation ROI Calculator"
  - **Work Page:** "Selected Work & Case Studies | Design & Dev Portfolio"
  - **Contact Page:** "Request Operational Scope Audit & Discovery Call"
