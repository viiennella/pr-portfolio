const titles: Record<string, string> = {
  "/": "The Rewrite",
  "/work": "Selected Work",
  "/services": "Practice Areas",
  "/insights": "Insights",
  "/about": "About",
  "/contact": "Contact",
};

export function getRouteTitle(pathname: string) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith("/work/")) return "Case Study";
  if (pathname.startsWith("/insights/")) return "Insight";
  if (pathname.startsWith("/services/")) return "Service";
  return "The Rewrite";
}
