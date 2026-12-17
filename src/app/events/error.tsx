"use client";

import { Button } from "@/components/ui/button";

export default function EventsError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="max-w-md text-sm text-zinc-600">
        We couldnt show the events page. Try again, and if it keeps
        happening, refresh the page.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}