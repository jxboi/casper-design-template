import type {Component} from "vue";
import {LayoutDashboard, Rocket, BarChart3, Gauge, ScrollText, Database, Blocks, ShieldCheck, Flag, Sparkles, Settings} from "@lucide/vue";

/** A single sidebar navigation entry. */
export interface NavItem {
  label: string;
  icon: Component;
  /** Optional badge shown to the right of the label (e.g. counts, "New"). */
  badge?: string;
}

/** A titled group of sidebar navigation entries. */
export interface NavGroup {
  title?: string;
  items: NavItem[];
}

/**
 * Sidebar navigation model.
 *
 * Grouped like the Vercel project dashboard: a primary group followed by
 * secondary tooling. Edit this list to change the sidebar contents.
 */
export const navigation: NavGroup[] = [
  {
    items: [
      {label: "Overview", icon: LayoutDashboard},
      {label: "Deployments", icon: Rocket, badge: "12"},
      {label: "Analytics", icon: BarChart3},
      {label: "Speed Insights", icon: Gauge},
      {label: "Logs", icon: ScrollText},
    ],
  },
  {
    title: "Platform",
    items: [
      {label: "Storage", icon: Database},
      {label: "Integrations", icon: Blocks},
      {label: "Firewall", icon: ShieldCheck},
      {label: "Flags", icon: Flag},
      {label: "AI", icon: Sparkles, badge: "New"},
    ],
  },
  {
    title: "Workspace",
    items: [{label: "Settings", icon: Settings}],
  },
];

/** Horizontal tab menu shown at the top of the content area. */
export const menuTabs = ["Project", "Deployments", "Analytics", "Logs", "Observability", "Settings"];
