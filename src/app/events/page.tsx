import { CreateEventDialog } from "@/features/events/components/create-event-dialog";
import { EventList } from "@/features/events/components/event-list";

export default function EventPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold sm:text-4xl">
            Events
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create, edit and remove your events.
          </p>
        </div>
        <CreateEventDialog />
      </div>

      <div className="mt-6">
        <EventList />
      </div>
    </main>
  );
}