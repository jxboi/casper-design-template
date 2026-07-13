/**
 * Typography tokens.
 *
 * Font families resolve to Tailwind theme variables so they stay in sync with
 * `@theme` in `src/style.css`. Size/weight/line-height scales mirror the Tailwind
 * defaults used across primitives and are provided here for programmatic access.
 */

export const fontFamily = {
  sans: "var(--font-sans)",
  heading: "var(--font-heading)",
} as const;

export const fontSize = {
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
} as const;

export const fontWeight = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const lineHeight = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
} as const;

export type FontFamily = keyof typeof fontFamily;
export type FontSize = keyof typeof fontSize;
export type FontWeight = keyof typeof fontWeight;
export type LineHeight = keyof typeof lineHeight;
