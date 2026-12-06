import { APPS, AGE_BANDS, CHECKLISTS } from "./data.ts";
import { GUIDE_UPDATES } from "./guide-updates.ts";

export const REVIEW_INFORMATION_DATE = "2026-11-26";
export const REVIEW_INFORMATION_LABEL = "26 November 2026";
export type ReviewRecord = {
  path: string;
  title: string;
  contentDate: string;
  dateLabel: string;
  dateMeaning: string;
  deviceRelevant: boolean;
  priority: "First review" | "Later review";
  reviewFocus: string;
};
const firstApps = new Set([
  "telegram",
  "snapchat",
  "discord",
  "ngl-sendit",
  "omegle-style",
  "character-ai",
  "replika",
]);
const date = (slug: string) =>
  GUIDE_UPDATES[slug]
    ? { contentDate: "2026-11-04", dateLabel: "4 November 2026" }
    : { contentDate: "2026-11-19", dateLabel: "19 November 2026" };
export const REVIEW_RECORDS: ReviewRecord[] = [
  ...APPS.map((a) => ({
    path: `/apps/${a.slug}/`,
    title: a.name,
    ...date(a.slug),
    dateMeaning: "Editorial content update; specific source checks are described in the guide.",
    deviceRelevant: true,
    priority: firstApps.has(a.slug) ? ("First review" as const) : ("Later review" as const),
    reviewFocus:
      "Contact, privacy, age-rule claims, reporting, limits of controls and language that could imply suitability.",
  })),
  ...AGE_BANDS.map((a) => ({
    path: `/age-guides/${a.slug}/`,
    title: `Ages ${a.range}: ${a.headline}`,
    ...date(a.slug),
    dateMeaning: "Editorial content update; research and source dates remain separate.",
    deviceRelevant: true,
    priority: "Later review" as const,
    reviewFocus:
      "Age-appropriate advice, strength of research claims, escalation and distinction between age eligibility and suitability.",
  })),
  ...CHECKLISTS.map((c) => ({
    path: `/checklists/${c.slug}/`,
    title: c.title,
    ...date(c.slug),
    dateMeaning: "Editorial content update; it does not record a hands-on settings test.",
    deviceRelevant: true,
    priority: "Later review" as const,
    reviewFocus:
      "Instructions and limitations; separately commission a test on a documented device, OS and account type.",
  })),
  {
    path: "/help/",
    title: "Get Help",
    contentDate: "2026-09-21",
    dateLabel: "21 September 2026",
    dateMeaning:
      "Recorded reporting and support-link check; not an independent safeguarding review.",
    deviceRelevant: false,
    priority: "First review",
    reviewFocus:
      "Immediate actions, handling of sexual images, reporting and removal routes, urgent versus non-urgent help and jurisdiction.",
  },
  {
    path: "/glossary/",
    title: "Slang and emoji dictionary",
    contentDate: "2026-09-21",
    dateLabel: "21 September 2026",
    dateMeaning:
      "Wording and meaning-reference review; not a survey of current teen usage or an assessment of intent.",
    deviceRelevant: false,
    priority: "Later review",
    reviewFocus:
      "Ambiguity, contextual meanings, source quality and labels that could imply risk or certainty.",
  },
  {
    path: "/news/",
    title: "News and Research",
    contentDate: "2026-09-21",
    dateLabel: "21 September 2026",
    dateMeaning: "Reference and framing update; not a systematic or clinical review.",
    deviceRelevant: false,
    priority: "Later review",
    reviewFocus:
      "Study limitations, causal claims, headline framing, source dates and separation of reporting from evidence.",
  },
];
export const getReviewRecord = (path: string) =>
  REVIEW_RECORDS.find((record) => record.path === path);
