<script setup lang="ts">
import {ref} from "vue";
import AppSidebar from "./AppSidebar.vue";
import AppHeader from "./AppHeader.vue";

const collapsed = ref(false);
const activeItem = ref("Overview");
const activeTab = ref("Project");
</script>

<template>
  <div class="flex min-h-svh bg-background text-foreground">
    <AppSidebar :collapsed="collapsed" :active="activeItem" @select="activeItem = $event" />

    <div class="flex min-w-0 flex-1 flex-col">
      <AppHeader :active-tab="activeTab" @toggle-sidebar="collapsed = !collapsed" @select-tab="activeTab = $event" />

      <!-- Content container -->
      <main class="flex-1 overflow-y-auto">
        <div class="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <slot :active-item="activeItem" :active-tab="activeTab" />
        </div>
      </main>
    </div>
  </div>
</template>
