export const EVENT_CATEGORIES = ["concert", "meetup", "workshop", "conference"] as const;

export const EVENT_CATEGORY_STYLES: Record<
  (typeof EVENT_CATEGORIES)[number],
  string
> = {
  concert: "bg-violet-100 text-violet-800",
  meetup: "bg-teal-100 text-teal-800",
  workshop: "bg-amber-100 text-amber-900",
  conference: "bg-slate-200 text-slate-800",
};

export const EVENT_ENDPOINT = "/events";

export const EVENT_QUERY_KEYS = {
    all: ["events"] as const,
    detail: (id: string) =>["events", id] as const
};

