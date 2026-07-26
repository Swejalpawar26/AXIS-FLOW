---
name: AxisFlow
colors:
  surface: '#f3fcef'
  surface-dim: '#d4ddd0'
  surface-bright: '#f3fcef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#edf6ea'
  surface-container: '#e8f0e4'
  surface-container-high: '#e2ebde'
  surface-container-highest: '#dce5d9'
  on-surface: '#161d16'
  on-surface-variant: '#3d4a3d'
  inverse-surface: '#2a322a'
  inverse-on-surface: '#ebf3e7'
  outline: '#6d7b6c'
  outline-variant: '#bccbb9'
  surface-tint: '#006e2f'
  primary: '#006e2f'
  on-primary: '#ffffff'
  primary-container: '#22c55e'
  on-primary-container: '#004b1e'
  inverse-primary: '#4ae176'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#565e74'
  on-tertiary: '#ffffff'
  tertiary-container: '#a4abc4'
  on-tertiary-container: '#383f54'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6bff8f'
  primary-fixed-dim: '#4ae176'
  on-primary-fixed: '#002109'
  on-primary-fixed-variant: '#005321'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f3fcef'
  on-background: '#161d16'
  surface-variant: '#dce5d9'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-xs:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is centered on a "Precision Wealth" narrative—balancing the rigor of high-finance with the serenity of a lifestyle application. The aesthetic is a fusion of **Modern Corporate** and **Glassmorphism**, drawing heavy inspiration from the clean, high-performance interfaces of Linear and Apple. 

The goal is to evoke an immediate sense of calm and competence. This is achieved through a "layered light" approach: high levels of whitespace, hyper-organized information density, and subtle depth through translucency. The interface should feel like an expensive physical instrument—precise, weighted, and effortless.

## Colors
The palette utilizes a "functional wash" strategy. The **Primary Green (#22C55E)** is reserved for growth indicators, success states, and primary calls to action, symbolizing financial health. The **Secondary Blue (#3B82F6)** acts as a navigational guide and interactive signal. 

The background hierarchy is critical:
- **Base:** #F8FAFC (The canvas).
- **Surface:** #FFFFFF (Primary containers/cards).
- **Sub-surface:** Transparent white overlays (10-40% opacity) used for glassmorphic elements to create an "etched glass" effect over gradients or imagery.

## Typography
This design system relies exclusively on **Inter** to maintain a systematic, utilitarian feel. The hierarchy is driven by tight tracking (letter spacing) on large displays to mimic premium editorial layouts, and slightly increased tracking on small labels for maximum legibility in data-heavy views. Use "SemiBold" (600) for interactive elements and "Regular" (400) for descriptive content to ensure a clear distinction between what is actionable and what is informational.

## Layout & Spacing
The system uses a **Fluid-Fixed hybrid grid**. On desktop, content is constrained to a 1200px max-width container with a 12-column structure. On mobile, a single-column layout with 16px side margins is standard.

Spacing follows a strict 4px/8px baseline grid. Internal card padding should be generous (24px or 32px) to reinforce the "Minimal" brand pillar. Avoid "cramming" data; instead, use vertical scrolling and progressive disclosure to keep views uncluttered.

## Elevation & Depth
Depth is created through "Ambient Softness" rather than harsh shadows. 
- **Level 1 (Base):** Flat background #F8FAFC.
- **Level 2 (Cards):** White background with a 1px solid border (#E2E8F0) and a very soft, diffused shadow (0px 4px 20px rgba(15, 23, 42, 0.05)).
- **Level 3 (Modals/Overlays):** Glassmorphic surface (White at 70% opacity) with a `backdrop-filter: blur(12px)` and a subtle 1px white inner-stroke to simulate light catching the edge of the glass.

## Shapes
A "Rounded" logic (0.5rem base) is applied throughout to soften the professional tone. 
- **Buttons and Inputs:** Use the base `0.5rem` (8px).
- **Cards and Modals:** Use `1rem` (16px) for a more pronounced, friendly structure.
- **Inner elements:** When nesting elements (e.g., a button inside a card), the inner radius should be 4px smaller than the outer radius to maintain visual harmony.

## Components
- **Buttons:** Primary buttons use a solid #22C55E with white text. Secondary buttons use a white background with a 1px #E2E8F0 border and #0F172A text. All buttons should have a slight 2px vertical "lift" on hover via shadow adjustment.
- **Inputs:** Use a soft-gray background (#F1F5F9) in the default state, transitioning to a white background with a 1px #3B82F6 border on focus.
- **Chips:** Highly rounded (pill-shaped) with low-saturation backgrounds (e.g., 10% opacity of the label color) for categorization without visual noise.
- **Lists:** Clean rows separated by 1px #E2E8F0 dividers. For financial data, use tabular lining figures for numbers to ensure vertical alignment.
- **Charts:** Use thin 2px lines for line charts with soft area gradients underneath, maintaining the glassmorphic feel.