// src/hooks/useCalendar.ts
import { useState } from "react";

interface UseCalendarOptions {
  initialDate?: Date;
  initialView?: "month" | "week";
}

export function useCalendar(options?: UseCalendarOptions) {
  const { initialDate, initialView = "month" } = options ?? {};

  const [currentDate, setCurrentDate] = useState(initialDate ?? new Date());
  const [view, setView] = useState<"month" | "week">(initialView);

  const goToNext = () => {
    setCurrentDate((prev) =>
      view === "month"
        ? new Date(prev.getFullYear(), prev.getMonth() + 1, prev.getDate())
        : new Date(prev.getFullYear(), prev.getMonth(), prev.getDate() + 7)
    );
  };

  const goToPrev = () => {
    setCurrentDate((prev) =>
      view === "month"
        ? new Date(prev.getFullYear(), prev.getMonth() - 1, prev.getDate())
        : new Date(prev.getFullYear(), prev.getMonth(), prev.getDate() - 7)
    );
  };

  const goToToday = () => setCurrentDate(new Date());

  return {
    currentDate,
    view,
    setView,
    goToNext,
    goToPrev,
    goToToday,
  };
}
