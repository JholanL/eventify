import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h2 className="text-xl font-semibold">Page not found</h2>
      <p className="max-w-md text-sm text-zinc-600">
        The page you’re looking for doesn’t exist or was moved.
      </p>
      <Button render={<Link href="/events" />}>Go to events</Button>
    </div>
  );
}