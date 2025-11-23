// src/components/calendar/CalendarView.tsx
import React, { useMemo, useState } from "react";
import type { CalendarEvent, CalendarViewProps } from "./CalendarView.types";
import { useCalendar } from "../../hooks/useCalendar";
import { MonthView } from "./MonthView";
import { WeekView } from "./WeekView";
import { Button } from "../primities/Button";
import { Select } from "../primities/Select";
import { EventModal } from "./EventModal";

export const CalendarView: React.FC<CalendarViewProps> = ({
  initialDate,
  initialView = "month",
  events = [],
}) => {
  const [localEvents, setLocalEvents] = useState<CalendarEvent[]>(events);

  const { currentDate, view, setView, goToNext, goToPrev, goToToday } =
    useCalendar({ initialDate, initialView });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null
  );
  const [defaultDate, setDefaultDate] = useState<Date | undefined>(undefined);

  const monthName = useMemo(
    () =>
      currentDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      }),
    [currentDate]
  );

  const handleDayClick = (date: Date) => {
    setModalMode("create");
    setSelectedEvent(null);
    setDefaultDate(date);
    setIsModalOpen(true);
  };

  const handleEventClick = (event: CalendarEvent) => {
    setModalMode("edit");
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleSaveEvent = (event: CalendarEvent) => {
    setLocalEvents((prev) => {
      const exists = prev.some((e) => e.id === event.id);
      if (exists) {
        return prev.map((e) => (e.id === event.id ? event : e));
      }
      return [...prev, event];
    });
  };

  const handleDeleteEvent = (id: string) => {
    setLocalEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div className="p-4 rounded-lg border border-gray-200 shadow-sm bg-white space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">{monthName}</h2>

        <div className="flex gap-2">
          <Button variant="outline" onClick={goToPrev}>
            Prev
          </Button>
          <Button variant="outline" onClick={goToToday}>
            Today
          </Button>
          <Button variant="outline" onClick={goToNext}>
            Next
          </Button>
        </div>

        <Select
          label="View"
          value={view}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setView(e.target.value as "month" | "week")
          }
        >
          <option value="month">Month</option>
          <option value="week">Week</option>
        </Select>
      </div>

      {/* Calendar body */}
      {view === "month" ? (
        <MonthView
          currentDate={currentDate}
          events={localEvents}
          onDayClick={handleDayClick}
          onEventClick={handleEventClick}
        />
      ) : (
        <WeekView
          currentDate={currentDate}
          events={localEvents}
          onDayClick={handleDayClick}
          onEventClick={handleEventClick}
        />
      )}

      {/* Event modal */}
      <EventModal
        isOpen={isModalOpen}
        mode={modalMode}
        initialEvent={selectedEvent}
        defaultDate={defaultDate}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
