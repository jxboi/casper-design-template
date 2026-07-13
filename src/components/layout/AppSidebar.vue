<script setup lang="ts">
import {computed} from "vue";
import {ChevronsUpDown, Triangle} from "@lucide/vue";
import {cn} from "@/lib/utils";
import {navigation} from "./navigation";

const props = defineProps<{
  /** When true the sidebar collapses to an icon rail. */
  collapsed?: boolean;
  /** Label of the currently active nav item. */
  active?: string;
}>();

const emit = defineEmits<{
  (e: "select", label: string): void;
}>();

const activeItem = computed(() => props.active ?? "Overview");
</script>

<template>
  <aside :class="cn('flex h-svh shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-out', collapsed ? 'w-16' : 'w-64')">
    <!-- Brand -->
    <div class="flex h-16 items-center gap-2 px-4">
      <div class="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Triangle class="size-4 fill-current" />
      </div>
      <span v-if="!collapsed" class="truncate text-sm font-semibold tracking-tight">Acme Inc.</span>
    </div>

    <!-- Nav -->
    <nav class="flex-1 overflow-y-auto px-2 py-2">
      <div v-for="(group, gi) in navigation" :key="gi" class="mb-4 last:mb-0">
        <p v-if="group.title && !collapsed" class="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {{ group.title }}
        </p>
        <ul class="space-y-0.5">
          <li v-for="item in group.items" :key="item.label">
            <button type="button" :title="collapsed ? item.label : undefined" :class="cn('group flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors', activeItem === item.label ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground', collapsed && 'justify-center px-0')" @click="emit('select', item.label)">
              <component :is="item.icon" class="size-4 shrink-0" />
              <span v-if="!collapsed" class="flex-1 truncate text-left">{{ item.label }}</span>
              <span v-if="item.badge && !collapsed" class="rounded-full bg-muted px-2 py-0.5 text-xs font-normal text-muted-foreground">
                {{ item.badge }}
              </span>
            </button>
          </li>
        </ul>
      </div>
    </nav>

    <!-- User -->
    <div class="border-t border-sidebar-border p-2">
      <button type="button" :class="cn('flex w-full items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors hover:bg-sidebar-accent/60', collapsed && 'justify-center px-0')">
        <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"> JY </span>
        <template v-if="!collapsed">
          <span class="flex-1 truncate text-left">
            <span class="block truncate font-medium leading-tight">Jiaxing Yee</span>
            <span class="block truncate text-xs text-muted-foreground">Pro plan</span>
          </span>
          <ChevronsUpDown class="size-4 shrink-0 text-muted-foreground" />
        </template>
      </button>
    </div>
  </aside>
</template>
