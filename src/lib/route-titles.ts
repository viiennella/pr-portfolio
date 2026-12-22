const titles: Record<string, string> = {
  "/": "The Front Page",
  "/concepts": "The Dossiers",
  "/writing": "The Journal",
  "/record": "The Record",
  "/contact": "The Invitation",
};
export function getRouteTitle(pathname: string) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith("/concepts/")) return "Case File";
  if (pathname.startsWith("/writing/")) return "Reading Room";
  return "The Signal Edition";
}
