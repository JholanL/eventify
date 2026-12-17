"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateEvent } from "../api";
import { EVENT_QUERY_KEYS } from "../constant";
import { EventInput } from "../schema";

export function useUpdateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: EventInput }) =>
      updateEvent(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.all });
    },
  });
}