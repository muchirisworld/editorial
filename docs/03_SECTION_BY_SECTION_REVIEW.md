# 03 Section-by-Section Review

This document audits the individual pages and sections of the web application, highlighting where custom Awwwards-style GSAP and Motion integrations are missing and how they will be implemented.

---

## 1. Global Shell Structure (`__root.tsx`)

### A. Navigation Menu & Dock
- **Awwwards Motion Assessment:** Standard static positions with linear hover scaling.
- **GSAP / Motion Upgrades:**
  - **Magnetic Target Acquisition (Fitts's Law):** Implement GSAP `quickTo` on Dock icons and the "Hire" CTA to create a magnetic pull that dynamically tracks the cursor when within a 45px radius.
  - **Custom Canvas/SVG Cursor:** Build a global trailing cursor canvas tracking mouse coordinate vectors, scaling/morphing to show "CLICK" or "VIEW" text when hovering over links and images.
- **Conversion Impact:** Reduces physical selection time (Fitts's Law) and anchors reflective visual delight.

### B. Route Handoff Transitions
- **Awwwards Motion Assessment:** standard instant rendering updates on navigation.
- **GSAP / Motion Upgrades:**
  - Wrap the main `<Outlet />` in a Framer Motion `AnimatePresence` layout container.
  - Implement a full-viewport screen wipe loader (curtain wipe) that sweeps across the screen on route changes to maintain spatial focus.

---

## 2. Homepage (`index.tsx`)

### A. Hero Section
- **Awwwards Motion Assessment:** The Satosho title and rotating badges load instantly.
- **GSAP / Motion Upgrades:**
  - **TextSplit Intro Stagger:** Use GSAP split-text calculations to partition the "ALMOST THE BEST DESIGN & DEV..." header into single characters, staggering their Y-axis translations and rotations on initial load.
  - **Grid Parallax:** Animate the background grid lines to slide and shift perspective based on mouse cursor position.

### B. Integrations Marquee
- **Awwwards Motion Assessment:** Simple horizontal CSS looping band.
- **GSAP / Motion Upgrades:**
  - Replace the CSS marquee with a GSAP ScrollTrigger-linked slider that accelerates the scroll speed as the user scrolls, introducing a tactile velocity connection.

### C. The Website Fallacy (MagicCard Grid)
- **Awwwards Motion Assessment:** Side-by-side static cards.
- **GSAP / Motion Upgrades:**
  - **Scroll Parallax Columns:** Implement asymmetric vertical scroll offsets (ScrollTrigger) where the "Business Interface" card scrolls faster than the red "Digital Brochure" card, creating spatial depth on vertical scrolling.

### D. Selected Work (Showcase Images)
- **Awwwards Motion Assessment:** Simple card scales on hover.
- **GSAP / Motion Upgrades:**
  - **Mask Reveal Animation:** Portfolio thumbnails should render inside a clipped SVG path mask. As cards enter the viewport, the clip-path expands (e.g. circle reveal) while the background image slowly scales down from `1.15` to `1.0`.
  - **Interactive View Badges:** Hovering over a case study thumbnail changes the custom cursor into a floating `#FF6B50` badge displaying "View Project".

---

## 3. Manifesto Page (`about.tsx`)

- **Manifesto Text Reveal:** 
  - **Assessment:** Simple class-driven text additions.
  - **Upgrade:** Bind the character opacity directly to the viewport scroll offset using GSAP ScrollTrigger. As the user scrolls, words light up and dim back down like a physical light trail.
- **Workflow CardStack:**
  - **Upgrade:** Use Motion spring physics (`type: "spring"`, `stiffness: 300`, `damping: 30`) to handle the stack shifts on click, creating a tactile bounce effect.

---

## 4. Scoping Calculator (`calculator.tsx`)

- **Interactive Summary Panel:**
  - **Upgrade:** The pricing and timeline values in the sticky sidebar should count up dynamically (using GSAP count animation) whenever modules are checked, signaling active system computation.
