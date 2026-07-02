# 08 Invisible Craft & Micro-details

This document reviews the subtle details of design and interaction implementation—the "invisible craft"—that users rarely notice consciously but which have a significant impact on perceived quality, trust, and premium branding.

---

## 1. Selection Highlights (`::selection`)
- **Observed Detail:** The website sets the text selection colors to the brand theme in `src/styles.css`:
  ```css
  ::selection {
    background-color: var(--color-accent); /* #FF6B50 */
    color: white;
  }
  ```
- **Why it matters:** Standard blue text selection breaks dark-themed brand consistency. Custom highlights reinforce identity at Norman's Reflective level.

---

## 2. Transition Easing and Curves
- **Observed Detail:**
  - Card flips (`CardFlip`) and navigation menus (`StaggeredMenu`) use custom Framer motion configurations or custom CSS transitions rather than default linear easings.
  - Hover translations use standard ease-out curves (`transition-all duration-300`).
- **Why it matters:** Linear animations feel mechanical and cheap. Easing curves that simulate inertia, friction, and elasticity make the UI feel fluid and tactile.
- **Improvement:** Standardize a premium custom CSS cubic-bezier transition token in `src/styles.css` for all hover states:
  ```css
  --transition-premium: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  ```

---

## 3. URL State Funnel Synchronization
- **Observed Detail:** 
  - Selecting bottlenecks in the homepage ROI widget pre-populates URL search parameters on transition to `/calculator` (`?p=1&e=0&i=1&c=0`).
  - Configuring the scoping calculator pre-populates `/contact` query parameters (`?m=expert&u=design,crm&b=proposals,emails&v=8000`).
- **Why it matters:** Re-entering details on multi-page forms causes cognitive friction. Synchronizing state via URL parameters makes the transition between marketing and intake feel seamless.

---

## 4. Custom Focus States
- **Observed Detail:** The system overrides standard browser focus outlines globally:
  ```css
  * {
    @apply outline-ring/50;
  }
  ```
- **Why it matters:** Default browser focus rings (e.g. bright blue/black outlines) clash with dark-mode styling. Highlighting focus using custom rings maintains visual consistency.

---

## 5. Subtle Border Dividers
- **Observed Detail:** Sections are divided by thin `border-white/5` or `border-[#111]` lines.
- **Why it matters:** Thick or high-contrast borders clutter interfaces. Using very thin borders structures content clearly while maintaining generous whitespace and visual flow.
