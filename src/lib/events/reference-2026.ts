import rawEvents from "../../../scripts/reference-events-2026.json";

export type ReferenceEventSeed = {
  id: string;
  slug: string;
  heading: string;
  description: string;
  date: string;
  startTime: string;
  dateTbd?: boolean;
  day?: 1 | 2;
  subtitle?: string;
  division?: "Men" | "Women";
  timeNote?: string;
  coordinators?: Array<{ name: string; phone: string }>;
  imageUrl?: string;
  imageAlt?: string;
  eventName: string;
  location: string;
  category: string;
  rules: string[];
  whatsappUrl: string | null;
  actionType: "link" | "calendar" | "none";
  status: "draft" | "published";
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

/**
 * Bundled fallback for the published Events-tab records. The single source of
 * truth is `scripts/reference-events-2026.json`, which is also used by the SQL
 * seed generator.
 */
export const reference2026Events: ReferenceEventSeed[] =
  rawEvents as ReferenceEventSeed[];
