import { useCallback, useMemo, useSyncExternalStore } from "react";
import { z } from "zod";

export const eventSchema = z.object({
    id: z.string().min(1),
    title: z.string().trim().min(1).max(80),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    time: z
        .string()
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
        .optional(),
    kind: z.enum(["task", "event"]),
    priority: z.enum(["low", "medium", "high"]).optional(),
    done: z.boolean().default(false),
});

export type CalendarEvent = z.infer<typeof eventSchema>;

// What the "add" form submits (id and done are filled in by the store).
export const newEventSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Enter a title")
        .max(80, "Keep the title under 80 characters"),
    date: eventSchema.shape.date,
    time: z
        .string()
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Enter a valid time")
        .optional(),
    kind: eventSchema.shape.kind,
    priority: eventSchema.shape.priority,
});

export type NewCalendarEvent = z.infer<typeof newEventSchema>;

/* ---------- localStorage-backed store ---------- */

const STORAGE_KEY = "productivity-app:calendar-events";
const EMPTY = "[]";

const listeners = new Set<() => void>();

const subscribe = (callback: () => void) => {
    listeners.add(callback);
    window.addEventListener("storage", callback);

    return () => {
        listeners.delete(callback);
        window.removeEventListener("storage", callback);
    };
};

const getSnapshot = () => {
    try {
        return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY;
    } catch {
        return EMPTY;
    }
};

const getServerSnapshot = () => EMPTY;

// Ignores anything in storage that doesn't match the schema.
const parseEvents = (raw: string): CalendarEvent[] => {
    try {
        const data: unknown = JSON.parse(raw);

        if (!Array.isArray(data)) return [];

        return data.flatMap((item) => {
            const result = eventSchema.safeParse(item);
            return result.success ? [result.data] : [];
        });
    } catch {
        return [];
    }
};

const save = (events: CalendarEvent[]) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch {
        // Storage can be unavailable (private mode, quota); nothing to do.
    }

    listeners.forEach((listener) => listener());
};

const createId = () =>
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const compareEvents = (a: CalendarEvent, b: CalendarEvent) =>
    (a.time ?? "").localeCompare(b.time ?? "") ||
    a.title.localeCompare(b.title);

export function useCalendarEvents() {
    const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const events = useMemo(() => parseEvents(raw), [raw]);

    // date key ("YYYY-MM-DD") -> events for that day, sorted by time
    const eventsByDate = useMemo(() => {
        const map = new Map<string, CalendarEvent[]>();

        for (const event of events) {
            map.set(event.date, [...(map.get(event.date) ?? []), event]);
        }

        map.forEach((list) => list.sort(compareEvents));

        return map;
    }, [events]);

    const addEvent = useCallback((input: NewCalendarEvent) => {
        save([
            ...parseEvents(getSnapshot()),
            { ...input, id: createId(), done: false },
        ]);
    }, []);

    const toggleDone = useCallback((id: string) => {
        save(
            parseEvents(getSnapshot()).map((event) =>
                event.id === id ? { ...event, done: !event.done } : event
            )
        );
    }, []);

    const deleteEvent = useCallback((id: string) => {
        save(parseEvents(getSnapshot()).filter((event) => event.id !== id));
    }, []);

    return { events, eventsByDate, addEvent, toggleDone, deleteEvent };
}
