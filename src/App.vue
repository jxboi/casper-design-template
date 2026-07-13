<script setup lang="ts">
import {GitBranch, Clock, ArrowUpRight, Activity, Users, Zap} from "@lucide/vue";
import {AppShell} from "@/components/layout";
import {Button} from "@/components/ui";

const stats = [
  {label: "Requests", value: "1.2M", delta: "+12.4%", icon: Activity},
  {label: "Visitors", value: "48.9K", delta: "+3.1%", icon: Users},
  {label: "Edge P95", value: "42ms", delta: "-8ms", icon: Zap},
];

const deployments = [
  {branch: "main", status: "Ready", env: "Production", time: "2m ago", hash: "a1b2c3d"},
  {branch: "feat/nav", status: "Building", env: "Preview", time: "8m ago", hash: "e4f5g6h"},
  {branch: "fix/auth", status: "Ready", env: "Preview", time: "1h ago", hash: "i7j8k9l"},
  {branch: "chore/deps", status: "Error", env: "Preview", time: "3h ago", hash: "m0n1o2p"},
];

const statusStyles: Record<string, string> = {
  Ready: "bg-emerald-500",
  Building: "bg-amber-500",
  Error: "bg-destructive",
};
</script>

<template>
  <AppShell>
    <!-- Page header -->
    <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">Project Overview</h1>
        <p class="mt-1 text-sm text-muted-foreground">Monitor deployments, traffic, and performance.</p>
      </div>
      <Button variant="outline" size="sm">
        Visit
        <ArrowUpRight class="size-4" />
      </Button>
    </div>

    <!-- Stat cards -->
    <div class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="rounded-xl border border-border bg-card p-5 text-card-foreground"
      >
        <div class="flex items-center justify-between">
          <span class="text-sm text-muted-foreground">{{ stat.label }}</span>
          <component :is="stat.icon" class="size-4 text-muted-foreground" />
        </div>
        <div class="mt-3 flex items-baseline gap-2">
          <span class="text-2xl font-semibold tracking-tight">{{ stat.value }}</span>
          <span class="text-xs font-medium text-emerald-600 dark:text-emerald-400">{{ stat.delta }}</span>
        </div>
      </div>
    </div>

    <!-- Deployments -->
    <div class="rounded-xl border border-border bg-card text-card-foreground">
      <div class="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 class="text-sm font-semibold">Recent Deployments</h2>
        <Button variant="ghost" size="sm">View all</Button>
      </div>
      <ul class="divide-y divide-border">
        <li
          v-for="d in deployments"
          :key="d.hash"
          class="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-accent/50"
        >
          <span class="flex size-2.5 shrink-0 rounded-full" :class="statusStyles[d.status]" />
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2 text-sm font-medium">
              <GitBranch class="size-3.5 text-muted-foreground" />
              <span class="truncate">{{ d.branch }}</span>
              <code class="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">{{ d.hash }}</code>
            </div>
            <div class="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
              <span>{{ d.status }}</span>
              <span>·</span>
              <span>{{ d.env }}</span>
            </div>
          </div>
          <div class="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
            <Clock class="size-3.5" />
            {{ d.time }}
          </div>
        </li>
      </ul>
    </div>
  </AppShell>
</template>
