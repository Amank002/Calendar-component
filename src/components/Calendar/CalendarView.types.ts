// src/components/calendar/CalendarView.types.ts

export interface CalendarEvent {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  color?: string; // hex or any CSS color string
  category?: string;
}

export interface CalendarViewProps {
  /** Initially focused date */
  initialDate?: Date;
  /** "month" | "week" */
  initialView?: "month" | "week";
  /** Optional starting events */
  events?: CalendarEvent[];
}
