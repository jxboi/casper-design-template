/**
 * Semantic color tokens.
 *
 * The single source of truth for color values lives in the CSS custom
 * properties defined in `src/style.css` (`:root` and `.dark`). These accessors
 * expose those variables to TypeScript/JS contexts where Tailwind classes are
 * not available — e.g. Chart.js datasets, `<canvas>` drawing, or inline styles.
 */

export const colorTokens = {
  background: "var(--background)",
  foreground: "var(--foreground)",
  card: "var(--card)",
  cardForeground: "var(--card-foreground)",
  popover: "var(--popover)",
  popoverForeground: "var(--popover-foreground)",
  primary: "var(--primary)",
  primaryForeground: "var(--primary-foreground)",
  secondary: "var(--secondary)",
  secondaryForeground: "var(--secondary-foreground)",
  muted: "var(--muted)",
  mutedForeground: "var(--muted-foreground)",
  accent: "var(--accent)",
  accentForeground: "var(--accent-foreground)",
  destructive: "var(--destructive)",
  border: "var(--border)",
  input: "var(--input)",
  ring: "var(--ring)",
  chart1: "var(--chart-1)",
  chart2: "var(--chart-2)",
  chart3: "var(--chart-3)",
  chart4: "var(--chart-4)",
  chart5: "var(--chart-5)",
  sidebar: "var(--sidebar)",
  sidebarForeground: "var(--sidebar-foreground)",
  sidebarPrimary: "var(--sidebar-primary)",
  sidebarPrimaryForeground: "var(--sidebar-primary-foreground)",
  sidebarAccent: "var(--sidebar-accent)",
  sidebarAccentForeground: "var(--sidebar-accent-foreground)",
  sidebarBorder: "var(--sidebar-border)",
  sidebarRing: "var(--sidebar-ring)",
} as const;

export type ColorToken = keyof typeof colorTokens;

/** Ordered palette for data visualisations (Chart.js, etc.). */
export const chartColors = [colorTokens.chart1, colorTokens.chart2, colorTokens.chart3, colorTokens.chart4, colorTokens.chart5] as const;
