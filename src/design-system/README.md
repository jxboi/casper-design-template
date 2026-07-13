# Design System

The foundation that houses reusable primitives for this app. It layers on top of Vue 3 + Tailwind v4 + shadcn-vue conventions.

## Structure

```
src/
├─ design-system/          # foundation: design tokens
│  ├─ tokens/
│  │  ├─ colors.ts         # semantic colors → CSS variables
│  │  ├─ typography.ts     # font family / size / weight / line-height
│  │  ├─ spacing.ts        # spacing scale (rem)
│  │  └─ radius.ts         # border-radius scale
│  └─ index.ts             # `@/design-system` entry point
│
├─ components/
│  └─ ui/                  # primitives live here (one folder each)
│     ├─ button/
│     │  ├─ Button.vue     # markup + props
│     │  └─ index.ts       # cva variants + re-export
│     └─ index.ts          # `@/components/ui` barrel
│
├─ composables/            # shared composables (e.g. useTheme)
└─ lib/utils.ts            # `cn()` class-merge helper
```

## Design tokens

The **source of truth** for visual values is the CSS custom properties in [`src/style.css`](../style.css) (`:root` for light, `.dark` for dark). Tailwind utilities (`bg-primary`, `text-muted-foreground`, `rounded-lg`, …) consume them directly — always prefer utilities inside templates.

The `design-system/tokens` modules mirror those variables for **programmatic** use (Chart.js datasets, canvas, inline styles):

```ts
import {colorTokens, chartColors, radius} from "@/design-system";

colorTokens.primary; // "var(--primary)"
chartColors; // ordered palette for charts
```

## Adding a primitive

Use `button/` as the template:

1. Create `src/components/ui/<name>/`.
2. Add `index.ts` with a `cva` variants export + `export { default as <Name> } from "./<Name>.vue"`.
3. Add `<Name>.vue` — merge classes with `cn(...)` and accept a `class` prop for overrides.
4. Re-export from `src/components/ui/index.ts`.

Consume anywhere:

```vue
<script setup lang="ts">
import {Button} from "@/components/ui";
</script>

<template>
  <Button variant="outline" size="lg">Click me</Button>
</template>
```

## Theming

`useTheme()` toggles the `dark` class on `<html>` and persists the choice:

```ts
import {useTheme} from "@/composables";

const {isDark, toggleTheme} = useTheme();
```
