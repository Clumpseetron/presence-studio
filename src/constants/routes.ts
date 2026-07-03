export const ROUTES = {
  DASHBOARD: "/",
  PROJECTS: "/projects",
  EDITOR: "/editor",
  ASSETS: "/assets",
  TEMPLATES: "/templates",
  HISTORY: "/history",
  SETTINGS: "/settings",
} as const;

export type RouteKey = keyof typeof ROUTES;
