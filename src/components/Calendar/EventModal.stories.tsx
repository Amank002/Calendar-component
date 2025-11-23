// src/components/calendar/EventModal.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { EventModal } from "./EventModal";
import type { CalendarEvent } from "./CalendarView.types";

const sampleEvent: CalendarEvent = {
  id: "1",
  title: "Sample Event",
  startDate: new Date(2025, 10, 22, 10, 0),
  endDate: new Date(2025, 10, 22, 11, 0),
  color: "#3b82f6",
};

const meta: Meta<typeof EventModal> = {
  title: "Calendar/EventModal",
  component: EventModal,
  args: {
    isOpen: true,
    mode: "edit",
    initialEvent: sampleEvent,
    // just log to the console, or use fn() from '@storybook/test'
    onSave: () => console.log("onSave"),
    onDelete: () => console.log("onDelete"),
    onClose: () => console.log("onClose"),
  },
};

export default meta;

type Story = StoryObj<typeof EventModal>;
export const Default: Story = {};
