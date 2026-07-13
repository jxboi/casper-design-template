/**
 * Border-radius tokens. Derived from the `--radius` base variable via the
 * Tailwind `@theme` block in `src/style.css`.
 */

export const radius = {
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
} as const;

export type Radius = keyof typeof radius;
