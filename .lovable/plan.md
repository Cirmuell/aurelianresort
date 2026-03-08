

# Fix: Mobile Hamburger Menu Button Background After Hero Section

## Problem
The hamburger menu toggle button loses its visible background once the user scrolls past the hero section. The `bg-muted/60` background applied in the scrolled state is too transparent or doesn't contrast enough against the page content below the hero.

## Solution
When scrolled, give the hamburger button a solid, clearly visible background instead of a semi-transparent one. Change `bg-muted/60` to `bg-muted` (fully opaque) and add a subtle border for extra definition.

## Changes

**`src/components/Header.tsx` (line ~180-184)**
- Scrolled state: change `bg-muted/60` → `bg-muted shadow-sm` for a solid, visible background
- Non-scrolled state: keep `bg-primary/30 backdrop-blur-sm` (works fine over hero)

This is a single-line CSS class change.

