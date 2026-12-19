import { Trash2 } from "lucide-react";
import type { CalendarEvent } from "./events";

interface EventItemProps {
    event: CalendarEvent;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function EventItem({ event, onToggle, onDelete }: EventItemProps) {
    return (
        <div
            className={`calendar-item calendar-item-${event.kind} ${event.done ? "calendar-item-done" : ""
                }`}
        >
            {event.kind === "task" ? (
                <input
                    type="checkbox"
                    checked={event.done}
                    onChange={() => onToggle(event.id)}
                    aria-label={`Mark "${event.title}" as done`}
                />
            ) : (
                <i className="legend-dot legend-event" aria-hidden="true" />
            )}

            <span className="calendar-item-title">{event.title}</span>

            {event.time && (
                <span className="calendar-item-time">{event.time}</span>
            )}

            <button
                type="button"
                className="icon-button"
                onClick={() => onDelete(event.id)}
                aria-label={`Delete "${event.title}"`}
            >
                <Trash2 size={14} />
            </button>
        </div>
    );
}
