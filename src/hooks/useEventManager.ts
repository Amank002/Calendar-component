// src/hooks/useEventManager.ts
import { useState, useCallback } from "react";
import type { CalendarEvent } from "../components/Calendar/CalendarView.types";

export const useEventManager = (initialEvents: CalendarEvent[] = []) => {
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);

  const addEvent = useCallback((event: CalendarEvent) => {
    setEvents((prev) => [...prev, event]);
  }, []);

  const updateEvent = useCallback(
    (id: string, updates: Partial<CalendarEvent>) => {
      setEvents((prev) =>
        prev.map((evt) => (evt.id === id ? { ...evt, ...updates } : evt))
      );
    },
    []
  );

  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((evt) => evt.id !== id));
  }, []);

  return { events, addEvent, updateEvent, deleteEvent };
};
