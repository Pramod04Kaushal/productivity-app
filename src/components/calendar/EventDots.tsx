import type { CalendarEvent } from "./events";

interface EventDotsProps {
    events?: CalendarEvent[];
}

// Small markers showing whether a day has tasks and/or events.
export default function EventDots({ events }: EventDotsProps) {
    if (!events || events.length === 0) return null;

    const hasTask = events.some((event) => event.kind === "task");
    const hasEvent = events.some((event) => event.kind === "event");

    return (
        <span className="calendar-dots" aria-hidden="true">
            {hasTask && <i className="calendar-dot calendar-dot-task" />}
            {hasEvent && <i className="calendar-dot calendar-dot-event" />}
        </span>
    );
}
