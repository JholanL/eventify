"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createEventSchema, type EventInput, Event } from "../schema";
import { EVENT_CATEGORIES } from "../constant";
import { useCreateEvent } from "../hooks/use-create-event";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUpdateEvent } from "../hooks/use-update-event";
import { toDatetimeLocal } from "@/lib/utils";



export function EventForm({
  event,
  onSuccess,
}: {
  event?: Event;
  onSuccess?: () => void;
}) {
  const {
    register, handleSubmit, control, reset,
    formState: { errors },
  } = useForm<EventInput>({
    resolver: zodResolver(createEventSchema),
    defaultValues: event
      ? {
          title: event.title,
          description: event.description,
          venue: event.venue,
          category: event.category,
          date: toDatetimeLocal(event.date),
          capacity: event.capacity,
          price: event.price,
        }
      : undefined,
  });

  const create = useCreateEvent();
  const update = useUpdateEvent();
  const isPending = create.isPending || update.isPending;

  

  function onSubmit(values: EventInput) {
    const input = { ...values, date: new Date(values.date).toISOString() };

    if (event) {
      update.mutate({ id: event.id, input }, { onSuccess: () => onSuccess?.() });
    } else {
      create.mutate(input, {
        onSuccess: () => {
          reset();
          onSuccess?.();
        },
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title")} />
        {errors.title && (
          <p className="text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" {...register("description")} />
        {errors.description && (
          <p className="text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="venue">Venue</Label>
        <Input id="venue" {...register("venue")} />
        {errors.venue && (
          <p className="text-sm text-red-600">{errors.venue.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label>Category</Label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <Select value={field.value ?? null} onValueChange={field.onChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {EVENT_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.category && (
          <p className="text-sm text-red-600">{errors.category.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="date">Date</Label>
        <Input id="date" type="datetime-local" {...register("date")} />
        {errors.date && (
          <p className="text-sm text-red-600">{errors.date.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="capacity">Capacity</Label>
        <Input
          id="capacity"
          type="number"
          {...register("capacity", { valueAsNumber: true })}
        />
        {errors.capacity && (
          <p className="text-sm text-red-600">{errors.capacity.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="price">Price</Label>
        <Input
          id="price"
          type="number"
          {...register("price", { valueAsNumber: true })}
        />
        {errors.price && (
          <p className="text-sm text-red-600">{errors.price.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : event ? "Save changes" : "Add event"}
      </Button>
    </form>
  );
}