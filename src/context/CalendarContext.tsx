"use client";

import {
    createContext,
    useContext,
    useMemo,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from "react";

// "Today" comes from a store instead of `new Date()` in render: Next.js
// rejects the current time during prerender, and this also refreshes the
// value after midnight so a tab left open doesn't go stale.
const getTodayTimestamp = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
};

const subscribeToMidnight = (callback: () => void) => {
    let timer: ReturnType<typeof setTimeout>;

    const schedule = () => {
        const now = new Date();
        const nextMidnight = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate() + 1
        );

        timer = setTimeout(() => {
            callback();
            schedule();
        }, nextMidnight.getTime() - now.getTime() + 1000);
    };

    schedule();

    return () => clearTimeout(timer);
};

const getServerTodayTimestamp = () => null;

interface CalendarContextValue {
    // null until the browser has reported today's date (server render)
    today: Date | null;
    // the day picked in the calendar; follows today until one is picked
    selectedDate: Date | null;
    selectDate: (date: Date) => void;
}

const CalendarContext = createContext<CalendarContextValue | null>(null);

// Shares the selected day between the calendar and the Daily Tasks card.
export function CalendarProvider({ children }: { children: ReactNode }) {
    const todayTimestamp = useSyncExternalStore(
        subscribeToMidnight,
        getTodayTimestamp,
        getServerTodayTimestamp
    );

    const [pickedDate, setPickedDate] = useState<Date | null>(null);

    const today = useMemo(
        () => (todayTimestamp === null ? null : new Date(todayTimestamp)),
        [todayTimestamp]
    );

    const value = useMemo(
        () => ({
            today,
            selectedDate: pickedDate ?? today,
            selectDate: setPickedDate,
        }),
        [today, pickedDate]
    );

    return <CalendarContext value={value}>{children}</CalendarContext>;
}

export function useCalendar() {
    const context = useContext(CalendarContext);

    if (!context) {
        throw new Error("useCalendar must be used inside <CalendarProvider>");
    }

    return context;
}
