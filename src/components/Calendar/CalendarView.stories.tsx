// src/components/calendar/CalendarView.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { CalendarView } from "./CalendarView";
import type { CalendarEvent } from "./CalendarView.types";

const demoEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Team Standup",
    startDate: new Date(2025, 10, 22, 9, 0),
    endDate: new Date(2025, 10, 22, 9, 30),
    color: "#3b82f6",
    category: "Work",
  },
  {
    id: "2",
    title: "Lunch with Sam",
    startDate: new Date(2025, 10, 22, 13, 0),
    endDate: new Date(2025, 10, 22, 14, 0),
    color: "#ef4444",
    category: "Personal",
  },
];

const meta: Meta<typeof CalendarView> = {
  title: "Calendar/CalendarView",
  component: CalendarView,
  args: {
    initialDate: new Date(2025, 10, 22), // 22 Nov 2025
    initialView: "month",
    events: demoEvents,
  },
};
export default meta;

type Story = StoryObj<typeof CalendarView>;

export const Default: Story = {};
