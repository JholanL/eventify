"use client";

import { Button } from "@/components/ui/button";
import { useEvents } from "../hooks/use-events";
import { EventCard } from "./event-card";
import { EventListSkeleton } from "./event-list-skeleton";

export function EventList() {
  const { data, isPending, error, refetch } = useEvents();

  if (isPending) return <EventListSkeleton />;

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl bg-card p-8 text-center ring-1 ring-border"
      >
        <h2 className="font-heading text-lg font-semibold">
          Couldn’t load events
        </h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
          We couldn’t reach the server. Check your connection and try again.
        </p>
        <Button variant="outline" className="mt-4" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="rounded-xl bg-card p-8 text-center ring-1 ring-border">
        <h2 className="font-heading text-lg font-semibold">No events yet</h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
          Use the Add event button to create your first event.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {data.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </ul>
  );
}