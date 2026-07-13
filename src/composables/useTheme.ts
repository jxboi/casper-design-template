import {computed} from "vue";
import {useColorMode} from "@vueuse/core";

/**
 * Light/dark theme controller.
 *
 * Toggles the `dark` class on `<html>`, which drives the `.dark` token
 * overrides defined in `src/style.css`. Preference is persisted to
 * localStorage by `useColorMode`.
 */
export function useTheme() {
  const mode = useColorMode({
    attribute: "class",
    modes: {
      light: "",
      dark: "dark",
    },
  });

  const isDark = computed(() => mode.value === "dark");

  function toggleTheme() {
    mode.value = mode.value === "dark" ? "light" : "dark";
  }

  return {mode, isDark, toggleTheme};
}
