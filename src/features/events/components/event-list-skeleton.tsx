export function EventListSkeleton() {
  return (
    <ul className="space-y-3" aria-busy="true" aria-label="Loading events">
      {Array.from({ length: 4 }).map((_, i) => (
        <li
          key={i}
          className="flex h-28 overflow-hidden rounded-xl bg-card ring-1 ring-border motion-safe:animate-pulse"
        >
          <div className="w-20 shrink-0 bg-muted sm:w-24" />
          <div className="flex-1 space-y-3 p-4">
            <div className="h-4 w-2/3 rounded bg-muted" />
            <div className="h-3 w-1/3 rounded bg-muted" />
            <div className="h-3 w-1/2 rounded bg-muted" />
          </div>
        </li>
      ))}
    </ul>
  );
}