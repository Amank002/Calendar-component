// src/components/calendar/MonthView.tsx
import React from "react";
import type { CalendarEvent } from "./CalendarView.types";

export interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onDayClick?: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
}

export const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  events,
  onDayClick,
  onEventClick,
}) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const startDay = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: React.ReactNode[] = [];

  // Empty cells before month starts
  for (let i = 0; i < startDay; i++) {
    cells.push(
      <div
        key={`empty-${i}`}
        className="border h-24 bg-gray-50"
        aria-hidden="true"
      />
    );
  }

  // Real days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);

    const dayEvents = events.filter(
      (ev) => new Date(ev.startDate).toDateString() === date.toDateString()
    );

    const handleDayClick = () => onDayClick?.(date);

    cells.push(
      <button
        key={day}
        type="button"
        className="border h-24 p-1 relative text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        onClick={handleDayClick}
      >
        <p className="text-xs font-semibold">{day}</p>

        <div className="space-y-1 mt-1">
          {dayEvents.map((ev) => {
            const startTime = ev.startDate.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });
            const endTime = ev.endDate.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });

            const tooltip = `${ev.title} (${startTime} – ${endTime})`;

            const clickEvent: React.MouseEventHandler<HTMLDivElement> = (e) => {
              e.stopPropagation();
              onEventClick?.(ev);
            };

            //
            const colorToClass = (c?: string) => {
              switch (c) {
                case "#3b82f6":
                  return "bg-blue-500";
                case "#ef4444":
                  return "bg-red-500";
                case "#22c55e":
                  return "bg-green-500";
                case "#a855f7":
                  return "bg-purple-600";
                default:
                  return "bg-sky-500";
              }
            };

            return (
              <div
                key={ev.id}
                className={`text-[11px] rounded px-1 py-[1px] text-white truncate ${colorToClass(
                  ev.color
                )}`}
                title={tooltip}
                onClick={clickEvent}
              >
                {ev.title}
              </div>
            );
          })}
        </div>
      </button>
    );
  }

  return <div className="grid grid-cols-7 gap-[1px] bg-gray-200">{cells}</div>;
};
