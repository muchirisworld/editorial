# 06 Motion & Interaction Audit

This document reviews the specific animations and interactive components of the website, checking their purpose, effectiveness, and usability constraints, with a focus on custom Awwwards-style implementations.

---

## 1. Inertial Smooth Scroll (Lenis/GSAP Integration)
- **Animation Concept:** Override native browser scrolling to add a configurable inertial decay (smooth glide).
- **Purpose:** Spatial continuity. Bridges the jump between sections and makes scroll-driven reveals (ScrollTrigger) feel fluid.
- **Effectiveness:** Highly critical for premium positioning. It mimics the visual flow of elite creative portfolios (Locomotive, Active Theory).
- **Implementation:** Implement a root `SmoothScrollProvider` wrapping the application using Lenis scroll vectors synced with GSAP ScrollTrigger.

---

## 2. Dynamic Route Transition Loader
- **Animation Concept:** A full-screen clip-path curtain overlay that sweeps across the screen on navigation transitions.
- **Purpose:** Narrative progression and brand atmosphere. Keeps the user within a cohesive digital environment.
- **Effectiveness:** Prevents abrupt content snaps.
- **Implementation:** React state listener combined with Motion `AnimatePresence`. Wipe panel translates from bottom to top, triggers route changes at peak opacity, and collapses.

---

## 3. GSAP SplitText Staggers (Hero Entrance)
- **Animation Concept:** Deconstruct text strings into individual character nodes, animating them on Y-axis translations and rotations on load.
- **Purpose:** Visceral priming. Attracts immediate visual focus to the key header.
- **Effectiveness:** Exceeds standard static titles. Gives a dynamic, high-craftsmanship start.
- **Implementation:** GSAP timeline registering character spans:
  ```javascript
  gsap.from(".hero-char", {
    y: 100,
    rotateZ: 10,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out",
    stagger: 0.02
  });
  ```

---

## 4. Custom Morphing Cursor & Magnetic Snapping
- **Animation Concept:**
  - A dual-layer custom cursor: a sharp center dot tracking mouse coordinates instantly, and a trailing outer ring with delayed spring follow.
  - Ring expands and displays text (e.g. "VIEW" or "PLAY") on hover.
  - Snaps to CTAs and Dock items with magnetic pull physics.
- **Purpose:** Micro-interactions (Fitts's Law). Confirms hit states with tactile confirmation.
- **Implementation:**
  - Mouse movement event listeners writing to GSAP `quickTo` vectors.
  - Hover triggers on buttons that scale up targets while drawing the cursor ring to the target's geometric center.

---

## 5. Scroll-Driven Image Mask Reveal
- **Animation Concept:** Selected Work showcase cards enter view as a clipped SVG boundary box that slides open, while the image itself scales down.
- **Purpose:** Visual storytelling and curiosity loop.
- **Effectiveness:** Much cleaner than standard slide-ins.
- **Implementation:** GSAP ScrollTrigger animating the `clipPath` attribute of portfolio wrapper elements.

---

## 6. Spring-Engineered Workflow Cards
- **Animation Concept:** Clicking process stages in `/about` slides and overlaps cards using physics-based drag-and-snap spring curves.
- **Purpose:** Tactile polish.
- **Implementation:** Motion layout transitions with parameters: `stiffness: 260`, `damping: 20`.
