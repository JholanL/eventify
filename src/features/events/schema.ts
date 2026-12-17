import { z } from "zod";
import { EVENT_CATEGORIES } from "./constant";

export const eventSchema = z.object({
    id: z.string(),
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(3, "Description must be at least 3 characters"),
    venue: z.string().min(3, "Venue must be at least 3 characters"),
    category: z.enum(EVENT_CATEGORIES, "Please select a category"),
    date: z.string().min(1, "Date is required"),
    capacity: z.number("Capacity is required").int().positive("Capacity must be greater than 0"),
    price: z.number("Price is required").nonnegative("Price cannot be negative"),
    createdAt: z.union([z.string(), z.number()]).optional(),
})


export const createEventSchema = eventSchema.omit({ id: true, createdAt: true });

export type Event = z.infer<typeof eventSchema>;
export type EventInput = z.infer<typeof createEventSchema>;