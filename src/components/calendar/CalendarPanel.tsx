
"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { useCalendar } from "../../context/CalendarContext";
import "./CalendarPanel.css";

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function isSameDay(a: Date, b: Date) {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

function getMonthDates(date: Date) {
    const firstDay = new Date(
        date.getFullYear(),
        date.getMonth(),
        1
    );

    const lastDay = new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        0
    );

    const start = new Date(firstDay);
    start.setDate(firstDay.getDate() - firstDay.getDay());

    const end = new Date(lastDay);
    end.setDate(lastDay.getDate() + (6 - lastDay.getDay()));

    const dates: Date[] = [];

    const current = new Date(start);

    while (current <= end) {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
    }

    return dates;
}

export default function CalendarPanel() {
    const { today, selectedDate, selectDate } = useCalendar();

    const [currentMonth, setCurrentMonth] = useState(
        () => new Date(2000, 0, 1)
    );

    useEffect(() => {
        if (today) {
            setCurrentMonth(
                new Date(
                    today.getFullYear(),
                    today.getMonth(),
                    1
                )
            );
        }
    }, [today]);

    const dates = useMemo(
        () => getMonthDates(currentMonth),
        [currentMonth]
    );

    const goToPreviousMonth = () => {
        setCurrentMonth((previous) =>
            new Date(
                previous.getFullYear(),
                previous.getMonth() - 1,
                1
            )
        );
    };

    const goToNextMonth = () => {
        setCurrentMonth((previous) =>
            new Date(
                previous.getFullYear(),
                previous.getMonth() + 1,
                1
            )
        );
    };

    const goToToday = () => {
        const current = today ?? new Date();

        setCurrentMonth(
            new Date(
                current.getFullYear(),
                current.getMonth(),
                1
            )
        );

        selectDate(current);
    };

    return (
        <section className="calendar-panel">

            {/* Calendar Toolbar */}
            <header className="calendar-toolbar">

                <div className="calendar-toolbar-left">

                    <button
                        className="calendar-today-btn"
                        onClick={goToToday}
                    >
                        Today
                    </button>

                    <div className="calendar-navigation">
                        <button
                            className="calendar-nav-btn"
                            onClick={goToPreviousMonth}
                            aria-label="Previous month"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <button
                            className="calendar-nav-btn"
                            onClick={goToNextMonth}
                            aria-label="Next month"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    <h2 className="calendar-month-title">
                        {currentMonth.toLocaleDateString(
                            "en-US",
                            {
                                month: "long",
                                year: "numeric",
                            }
                        )}
                    </h2>

                </div>

                <div className="calendar-toolbar-right">

                    <div className="calendar-view-label">
                        <CalendarDays size={17} />
                        <span>Month</span>
                    </div>

                </div>

            </header>

            {/* Weekday Headers */}
            <div className="calendar-weekdays">
                {WEEKDAYS.map((day) => (
                    <div
                        className="calendar-weekday"
                        key={day}
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">

                {dates.map((date) => {
                    const isCurrentMonth =
                        date.getMonth() === currentMonth.getMonth();

                    const isToday =
                        today !== null && isSameDay(date, today);

                    const isSelected =
                        selectedDate !== null &&
                        isSameDay(date, selectedDate);

                    return (
                        <button
                            key={date.toISOString()}
                            className={[
                                "calendar-day",
                                !isCurrentMonth
                                    ? "outside-month"
                                    : "",
                                isToday ? "is-today" : "",
                                isSelected ? "is-selected" : "",
                            ].join(" ")}
                            onClick={() => selectDate(date)}
                            aria-label={date.toLocaleDateString(
                                "en-US",
                                {
                                    weekday: "long",
                                    month: "long",
                                    day: "numeric",
                                    year: "numeric",
                                }
                            )}
                            aria-pressed={isSelected}
                        >
                            <span className="calendar-date-number">
                                {date.getDate()}
                            </span>
                        </button>
                    );
                })}

            </div>

        </section>
    );
}
