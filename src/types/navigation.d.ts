export interface NavigationItem {
  name: string;
  path: string;
  icon: string;
  showInMobile: boolean;
  requireAuth?: boolean;
  showBadge?: boolean;
}
