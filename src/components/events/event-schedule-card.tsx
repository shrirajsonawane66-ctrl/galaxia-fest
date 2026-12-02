"use client";

import * as React from "react";
import Image from "next/image";
import {
  CalendarDays,
  ChevronDown,
  ClipboardList,
  ImageOff,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { formatEventSchedule } from "@/lib/events/format";
import { thumbnailForTitle } from "@/lib/events/thumbnails";
import type { EventCoordinator, EventRecord } from "@/lib/events/types";
import { SHOW_EVENT_WHATSAPP_BUTTON } from "@/lib/events/ui-flags";
import { cn } from "@/lib/utils";

// TODO: confirm in-charge — the brochure lists no coordinator for Stalk the Stock.
const FESTIVAL_CONTACT: EventCoordinator = {
  name: "Chinmay Sawant",
  phone: "9152020089",
};

function isRealVenue(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return Boolean(
    normalized && normalized !== "tba" && !normalized.includes("to be announced")
  );
}

/**
 * The banner lists volleyball once, so both records share the same title and
 * subtitle. Resolve the Men/Women split from the stored division, falling back
 * to the stable slug or image name for older rows.
 */
function divisionForEvent(event: EventRecord): "Men" | "Women" | null {
  if (event.division) return event.division;
  if (event.title !== "Comic Smashes") return null;
  const source = `${event.slug} ${event.imageUrl ?? ""}`.toLowerCase();
  if (source.includes("female") || source.includes("femail") || source.includes("women")) {
    return "Women";
  }
  if (source.includes("male") || source.includes("men")) return "Men";
  return null;
}

export function EventScheduleCard({ event }: { event: EventRecord }) {
  const [imageFailed, setImageFailed] = React.useState(false);
  const imageUrl = event.imageUrl || thumbnailForTitle(event.title);
  const showImage = Boolean(imageUrl) && !imageFailed;
  const schedule = formatEventSchedule(event);
  const showVenue = isRealVenue(event.location);
  const coordinators = event.coordinators.length > 0 ? event.coordinators : null;
  const division = divisionForEvent(event);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-[var(--text-body)] transition-colors hover:border-white/25">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06123A]">
        {showImage ? (
          <Image
            src={imageUrl}
            alt={event.imageAlt || `${event.title} thumbnail`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0b1b47] via-[#132a6b] to-[#081434]">
            <ImageOff className="h-8 w-8 text-white/20" aria-hidden />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050d24] via-[#050d24]/10 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="type-small rounded-full border border-white/15 bg-[#050d24]/80 px-3 py-1 text-[var(--text-strong)]">
            Day {event.day}
          </span>
          {event.featured && (
            <span className="rounded-full bg-[#E5121F] px-3 py-1 text-[13px] font-medium text-white">
              Featured
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <div className="min-w-0">
          <h3 className="type-h3 break-words">{event.title}</h3>
          {(event.subtitle || division) && (
            <div className="mt-1 flex flex-wrap items-center gap-2">
              {event.subtitle && (
                <p className="type-small text-[var(--text-muted)]">{event.subtitle}</p>
              )}
              {division && (
                <span className="rounded-full border border-white/20 bg-white/[0.06] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-strong)]">
                  {division}
                </span>
              )}
            </div>
          )}
        </div>

        {schedule && (
          <p className="type-small flex flex-wrap items-center gap-x-2 gap-y-1">
            <CalendarDays className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
            <span>{schedule}</span>
          </p>
        )}

        {showVenue && (
          <p className="flex items-start gap-2 text-sm text-[var(--text-muted)]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
            <span className="min-w-0 break-words">{event.location}</span>
          </p>
        )}

        <div className="space-y-1.5">
          {coordinators ? (
            coordinators.map((coordinator) => (
              <CoordinatorLine key={`${coordinator.name}-${coordinator.phone}`} coordinator={coordinator} />
            ))
          ) : (
            <div className="space-y-0.5">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                General festival contact
              </p>
              <p className="text-sm font-semibold text-[var(--text-strong)]">
                Festival contact: {FESTIVAL_CONTACT.name},{" "}
                <a
                  href={`tel:+91${FESTIVAL_CONTACT.phone}`}
                  className="break-words underline decoration-white/30 underline-offset-2 hover:decoration-white/70"
                >
                  {FESTIVAL_CONTACT.phone}
                </a>
              </p>
            </div>
          )}
        </div>

        {event.rules.length > 0 && (
          <details className="group rounded-xl border border-white/10 bg-white/[0.03]">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 py-2 text-sm font-medium text-[var(--text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE0]">
              Rules
              <ChevronDown
                className="h-4 w-4 transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ul className="list-disc space-y-1.5 border-t border-white/10 px-4 py-3 pl-8 text-sm leading-relaxed text-[var(--text-body)]">
              {event.rules.map((rule, index) => (
                <li key={`${index}-${rule}`}>{rule}</li>
              ))}
            </ul>
          </details>
        )}

        {(event.formUrl || (SHOW_EVENT_WHATSAPP_BUTTON && event.whatsappUrl)) && (
          <div
            className={cn(
              "mt-auto grid gap-2 border-t border-white/10 pt-4",
              SHOW_EVENT_WHATSAPP_BUTTON &&
                event.whatsappUrl &&
                event.formUrl &&
                "sm:grid-cols-2"
            )}
          >
            {event.formUrl && (
              <a
                href={event.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#E5121F] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#FF1F2D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06123A]"
              >
                <ClipboardList className="h-4 w-4" aria-hidden />
                Register Now
              </a>
            )}
            {SHOW_EVENT_WHATSAPP_BUTTON && event.whatsappUrl && (
              <a
                href={event.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06123A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Join WhatsApp Group
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function CoordinatorLine({ coordinator }: { coordinator: EventCoordinator }) {
  return (
    <p className="flex min-w-0 items-start gap-2 text-sm font-semibold text-[var(--text-strong)]">
      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
      <span className="min-w-0 break-words">
        {coordinator.name}:{" "}
        <a
          href={`tel:+91${coordinator.phone}`}
          className="underline decoration-white/30 underline-offset-2 hover:decoration-white/70"
        >
          {coordinator.phone}
        </a>
      </span>
    </p>
  );
}
