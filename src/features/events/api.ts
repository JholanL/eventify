import { apiClient } from "@/lib/api-client";
import { EVENT_ENDPOINT } from "./constant";
import { eventSchema, type Event, type EventInput } from "./schema";

  
export async function getEvents(): Promise<Event[]> {
  const { data } = await apiClient.get(EVENT_ENDPOINT);
  return eventSchema.array().parse(data);
}
  
export async function createEvent(input: EventInput): Promise<Event> {
  const { data } = await apiClient.post(EVENT_ENDPOINT, input);
  return eventSchema.parse(data);
}

export async function updateEvent(id: string, input: EventInput): Promise<Event> {
  const { data } = await apiClient.put(`${EVENT_ENDPOINT}/${id}`, input);
  return eventSchema.parse(data);
}

export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(`${EVENT_ENDPOINT}/${id}`);
}

