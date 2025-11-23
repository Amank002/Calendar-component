// src/components/calendar/EventModal.tsx
import React, { useState } from "react";
import { Modal } from "../primities/Modal";
import { Button } from "../primities/Button";
import { Select } from "../primities/Select";
import type { CalendarEvent } from "./CalendarView.types";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialEvent?: CalendarEvent | null;
  defaultDate?: Date;
  onSave: (event: CalendarEvent) => void;
  onDelete?: (id: string) => void;
}

type EventFormState = {
  title: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  color: string;
};

export const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  mode,
  initialEvent,
  defaultDate,
  onSave,
  onDelete,
}) => {
  const [form, setForm] = useState<EventFormState>(() => {
    // When this component is mounted (modal opened) set initial values
    if (mode === "edit" && initialEvent) {
      return {
        title: initialEvent.title,
        color: initialEvent.color ?? "#3b82f6",
        startDate: initialEvent.startDate.toISOString().slice(0, 10),
        startTime: initialEvent.startDate.toTimeString().slice(0, 5),
        endDate: initialEvent.endDate.toISOString().slice(0, 10),
        endTime: initialEvent.endDate.toTimeString().slice(0, 5),
      };
    }

    const d = defaultDate ?? new Date();
    const iso = d.toISOString().slice(0, 10);
    return {
      title: "",
      startDate: iso,
      startTime: "09:00",
      endDate: iso,
      endTime: "10:00",
      color: "#3b82f6",
    };
  });

  const handleSubmit = () => {
    if (!form.title.trim()) {
      alert("Title required");
      return;
    }

    const start = new Date(`${form.startDate}T${form.startTime}`);
    const end = new Date(`${form.endDate}T${form.endTime}`);

    const event: CalendarEvent = {
      id: initialEvent?.id ?? "event-" + Date.now(),
      title: form.title,
      startDate: start,
      endDate: end,
      color: form.color,
    };

    onSave(event);
    onClose();
  };

  const handleDelete = () => {
    if (initialEvent && onDelete) {
      onDelete(initialEvent.id);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <Modal open={isOpen} onClose={onClose} title="Event Details">
      <div className="space-y-3">
        {/* Title */}
        <div>
          <label
            htmlFor="event-title"
            className="text-sm font-medium block mb-1"
          >
            Title
          </label>
          <input
            id="event-title"
            className="w-full border rounded px-2 py-1"
            value={form.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm((s) => ({ ...s, title: e.target.value }))
            }
            placeholder="Meeting..."
          />
        </div>

        {/* Dates & Times */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="start-date"
              className="text-sm font-medium mb-1 block"
            >
              Start
            </label>
            <input
              id="start-date"
              type="date"
              className="w-full border rounded px-2 py-1 mb-1"
              value={form.startDate}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((s) => ({ ...s, startDate: e.target.value }))
              }
            />
            <input
              id="start-time"
              type="time"
              className="w-full border rounded px-2 py-1"
              value={form.startTime}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((s) => ({ ...s, startTime: e.target.value }))
              }
              aria-label="Start time"
            />
          </div>

          <div>
            <label
              htmlFor="end-date"
              className="text-sm font-medium mb-1 block"
            >
              End
            </label>
            <input
              id="end-date"
              type="date"
              className="w-full border rounded px-2 py-1 mb-1"
              value={form.endDate}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((s) => ({ ...s, endDate: e.target.value }))
              }
            />
            <input
              id="end-time"
              type="time"
              className="w-full border rounded px-2 py-1"
              value={form.endTime}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((s) => ({ ...s, endTime: e.target.value }))
              }
              aria-label="End time"
            />
          </div>
        </div>

        {/* Color */}
        <div>
          <label
            htmlFor="color-select"
            className="text-sm font-medium mb-1 block"
          >
            Color
          </label>
          <Select
            id="color-select"
            value={form.color}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setForm((s) => ({ ...s, color: e.target.value }))
            }
          >
            <option value="#3b82f6">Blue</option>
            <option value="#ef4444">Red</option>
            <option value="#22c55e">Green</option>
            <option value="#a855f7">Purple</option>
          </Select>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between mt-4">
        {mode === "edit" && (
          <Button variant="outline" onClick={handleDelete}>
            Delete
          </Button>
        )}

        <div className="flex gap-2 ml-auto">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {mode === "create" ? "Create" : "Save"}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
