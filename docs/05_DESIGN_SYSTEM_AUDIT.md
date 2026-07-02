# 05 Design System & Component Audit

This document audits the design system, typography, colors, component consistency, and scalability of the frontend implementation.

---

## 1. Typography Hierarchy & Loading
- **Font Tokens:**
  - `--font-satoshi`: Satin Variable, Inter, sans-serif (used for headers and main labels).
  - `--font-sans`: Inter Variable, sans-serif (used for body copy and metadata).
- **Hierarchy Mapping:**
  - **Headers (H1/H2):** Large scale shifts (`text-[9vw]`, `hero-text`, `font-black`). Gives a printed magazine editorial appearance.
  - **Body Copy:** Standard sizes (`text-sm`, `text-base`) with high spacing (`leading-relaxed`). Excellent legibility.
- **Critical Flaw (External Hosting):**
  - The custom Satoshi font is fetched from an external Supabase storage URL. This network dependency blocks early rendering and can cause layout shifts (CLS) on slower networks.
- **Recommendation:** Download the font files into `public/fonts/` and link them locally using relative paths inside `src/styles.css`.

---

## 2. Color Tokens & Contrast Ratios
- **Core Theme Palette:**
  - Background: `#050505` (extremely dark charcoal/black)
  - Surface: `#111111` (dark grey card surface)
  - Accent: `#FF6B50` (high-saturation coral/salmon)
  - Border: `#333333` (subdued dividers)
  - Text: `#ebebeb` (off-white readability body text)
- **Contrast Ratios (WCAG AA Compliance):**
  - **Text (`#ebebeb`) on background (`#050505`):** ~17.5:1 (PASSED).
  - **Accent (`#FF6B50`) on background (`#050505`):** ~4.9:1 (PASSED).
  - **Critical Failure:** The interface frequently uses hardcoded styling utilities like `text-[#555]` or `text-[#666]` for descriptions and unchecked config choices.
    - **`#555` on `#111` (surface):** Contrast ratio of **1.8:1** (FAILED WCAG AA minimum 4.5:1).
    - **`#666` on `#111` (surface):** Contrast ratio of **2.4:1** (FAILED WCAG AA minimum 4.5:1).
- **Recommendation:** Replace `text-[#555]` and `text-[#666]` with `text-muted-foreground` or a minimum hex value of `#888` / `#999` to ensure contrast compliance.

---

## 3. Spacing & Grid Systems
- **Grid Architecture:** 
  - Generous margins (`px-6 md:px-12 max-w-7xl mx-auto`) and large section vertical margins (`py-32` / `my-32`).
  - Strict geometric gridlines (`border-white/5`, `border-[#111]`, `border-[#222]`) structure sections, reinforcing the "engineering precision" design statement.
- **Scalability:** High. Standardized layout margins make it easy to drop in new sections.

---

## 4. Components & Interactive Elements
- **Consistency Analysis:**
  - Card components (`MagicCard`, `CardFlip`, `CardStack`) share matching border radiuses (`rounded-3xl` / `--radius`) and hover scale states, presenting a unified component library.
  - Form items in `/contact` and inputs in `/calculator` share styling and states, maintaining interaction consistency.
- **Flaws:**
  - Custom UI elements from third-party wrappers (such as `PixelImage` in `/work`) load stock images. Replace these with actual UI layouts or data dashboards to match the technical brand.

---

## 5. Interaction & Motion Language
- **Consistency:** Interaction cues are cohesive. Buttons use standard scale and y-axis translations (`hover:translate-y-[-2px]`), and cards highlight borders on hover.
- **Flaws (Motion Access):** 
  - Framer motion layers, marquees, and spinning logos do not check for user media query preferences regarding reduced motion.
- **Recommendation:** Inject a global media override in `src/styles.css`:
  ```css
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-delay: -1ms !important;
      animation-duration: 1ms !important;
      animation-iteration-count: 1 !important;
      background-attachment: scroll !important;
      scroll-behavior: auto !important;
      transition-duration: 0s !important;
      transition-delay: 0s !important;
    }
  }
  ```
