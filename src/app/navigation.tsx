import { Home } from "lucide-react";
import type { ReactNode } from "react";

export type NavigationLeafItem = {
  key: string;
  label: string;
  path: string;
  icon: ReactNode;
};

export type NavigationGroupItem = {
  key: string;
  label: string;
  icon: ReactNode;
  children: NavigationItem[];
};

export type NavigationItem = NavigationLeafItem | NavigationGroupItem;

export const navigationItems: NavigationItem[] = [
  {
    key: "home",
    label: "开始使用",
    path: "/home",
    icon: <Home size={18} />,
  },
];

export function isNavigationGroupItem(item: NavigationItem): item is NavigationGroupItem {
  return "children" in item;
}

export function flattenNavigationItems(items = navigationItems): NavigationLeafItem[] {
  return items.flatMap((item) =>
    isNavigationGroupItem(item) ? flattenNavigationItems(item.children) : [item],
  );
}
