"use client";

import * as React from "react";
import { CalendarX2, Filter, Sparkles } from "lucide-react";
import { EventScheduleCard } from "@/components/events/event-schedule-card";
import { formatEventDateLong } from "@/lib/events/format";
import type { EventRecord } from "@/lib/events/types";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type DayValue = "all" | "1" | "2" | "3";

const DAY_TABS: Array<{ value: DayValue; label: string; date: string }> = [
  { value: "all", label: "All", date: "" },
  ...siteConfig.eventDays.map((day) => ({
    value: day.label.replace("Day ", "") as DayValue,
    label: day.label,
    date: day.date,
  })),
];

const DAY_THREE_MESSAGE =
  "Day 3: Special performances by Amaal Mallik and Dhvani Bhanushali. Timings and venue will be announced.";

/** Within each day: start time ascending, then title. */
function sortForBrowser(events: EventRecord[]): EventRecord[] {
  return [...events].sort((a, b) => {
    if (a.startTime !== b.startTime) {
      if (!a.startTime) return 1;
      if (!b.startTime) return -1;
      return a.startTime.localeCompare(b.startTime);
    }
    return a.title.localeCompare(b.title);
  });
}

function dayHeading(dayNumber: number): string {
  const day = siteConfig.eventDays.find(
    (item) => item.label === `Day ${dayNumber}`
  );
  if (!day) return `Day ${dayNumber}`;
  return `Day ${dayNumber} · ${formatEventDateLong(day.date)}`;
}

const filterFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06123A]";

function DayThreeBanner() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5 text-[var(--text-body)] sm:px-6">
      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden />
      <p className="type-body">{DAY_THREE_MESSAGE}</p>
    </div>
  );
}

export function EventsBrowser({ events }: { events: EventRecord[] }) {
  const [day, setDay] = React.useState<DayValue>("all");
  const [category, setCategory] = React.useState("all");

  const categories = React.useMemo(
    () => Array.from(new Set(events.map((event) => event.category))).sort(),
    [events]
  );

  const filtered = React.useMemo(() => {
    const dayNumber = day === "all" ? null : Number(day);
    const list = events.filter(
      (event) =>
        (dayNumber === null || event.day === dayNumber) &&
        (category === "all" || event.category === category)
    );
    return sortForBrowser(list);
  }, [events, day, category]);

  const groups = React.useMemo(() => {
    return [1, 2]
      .map((dayNumber) => ({
        dayNumber,
        events: filtered.filter((event) => event.day === dayNumber),
      }))
      .filter((group) => group.events.length > 0);
  }, [filtered]);

  const showDayThree = day === "3" || (day === "all" && category === "all");
  const noEvents = filtered.length === 0;

  return (
    <div className="space-y-10 md:space-y-14">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex gap-2 overflow-x-auto pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible md:pr-0"
          role="tablist"
          aria-label="Filter events by day"
        >
          {DAY_TABS.map((item) => (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={day === item.value}
              onClick={() => setDay(item.value)}
              className={cn(
                "min-h-11 min-w-11 shrink-0 justify-center rounded-full border px-4 py-2 text-sm font-medium transition-colors md:min-h-0 md:min-w-0",
                filterFocus,
                day === item.value
                  ? "border-[#E5121F] bg-[#E5121F] text-white"
                  : "border-white/10 bg-white/[0.04] text-[var(--text-body)] hover:border-white/25"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible md:pr-0">
          <span className="type-small inline-flex shrink-0 items-center gap-1.5">
            <Filter className="h-4 w-4" aria-hidden /> Category
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={cn(
              "min-h-11 min-w-11 shrink-0 justify-center rounded-full border px-3 py-1.5 text-sm transition-colors md:min-h-0 md:min-w-0",
              filterFocus,
              category === "all"
                ? "border-[#FF3B4B]/60 bg-[#FF3B4B]/15 text-[var(--text-strong)]"
                : "border-white/10 bg-white/[0.04] text-[var(--text-muted)] hover:border-white/25"
            )}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "min-h-11 min-w-11 shrink-0 justify-center rounded-full border px-3 py-1.5 text-sm transition-colors md:min-h-0 md:min-w-0",
                filterFocus,
                category === item
                  ? "border-[#FF3B4B]/60 bg-[#FF3B4B]/15 text-[var(--text-strong)]"
                  : "border-white/10 bg-white/[0.04] text-[var(--text-muted)] hover:border-white/25"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {day === "3" ? (
        <section aria-labelledby="day-3-heading">
          <h2
            id="day-3-heading"
            className="font-display text-xl font-bold text-[var(--text-strong)] sm:text-2xl"
          >
            {dayHeading(3)}
          </h2>
          <div className="mt-5">
            <DayThreeBanner />
          </div>
        </section>
      ) : noEvents ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-20 text-center">
          <CalendarX2 className="h-8 w-8 text-[var(--text-muted)]" aria-hidden />
          <p className="type-body mt-4">
            {day !== "all" || category !== "all"
              ? "No events match these filters."
              : "No events announced yet. Check back soon."}
          </p>
          {(day !== "all" || category !== "all") && (
            <button
              type="button"
              onClick={() => {
                setDay("all");
                setCategory("all");
              }}
              className={cn(
                "mt-5 inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 py-2 text-sm text-[var(--text-body)] transition-colors hover:border-white/35 hover:text-[var(--text-strong)] md:min-h-0",
                filterFocus
              )}
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-12 md:space-y-16">
          {groups.map((group) => (
            <section key={group.dayNumber} aria-labelledby={`day-${group.dayNumber}-heading`}>
              <h2
                id={`day-${group.dayNumber}-heading`}
                className="font-display text-xl font-bold text-[var(--text-strong)] sm:text-2xl"
              >
                {dayHeading(group.dayNumber)}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                {group.events.map((event) => (
                  <EventScheduleCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          ))}

          {showDayThree && (
            <section aria-labelledby="day-3-heading">
              <h2
                id="day-3-heading"
                className="font-display text-xl font-bold text-[var(--text-strong)] sm:text-2xl"
              >
                {dayHeading(3)}
              </h2>
              <div className="mt-5">
                <DayThreeBanner />
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
