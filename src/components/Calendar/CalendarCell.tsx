// src/components/Calendar/CalendarCell.tsx
import type { CalendarEvent } from "./CalendarView.types";
import { isSameDay } from "../../utils/date.utils";

export interface CalendarCellProps {
  date: Date;
  currentMonth: number;
  today: Date;
  events: CalendarEvent[];
  isSelected: boolean;
  onDayClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export const CalendarCell = ({
  date,
  currentMonth,
  today,
  events,
  isSelected,
  onDayClick,
  onEventClick,
}: CalendarCellProps) => {
  const isToday = isSameDay(date, today);
  const isOutsideMonth = date.getMonth() !== currentMonth;

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (event) => {
    void event;
    // TODO: implement arrow key navigation + Enter to open
  };

  const dayNumber = date.getDate();

  return (
    <div
      tabIndex={0}
      aria-label={`${date.toDateString()}. ${events.length} events.`}
      onClick={() => onDayClick(date)}
      onKeyDown={handleKeyDown}
      className={`border border-neutral-200 h-32 p-2 cursor-pointer hover:bg-neutral-50 transition-colors ${
        isOutsideMonth ? "bg-neutral-50 text-neutral-400" : ""
      } ${isSelected ? "ring-2 ring-primary-300" : ""}`}
    >
      <div className="mb-1 flex items-start justify-between">
        <span className="text-xs font-medium">{dayNumber}</span>
        {isToday && (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
            {dayNumber}
          </span>
        )}
      </div>

      <div className="space-y-1 overflow-hidden">
        {events.slice(0, 3).map((event) => (
          <button
            key={event.id}
            type="button"
            className="block w-full truncate rounded px-2 py-0.5 text-xs text-white bg-primary-600"
            onClick={(e) => {
              e.stopPropagation();
              onEventClick(event);
            }}
          >
            {event.title}
          </button>
        ))}
        {events.length > 3 && (
          <button
            type="button"
            className="text-xs text-primary-600 hover:underline"
          >
            +{events.length - 3} more
          </button>
        )}
      </div>
    </div>
  );
};
