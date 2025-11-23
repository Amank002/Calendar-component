import React from "react";
import type { CalendarEvent } from "./CalendarView.types";

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onDayClick?: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
}

export const WeekView: React.FC<WeekViewProps> = ({
  currentDate,
  events,
  onDayClick,
  onEventClick,
}) => {
  // Start of week (Sunday)
  const startOfWeek = new Date(currentDate);
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

  const days = [...Array(7)].map((_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return d;
  });

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      {/* Header row with days */}
      <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-600">
        {days.map((day) => (
          <div key={day.toISOString()} className="px-3 py-2 text-center">
            <div className="uppercase tracking-wide">
              {day.toLocaleDateString("en-US", { weekday: "short" })}
            </div>
            <div className="text-[11px] text-slate-500">
              {day.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Simple all-day style layout (events per day) */}
      <div className="grid grid-cols-7 gap-px bg-slate-200">
        {days.map((day) => {
          const dayEvents = events.filter(
            (ev) => new Date(ev.startDate).toDateString() === day.toDateString()
          );

          return (
            <div
              key={day.toISOString()}
              className="min-h-[120px] bg-white p-2 text-xs align-top"
              onClick={() => onDayClick?.(day)}
            >
              {dayEvents.length === 0 ? (
                <p className="mt-1 text-[11px] text-slate-400">No events</p>
              ) : (
                <div className="space-y-1">
                  {dayEvents.map((ev) => {
                    const startTime = new Date(ev.startDate)
                      .toTimeString()
                      .slice(0, 5);
                    const endTime = new Date(ev.endDate)
                      .toTimeString()
                      .slice(0, 5);

                    return (
                      <div
                        key={ev.id}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-1 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick?.(ev);
                        }}
                      >
                        <p className="text-[11px] font-semibold text-slate-700 truncate">
                          {ev.title}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          {startTime} – {endTime}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
