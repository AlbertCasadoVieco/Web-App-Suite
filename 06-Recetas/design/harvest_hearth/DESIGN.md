# Design System Strategy: The Culinary Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Sensory Atoll"**

This design system rejects the "utilitarian database" feel of typical recipe sites in favor of a high-end, editorial experience. We treat digital space like a premium lifestyle magazine—where negative space is as vital as the content itself. 

By moving away from rigid, boxed-in layouts and embracing **Organic Asymmetry**, we create a flow that mimics the process of cooking: fluid, layered, and sensory. We break the "template" look through overlapping elements (e.g., a high-res ingredient photo bleeding into a text container) and high-contrast typography scales that command attention.

## 2. Colors & Tonal Depth
Our palette is harvested from nature. We use warm ochres (`primary`) and botanical greens (`secondary`) to evoke freshness, grounded by a sophisticated range of stone-washed neutrals.

### The "No-Line" Rule
**Prohibit 1px solid borders for sectioning.** 
Structural boundaries must be defined solely through background color shifts or tonal transitions. Use `surface-container-low` for large section backgrounds to distinguish them from the main `surface` or `background`. Lines create visual noise; color shifts create "zones."

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—stacked sheets of fine parchment or frosted glass.
- **Base:** `surface` (#f9f9f8)
- **Sections:** `surface-container-low` (#f3f4f3) for secondary content.
- **Interactive Elements:** `surface-container-lowest` (#ffffff) to make cards "pop" naturally.
- **Prominence:** Use `surface-container-high` (#e7e8e7) for nested utility areas like sidebars or filter drawers.

### The "Glass & Gradient" Rule
To elevate the UI beyond standard flat design:
- **Floating Elements:** Navigation bars and sticky headers must use Glassmorphism. Apply `surface` at 80% opacity with a `backdrop-blur: 20px`.
- **Signature Textures:** For Hero CTAs, use a subtle linear gradient transitioning from `primary` (#944a00) to `primary_container` (#e67e22) at a 135-degree angle. This adds "soul" and prevents the orange from feeling "plastic."

## 3. Typography: The Appetizing Word
We utilize a pairing of **Epilogue** (Display) and **Plus Jakarta Sans** (UI/Body) to balance editorial character with modern legibility.

- **Display & Headlines (Epilogue):** These are your "Flavor Notes." Use `display-lg` (3.5rem) for hero titles. The tight kerning and geometric weight of Epilogue make recipe titles feel authoritative and chef-driven.
- **Body & Labels (Plus Jakarta Sans):** These are your "Technique." Plus Jakarta Sans offers high x-heights, ensuring that even at `body-sm` (0.75rem), complex ingredient lists remain crystal clear.
- **Hierarchy Tip:** Always use `on_surface_variant` (#564337) for sub-captions or meta-data (like cook time) to create a soft contrast against the primary headlines.

## 4. Elevation & Depth: Tonal Layering
Traditional shadows and borders are heavy. We achieve depth through **Ambient Sophistication.**

- **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. The delta in brightness creates a "Soft Lift" that feels high-end and integrated.
- **Ambient Shadows:** For "floating" components (Modals, Hovered Cards), use an extra-diffused shadow:
  - `box-shadow: 0 20px 40px rgba(25, 28, 28, 0.06);` (Using the `on_surface` color for the tint).
- **The "Ghost Border" Fallback:** If a border is required for accessibility, use `outline_variant` at **15% opacity**. Never use a 100% opaque border.
- **Glassmorphism:** Use semi-transparent `surface_container_lowest` for overlays to allow ingredient photography to bleed through, softening the layout's edges.

## 5. Components & Interface Patterns

### Buttons
- **Primary:** Gradient fill (`primary` to `primary_container`), `on_primary` text. Border-radius: `md` (0.75rem).
- **Secondary:** `surface_container_high` background with `primary` text. No border.
- **Tertiary/Ghost:** No background. Bold `primary` text with an underline that appears only on hover.

### Recipe Cards (CSS Grid)
**Forbid the use of divider lines.** 
Separate the image, title, and meta-data using the Spacing Scale. Use `spacing-4` (1.4rem) between the image and the title. The card container should be `surface-container-lowest` with a radius of `xl` (1.5rem).

### Lists & Ingredients
Use `spacing-3` (1rem) between list items. Instead of bullets, use a `secondary_container` colored square (size `spacing-1`) or simply use indentation and typography weight (`title-sm` for the ingredient name, `body-md` for the amount).

### Input Fields
Inputs should feel "sunken" or "etched." Use `surface_container_highest` for the background and a `primary` focus ring that is only 2px thick, offset by 2px to create a "halo" effect.

### Chips (Filters)
Use `secondary_fixed` (#bcf0ae) for active states. They should feel like "fresh leaves" on the page. Use `full` (9999px) roundedness.

## 6. Do’s and Don’ts

### Do:
- **Embrace White Space:** If a section feels crowded, increase padding using `spacing-12` (4rem) or `spacing-16` (5.5rem).
- **Intentional Asymmetry:** Shift your recipe grid so some cards span 2 columns while others span 1, creating a rhythmic, non-repetitive flow.
- **Responsive Fluidity:** Use `clamp()` for typography so headings scale smoothly between mobile and desktop without awkward breakpoints.

### Don’t:
- **Don’t use 100% Black:** Always use `on_surface` (#191c1c). Pure black kills the "freshness" of the ingredient colors.
- **Don’t use standard "Card Shadows":** Rely on the Tonal Layering (color shifts) first. Shadows are a last resort for extreme elevation.
- **Don’t use 1px Dividers:** If you need to separate content, use a `spacing-8` (2.75rem) gap or a subtle `surface_variant` background block.