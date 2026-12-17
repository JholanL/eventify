export { cn } from "cn"

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-PH", {
    dateStyle: "medium",      
    timeStyle: "short",       
    timeZone: "Asia/Manila",
  }).format(new Date(iso));
}

export function toDatetimeLocal(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function getDateParts(iso: string) {
  const date = new Date(iso);
  const base = { timeZone: "Asia/Manila" } as const;
  const fmt = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-PH", { ...base, ...options }).format(date);

  return {
    day: fmt({ day: "numeric" }),
    month: fmt({ month: "short" }),
    time: fmt({ hour: "numeric", minute: "2-digit" }),
  };
}

export function isPast(iso: string) {
  return new Date(iso).getTime() < Date.now();
}