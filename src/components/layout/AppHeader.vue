<script setup lang="ts">
import {PanelLeft, Search, Bell, Moon, Sun, ChevronRight, Plus} from "@lucide/vue";
import {Button} from "@/components/ui";
import {useTheme} from "@/composables";
import {menuTabs} from "./navigation";

defineProps<{
  /** Label of the currently active menu tab. */
  activeTab?: string;
}>();

const emit = defineEmits<{
  (e: "toggle-sidebar"): void;
  (e: "select-tab", tab: string): void;
}>();

const {isDark, toggleTheme} = useTheme();
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
    <!-- Top bar -->
    <div class="flex h-16 items-center gap-3 px-4">
      <Button variant="ghost" size="icon" class="shrink-0" @click="emit('toggle-sidebar')">
        <PanelLeft class="size-4" />
      </Button>

      <!-- Breadcrumb -->
      <nav class="flex min-w-0 items-center gap-2 text-sm">
        <span class="truncate font-medium">Acme Inc.</span>
        <ChevronRight class="size-4 shrink-0 text-muted-foreground" />
        <span class="truncate font-medium">web-platform</span>
        <span class="hidden rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground sm:inline"> Production </span>
      </nav>

      <div class="ml-auto flex items-center gap-1">
        <div class="relative hidden md:block">
          <Search class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Search…" class="h-9 w-56 rounded-md border border-input bg-background pl-8 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring" />
        </div>
        <Button variant="ghost" size="icon" @click="toggleTheme">
          <Moon v-if="!isDark" class="size-4" />
          <Sun v-else class="size-4" />
        </Button>
        <Button variant="ghost" size="icon">
          <Bell class="size-4" />
        </Button>
        <Button size="sm" class="ml-1 hidden sm:inline-flex">
          <Plus class="size-4" />
          Deploy
        </Button>
      </div>
    </div>

    <!-- Menu tabs -->
    <nav class="flex items-center gap-1 overflow-x-auto px-2">
      <button v-for="tab in menuTabs" :key="tab" type="button" class="relative whitespace-nowrap px-3 py-2.5 text-sm font-medium transition-colors" :class="(activeTab ?? 'Project') === tab ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'" @click="emit('select-tab', tab)">
        {{ tab }}
        <span v-if="(activeTab ?? 'Project') === tab" class="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />
      </button>
    </nav>
  </header>
</template>
