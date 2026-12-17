"use client";

import { cn, getDateParts, isPast } from "@/lib/utils";
import { EVENT_CATEGORY_STYLES } from "../constant";
import type { Event } from "../schema";
import { DeleteEventButton } from "./delete-event-button";
import { EditEventDialog } from "./edit-event-dialog";

export function EventCard({ event }: { event: Event }) {
  const { day, month, time } = getDateParts(event.date);
  const past = isPast(event.date);

  return (
    <li className="flex overflow-hidden rounded-xl bg-card ring-1 ring-border">
      {/* Stub */}
      <div
        className={cn(
          "flex w-20 shrink-0 flex-col items-center justify-center bg-plum px-2 py-4 text-white sm:w-24",
          past && "opacity-60",
        )}
      >
        <span className="font-heading text-3xl leading-none font-semibold">
          {day}
        </span>
        <span className="mt-1 text-sm">{month}</span>
        <span className="mt-2 text-xs text-white/70">{time}</span>
      </div>

      {/* Perforation */}
      <div className="border-l-2 border-dashed border-stone-300" aria-hidden />

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className={cn("space-y-1", past && "opacity-60")}>
          <h3 className="font-heading text-lg font-semibold">{event.title}</h3>
          <p className="text-sm text-muted-foreground">{event.venue}</p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-xs font-medium",
                EVENT_CATEGORY_STYLES[event.category],
              )}
            >
              {event.category}
            </span>
            <span className="text-muted-foreground">{event.capacity} slots</span>
            <span className="font-medium">
              {event.price === 0 ? "Free" : "₱" + event.price.toLocaleString()}
            </span>
            {past && (
              <span className="text-xs text-muted-foreground">Ended</span>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          {!past && <EditEventDialog event={event} />}
          <DeleteEventButton id={event.id} title={event.title} />
        </div>
      </div>
    </li>
  );
}