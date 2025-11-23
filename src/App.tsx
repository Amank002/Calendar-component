// src/App.tsx
import { CalendarView } from "./components/Calendar/CalendarView";
import type { CalendarEvent } from "./components/Calendar/CalendarView.types";

const demoEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Team Standup",
    startDate: new Date(2025, 10, 22, 9, 0),
    endDate: new Date(2025, 10, 22, 9, 30),
    color: "#3b82f6",
  },
  {
    id: "2",
    title: "YouTube time",
    startDate: new Date(2025, 10, 22, 16, 0),
    endDate: new Date(2025, 10, 22, 17, 0),
    color: "#ef4444",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        <CalendarView
          initialDate={new Date(2025, 10, 22)}
          initialView="month"
          events={demoEvents}
        />
      </div>
    </div>
  );
}

export default App;
