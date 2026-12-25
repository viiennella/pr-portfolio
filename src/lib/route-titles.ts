const titles: Record<string, string> = {
  "/": "Cover",
  "/concepts": "Studies",
  "/writing": "Journal",
  "/record": "Curriculum",
  "/contact": "Contact",
};

export function getRouteTitle(pathname: string) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith("/concepts/")) return "Studies";
  if (pathname.startsWith("/writing/")) return "Journal";
  return "Tevin Windsor";
}
