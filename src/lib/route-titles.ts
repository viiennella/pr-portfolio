const titles: Record<string, string> = {
  "/": "Cover",
  "/concepts": "Studies",
  "/writing": "Reading Room",
  "/record": "The Record",
  "/contact": "Correspondence",
};
export function getRouteTitle(pathname: string) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith("/concepts/")) return "Studies";
  if (pathname.startsWith("/writing/")) return "Reading Room";
  return "Tevin Windsor";
}
