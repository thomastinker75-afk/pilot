import { AGE_BANDS, APPS, CHECKLISTS } from "./data.ts";

export const SITE_PATHS = [
  "/",
  "/age-guides",
  ...AGE_BANDS.map(({ slug }) => `/age-guides/${slug}`),
  "/apps",
  ...APPS.map(({ slug }) => `/apps/${slug}`),
  "/apps-audit",
  ...APPS.map(({ slug }) => `/apps-audit/${slug}`),
  "/glossary",
  "/search",
  "/checklists",
  ...CHECKLISTS.map(({ slug }) => `/checklists/${slug}`),
  "/news",
  "/help",
  "/about",
  "/editorial-standards",
  "/privacy",
];

// Editorial alternatives remain available for review, but never enter the public sitemap.
export const PUBLIC_PATHS = SITE_PATHS.filter(path => path !== "/search" && !/^\/apps-audit(?:\/|$)/.test(path));
