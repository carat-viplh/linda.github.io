---
name: NEURAL_LINK_OS
colors:
  surface: '#0e131e'
  surface-dim: '#0e131e'
  surface-bright: '#343946'
  surface-container-lowest: '#090e19'
  surface-container-low: '#171b27'
  surface-container: '#1b1f2b'
  surface-container-high: '#252a36'
  surface-container-highest: '#303541'
  on-surface: '#dee2f2'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#dee2f2'
  inverse-on-surface: '#2b303c'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#ffabf3'
  on-secondary: '#5b005b'
  secondary-container: '#fe00fe'
  on-secondary-container: '#500050'
  tertiary: '#faf3ff'
  on-tertiary: '#3c0090'
  tertiary-container: '#e1d2ff'
  on-tertiary-container: '#7213ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#ffd7f5'
  secondary-fixed-dim: '#ffabf3'
  on-secondary-fixed: '#380038'
  on-secondary-fixed-variant: '#810081'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d1bcff'
  on-tertiary-fixed: '#23005b'
  on-tertiary-fixed-variant: '#5700c9'
  background: '#0e131e'
  on-background: '#dee2f2'
  surface-variant: '#303541'
typography:
  display-xl:
    fontFamily: Syne
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Syne
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Syne
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.15em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
spacing:
  unit: 4px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 48px
  container-max: 1440px
---

## Brand & Style

The visual identity of the design system is rooted in high-fidelity cyberpunk brutalism. It targets a developer-centric, tech-literate audience that values information density and aggressive aesthetic precision. The emotional response is one of "high-stakes immersion"—the feeling of operating within a secure, high-speed neural interface.

The style is an avant-garde fusion of brutalist structure and glitch aesthetics. It rejects organic softness in favor of sharp 90-degree angles, monospaced data readouts, and simulated hardware artifacts. Visual depth is not achieved through physical shadows but through light-streaked scanlines, chromatic aberration, and holographic layering.

## Colors

The palette is anchored in a deep, pressurized black (`#0A0F1A`) that serves as the void for high-intensity neon signals. 

- **Primary (Cyan):** Used for interactive states, primary HUD borders, and core data highlights. It should appear to "emit" light.
- **Secondary (Magenta):** Reserved for system alerts, secondary actions, and decorative glitch offsets.
- **Tertiary (Electric Blue):** Used for background depth, holographic glass tints, and inactive status indicators.
- **Neutral:** A range of ultra-dark blues and blacks to create structural hierarchy without breaking the void.

All colors must be applied with high saturation. Backgrounds are strictly dark, ensuring that the "neon-white" text remains legible through high contrast.

## Typography

The typography strategy pairs the aggressive, wide-bodied expression of **Syne** for headlines with the technical precision of **JetBrains Mono** for all functional data.

Headlines should be treated as architectural elements. Large display text should occasionally feature a "glitch" treatment—a 2px horizontal offset in Magenta or Cyan to simulate signal interference. Body text is strictly monospaced to reinforce the "terminal" aesthetic, ensuring all data is aligned and easily scannable. Use all-caps labels for metadata and status strips to emphasize the HUD (Heads-Up Display) influence.

## Layout & Spacing

This design system utilizes a rigid 4px baseline grid to maintain mathematical alignment, mirroring technical blueprints. 

The layout follows a **Fixed Grid** model on desktop (12 columns) with aggressive internal padding within components. Layout sections are separated by 1px neon dividers rather than whitespace. 

**Breakpoints:**
- **Mobile (up to 768px):** Single column, 16px margins, vertical stacking of HUD modules.
- **Tablet (769px - 1024px):** 6-column layout, reduced horizontal gutters.
- **Desktop (1025px+):** 12-column layout, 48px margins.

Layout components should feel like "plug-in" modules. Use "safe area" frames—internal borders that sit 8px inside the actual container edge—to create the layered HUD effect.

## Elevation & Depth

Depth is conveyed through **chromatic layering** and **translucency**, not traditional shadows.

1.  **Level 0 (Floor):** Solid `#0A0F1A` background with a subtle, fixed scanline overlay (0.05 opacity).
2.  **Level 1 (Panels):** Semi-transparent surfaces (`rgba(10, 15, 26, 0.8)`) with a 1px solid border in Primary Cyan or Electric Blue.
3.  **Level 2 (Holographic):** Glassmorphism with a heavy backdrop-blur (20px) and a "glint" effect—a diagonal linear gradient across the surface.
4.  **Level 3 (Active/Warning):** Elements with an outer glow (`box-shadow: 0 0 15px primary_color_hex`) to simulate light emission.

Avoid soft blurs for anything other than light glows. All physical structural changes should be sharp and instantaneous.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Every element—buttons, input fields, cards, and panels—must have hard 90-degree corners. This reinforces the brutalist, industrial nature of the system. To add visual interest without rounding, use "clipped corners" (45-degree chamfers) on larger panels and primary buttons to evoke military-grade hardware interfaces.

## Components

### Buttons
- **Primary:** Sharp corners, Cyan background, black text. On hover, trigger a 2px Magenta offset "glitch."
- **Ghost:** 1px Cyan border, no background. Text glows on hover.

### HUD Project Cards
- Hard-edged containers with a 1px border. 
- Top-right corner features a "Status Strip"—a small, filled rectangular block with monospaced metadata.
- Background uses a subtle dark-to-transparent gradient.

### Sticky Navbar
- Translucent background (`#0A0F1A` at 80%) with a `backdrop-filter: blur`.
- No bottom border; instead, use a 2px Neon Cyan underline that glows and spans the full width of the viewport.

### Chips & Tags
- Small, rectangular blocks with 1px borders. 
- Text is always `label-caps`. 
- Use "Electric Blue" for category tags and "Magenta" for priority/alert tags.

### Input Fields
- Underline-only styling or full-box 1px border. 
- The caret (cursor) should be a solid, blinking Cyan block.
- Focus state triggers a persistent outer neon glow.

### Meta Status Strips
- Horizontal bands used at the top or bottom of panels.
- Contain scrolling "ticker" text or static system strings (e.g., "SYSTEM_READY", "LATENCY: 12ms").