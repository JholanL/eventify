"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteEvent } from "../api";
import { EVENT_QUERY_KEYS } from "../constant";

export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.all });
    },
  });
}