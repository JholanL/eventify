"use client";

import { useQuery } from "@tanstack/react-query";
import { getEvents } from "../api";
import { EVENT_QUERY_KEYS } from "../constant";

export function useEvents() {
  return useQuery({
    queryKey: EVENT_QUERY_KEYS.all,
    queryFn: getEvents,
  });
}