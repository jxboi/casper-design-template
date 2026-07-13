/**
 * Spacing scale (rem), mirroring Tailwind's 4px-based scale for the steps most
 * commonly used inside primitives. Use these when spacing must be computed in
 * JS; prefer Tailwind utility classes (`p-4`, `gap-2`, …) inside templates.
 */

export const spacing = {
  0: "0rem",
  px: "1px",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  2.5: "0.625rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
} as const;

export type Spacing = keyof typeof spacing;
