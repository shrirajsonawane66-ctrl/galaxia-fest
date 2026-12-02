import type { EventRecord } from "./types";

export const SAMPLE_EVENT_IDS = [
  "11111111-1111-4111-8111-111111111111",
  "22222222-2222-4222-8222-222222222222",
  "33333333-3333-4333-8333-333333333333",
  "44444444-4444-4444-8444-444444444444",
  "55555555-5555-4555-8555-555555555555",
  "66666666-6666-4666-8666-666666666666",
];

const now = "2025-11-01T00:00:00.000Z";

type LegacySample = Omit<
  EventRecord,
  | "title"
  | "subtitle"
  | "day"
  | "theme"
  | "startsAt"
  | "timeNote"
  | "coordinators"
  | "rules"
  | "whatsappUrl"
  | "formUrl"
  | "isPublished"
>;

const legacySamples: LegacySample[] = [
  {
    id: SAMPLE_EVENT_IDS[0],
    slug: "day-1-main-stage-opening",
    heading: "Day 1 · Main Stage",
    description: "Sample event — the gates open with a full cosmic overture and student showcase.",
    date: "2025-12-19",
    startTime: "10:30",
    endTime: "12:00",
    imageUrl:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Concert crowd under warm stage lights",
    eventName: "Opening Ceremony",
    location: "Cosmos Stage",
    category: "Music",
    actionLabel: "Register",
    actionType: "link",
    actionUrl: "https://galaxia-i-fest.in/#passes",
    status: "published",
    featured: true,
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SAMPLE_EVENT_IDS[1],
    slug: "day-1-neon-dance-battle",
    heading: "Day 1 · Arena",
    description: "Sample event — crews battle under neon light for the Galaxia dance crown.",
    date: "2025-12-19",
    startTime: "14:00",
    endTime: "16:30",
    imageUrl:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dancers performing on a lit stage",
    eventName: "Neon Dance Battle",
    location: "Void Arena",
    category: "Dance",
    actionLabel: "Add to calendar",
    actionType: "calendar",
    status: "published",
    featured: false,
    sortOrder: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SAMPLE_EVENT_IDS[2],
    slug: "day-2-valorant-lan-finals",
    heading: "Day 2 · Gaming Dome",
    description: "Sample event — the campus LAN finals stream live with a ₹25k prize pool.",
    date: "2025-12-20",
    startTime: "11:00",
    endTime: "17:00",
    imageUrl:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Gaming setup with neon keyboard and monitor",
    eventName: "Valorant LAN Finals",
    location: "Gaming Dome",
    category: "Gaming",
    actionLabel: "Register",
    actionType: "link",
    actionUrl: "https://galaxia-i-fest.in/#passes",
    status: "published",
    featured: true,
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SAMPLE_EVENT_IDS[3],
    slug: "day-2-ai-jam-workshop",
    heading: "Day 2 · Lab",
    description: "Sample event — build a tiny generative music app in a hands-on AI jam.",
    date: "2025-12-20",
    startTime: "13:30",
    endTime: "15:30",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Circuit board and laptop on a workshop desk",
    eventName: "AI Jam Workshop",
    location: "Innovation Lab",
    category: "Tech",
    actionLabel: "Reserve seat",
    actionType: "link",
    actionUrl: "https://galaxia-i-fest.in/#passes",
    status: "published",
    featured: false,
    sortOrder: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SAMPLE_EVENT_IDS[4],
    slug: "day-3-cosplay-runway",
    heading: "Day 3 · Runway",
    description: "Sample event — cosplayers take the runway for the Galaxia multiverse finals.",
    date: "2025-12-21",
    startTime: "12:00",
    endTime: "14:00",
    imageUrl:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Performer in costume on a stage",
    eventName: "Cosplay Runway",
    location: "Nebula Runway",
    category: "Workshop",
    actionLabel: "Add to calendar",
    actionType: "calendar",
    status: "published",
    featured: true,
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SAMPLE_EVENT_IDS[5],
    slug: "day-3-closing-headliner",
    heading: "Day 3 · Main Stage",
    description: "Sample event — the closing headliner brings the cosmos down for the final night.",
    date: "2025-12-21",
    startTime: "19:00",
    endTime: "22:30",
    imageUrl:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Singer performing under blue stage lights",
    eventName: "Closing Headliner",
    location: "Cosmos Stage",
    category: "Music",
    actionLabel: "Get passes",
    actionType: "link",
    actionUrl: "https://galaxia-i-fest.in/#passes",
    status: "published",
    featured: false,
    sortOrder: 2,
    createdAt: now,
    updatedAt: now,
  },
];

export const sampleEvents: EventRecord[] = legacySamples.map((sample) => ({
  ...sample,
  title: sample.eventName,
  subtitle: "",
  day: sample.date === "2025-12-19" ? 1 : 2,
  theme: sample.heading,
  startsAt: new Date(`${sample.date}T${sample.startTime}:00+05:30`).toISOString(),
  timeNote: "",
  coordinators: [],
  rules: [],
  whatsappUrl: null,
  formUrl: null,
  isPublished: sample.status === "published",
}));
