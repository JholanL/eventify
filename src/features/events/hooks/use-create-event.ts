"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createEvent } from "../api";
import { EVENT_QUERY_KEYS } from "../constant";

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.all });
      toast.success("Event created");
    },
    onError: () => {
      toast.error("Could not create the event. Please try again.");
    },
  });
}