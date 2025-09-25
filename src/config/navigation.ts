import type { NavigationItem } from "../types/navigation";

// Navigation configuration - add new nav items here and they'll automatically appear in the layout
export const navigationItems: NavigationItem[] = [
  {
    name: "Home",
    path: "/",
    icon: "🏠",
    showInMobile: true,
  },
  {
    name: "Products",
    path: "/products",
    icon: "📦",
    showInMobile: true,
  },
  {
    name: "Categories",
    path: "/categories",
    icon: "📂",
    showInMobile: true,
  },
  {
    name: "Brands",
    path: "/brands",
    icon: "🏷️",
    showInMobile: true,
  },
  {
    name: "Wishlist",
    path: "/wishlist",
    icon: "❤️",
    showInMobile: true,
    requireAuth: true,
  },
  {
    name: "Cart",
    path: "/cart",
    icon: "🛒",
    showInMobile: true,
    requireAuth: true,
    showBadge: true,
  },
  {
    name: "Profile",
    path: "/userprofile",
    icon: "👤",
    showInMobile: false,
    requireAuth: true,
    showBadge: true,
  },
] as const;

// Helper functions for navigation
export const getPublicNavItems = (): NavigationItem[] =>
  navigationItems.filter((item) => !item.requireAuth);

export const getAuthenticatedNavItems = (): NavigationItem[] => navigationItems;

export const getMobileNavItems = (): NavigationItem[] =>
  navigationItems.filter((item) => item.showInMobile);

export const getNavItemsWithBadge = (): NavigationItem[] =>
  navigationItems.filter((item) => item.showBadge);
