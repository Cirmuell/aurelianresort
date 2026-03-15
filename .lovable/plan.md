
Goal: Fix the mobile hamburger menu so the opened menu always has an opaque readable background on all sections/pages, not just over the hero.

Plan

1) Identify and remove the root rendering issue in `src/components/Header.tsx`
- The mobile menu overlay is currently rendered inside `motion.header`.
- Because the header uses Framer Motion transforms, this can cause inconsistent fixed-layer behavior on mobile browsers (especially when scrolled), which matches your screenshot symptoms (page content bleeding through).
- I’ll move the mobile overlay out of the transformed header node and render it as a top-level sibling in the component tree.

2) Make the mobile overlay background reliably opaque
- Update overlay styling to enforce a solid dark background (`bg-primary`/`bg-primary/95`) and avoid transparency artifacts.
- Remove/limit `backdrop-blur` on the overlay (this can visually mimic transparency and cause readability issues on some devices).
- Keep text and icon contrast as `text-primary-foreground`.

3) Stabilize layering and interaction
- Ensure z-index order is explicit: overlay above header and page content.
- Keep mobile-only behavior (`lg:hidden`) so desktop nav is unchanged.
- Keep existing mobile CTA/button and links behavior intact.

4) Improve mobile UX consistency while menu is open
- Add body scroll lock when menu is open so background content cannot scroll beneath the overlay.
- Ensure opening/closing and navigation clicks always close the menu cleanly.

5) Validation checklist (mobile-first)
- Test on mobile widths (e.g., 390x844 and similar) on:
  - Home hero section
  - Scrolled content sections
  - Dashboard
  - Apartments/room detail pages
  - Footer area
- Confirm no page text is visible through the menu background and all menu links remain readable.
- Confirm no regressions for desktop header behavior.

Technical details
- Primary file: `src/components/Header.tsx`
- Likely structural change:
  - `motion.header` stays for top bar
  - mobile menu overlay rendered as separate fixed layer (sibling), not nested inside transformed header
- Optional cleanup in same file: remove unused imports (`useScroll`, `useTransform`, `Phone`) if still unused after refactor.
- No backend/database/auth schema changes required.
