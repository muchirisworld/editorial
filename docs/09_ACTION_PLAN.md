# 09 Prioritized Action Plan

This document outlines a prioritized roadmap for addressing the weaknesses identified in the design audit and implementing high-end, Awwwards-style custom animations and interactions.

---

## 1. Critical Tasks (Immediate Action Required)

### A. Resolve WCAG Text Contrast Failures
- **Issue:** Several text elements use `#555` or `#666` hex codes against dark `#111` card surfaces, resulting in contrast ratios between 1.8:1 and 2.4:1 (failing WCAG AA requirement of 4.5:1).
- **Action:** Update class names or text utility definitions in `src/styles.css` to use a minimum light grey value of `#888` or `#aaa`.
- **Estimated Effort:** **Small** (1-2 hours)

### B. Localize Font Assets
- **Issue:** Satoshi Variable font files are loaded from an external Supabase storage URL, creating an external network dependency that delays LCP.
- **Action:** Download the `.woff2` font files, save them locally in `/public/fonts/satoshi/`, and link them via local relative paths inside `src/styles.css`.
- **Estimated Effort:** **Small** (1 hour)

---

## 2. High Impact Awwwards Motion Tasks (GSAP/Motion)

### A. Integrate Lenis Inertial Smooth Scrolling
- **Goal:** Replace native scroll snaps with smooth scroll glide.
- **Action:** Install `@studio-freight/lenis`, configure a root `SmoothScrollProvider` in `__root.tsx`, and sync scroll updates with GSAP `ScrollTrigger` proxy.
- **Estimated Effort:** **Small** (3-4 hours)

### B. Custom Morphing Cursor & Magnetic Snapping
- **Goal:** Build a custom trail cursor that tracks coordinates and snaps to interactive targets.
- **Action:** 
  - Render a absolute-positioned custom cursor canvas/SVG.
  - Implement a `useMouse` position listener.
  - Use GSAP `quickTo` for smooth coordination interpolation.
  - Add mouse-enter triggers on primary buttons to offset targets and scale the cursor ring.
- **Estimated Effort:** **Medium** (1-2 days)

### C. Curtain-Wipe Page Transition Loader
- **Goal:** Clean route handoff loader transitions.
- **Action:** 
  - Create a `PageTransition` overlay component.
  - Integrate with TanStack Router path listener and Motion `AnimatePresence`.
  - Trigger clip-path wipe animation on navigation starts, revealing the loaded page beneath.
- **Estimated Effort:** **Medium** (1 day)

---

## 3. Medium Impact Awwwards Motion Tasks (GSAP/ScrollTrigger)

### A. Split-Text Header Entrance & Scroll Reveals
- **Goal:** Staggered, character-by-character reveals on headings.
- **Action:** Create a utility to split strings into single letter `<span>` tags, and construct GSAP timelines to animate their translations/rotations on entry.
- **Estimated Effort:** **Small** (4-6 hours)

### B. SVG clipPath Image reveals
- **Goal:** Portfolio cards expand from masks on scroll.
- **Action:** Bind SVG clipPath values of portfolio container div components to GSAP ScrollTrigger timelines. As they enter view, slide the clip boundary open while scaling the image.
- **Estimated Effort:** **Medium** (1 day)

---

## 4. Polish (Low Effort, High Visual Impact)

### A. Spring-Driven Card Stacks & Flips
- **Goal:** Tactile physics responses on calculator and process grids.
- **Action:** Replace standard Framer Motion loop configurations with physical spring settings (`stiffness: 260`, `damping: 20`).
- **Estimated Effort:** **Small** (3 hours)

### B. Custom Scroll-Skew Effects
- **Goal:** skew layouts slightly based on vertical velocity.
- **Action:** Use GSAP ScrollTrigger to capture scrolling speed and apply horizontal skew transforms to cards and text blocks.
- **Estimated Effort:** **Small** (4 hours)
