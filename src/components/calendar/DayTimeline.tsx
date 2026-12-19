import EventItem from "./EventItem";
import type { CalendarEvent } from "./events";

interface DayTimelineProps {
    events: CalendarEvent[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

const DEFAULT_START_HOUR = 6;
const DEFAULT_END_HOUR = 22;

const hourLabel = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

// Hourly view of one day. Shows 06:00-22:00, plus any other hour that has items.
export default function DayTimeline({ events, onToggle, onDelete }: DayTimelineProps) {
    const allDay: CalendarEvent[] = [];
    const byHour = new Map<number, CalendarEvent[]>();

    for (const event of events) {
        if (!event.time) {
            allDay.push(event);
            continue;
        }

        const hour = Number(event.time.slice(0, 2));
        byHour.set(hour, [...(byHour.get(hour) ?? []), event]);
    }

    const hours = Array.from({ length: 24 }, (_, hour) => hour).filter(
        (hour) =>
            (hour >= DEFAULT_START_HOUR && hour <= DEFAULT_END_HOUR) ||
            byHour.has(hour)
    );

    const renderItems = (items: CalendarEvent[]) =>
        items.map((event) => (
            <EventItem
                key={event.id}
                event={event}
                onToggle={onToggle}
                onDelete={onDelete}
            />
        ));

    return (
        <div className="calendar-timeline">
            {allDay.length > 0 && (
                <div className="calendar-timeline-row">
                    <span className="calendar-timeline-hour">All day</span>
                    <div className="calendar-timeline-slot">
                        {renderItems(allDay)}
                    </div>
                </div>
            )}

            {hours.map((hour) => (
                <div className="calendar-timeline-row" key={hour}>
                    <span className="calendar-timeline-hour">
                        {hourLabel(hour)}
                    </span>
                    <div className="calendar-timeline-slot">
                        {renderItems(byHour.get(hour) ?? [])}
                    </div>
                </div>
            ))}
        </div>
    );
}
