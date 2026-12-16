"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Card from "@/components/ui/Card";
import "./CalendarPanel.css";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type CalendarView = "Month" | "Week" | "Day" | "Year";

const today = new Date();

const isSameDate = (date1: Date, date2: Date) =>
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate();

const getMonthDates = (year: number, month: number) => {
    const firstDayOffset =
        (new Date(year, month, 1).getDay() + 6) % 7;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return Array.from(
        { length: 42 },
        (_, index) => {
            const date = index - firstDayOffset + 1;

            return date >= 1 && date <= daysInMonth ? date : null;
        }
    );
};

const changeMonth = (date: Date, amount: number) => {
    const targetMonth = new Date(
        date.getFullYear(),
        date.getMonth() + amount,
        1
    );

    const lastDay = new Date(
        targetMonth.getFullYear(),
        targetMonth.getMonth() + 1,
        0
    ).getDate();

    return new Date(
        targetMonth.getFullYear(),
        targetMonth.getMonth(),
        Math.min(date.getDate(), lastDay)
    );
};

const getWeekDates = (date: Date) => {
    const monday = new Date(date);
    const dayOffset = (date.getDay() + 6) % 7;

    monday.setDate(date.getDate() - dayOffset);

    return Array.from({ length: 7 }, (_, index) => {
        const current = new Date(monday);
        current.setDate(monday.getDate() + index);
        return current;
    });
};

export default function CalendarPanel() {
    const [currentDate, setCurrentDate] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1)
    );

    const [selectedDate, setSelectedDate] = useState(today);
    const [activeView, setActiveView] = useState<CalendarView>("Month");

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthName = currentDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });

    const selectedDateLabel = selectedDate.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    const selectDate = (date: Date) => {
        setSelectedDate(date);
        setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
    };

    // Navigate according to the active calendar view.
    const navigateCalendar = (direction: number) => {
        if (activeView === "Month") {
            const nextDate = changeMonth(selectedDate, direction);
            selectDate(nextDate);
            return;
        }

        if (activeView === "Week") {
            const nextDate = new Date(selectedDate);
            nextDate.setDate(nextDate.getDate() + direction * 7);
            selectDate(nextDate);
            return;
        }

        if (activeView === "Day") {
            const nextDate = new Date(selectedDate);
            nextDate.setDate(nextDate.getDate() + direction);
            selectDate(nextDate);
            return;
        }

        const nextDate = new Date(
            currentDate.getFullYear() + direction,
            selectedDate.getMonth(),
            selectedDate.getDate()
        );

        selectDate(nextDate);
    };

    const monthDates = getMonthDates(year, month);
    const weekDates = getWeekDates(selectedDate);

    return (
        <Card className="calendar-panel">
            {/* Header */}
            <div className="panel-heading">
                <div>
                    <h2>Calendar</h2>
                    <p>Keep track of your schedule</p>
                </div>

                <div className="calendar-controls">
                    <button
                        className="icon-button"
                        onClick={() => navigateCalendar(-1)}
                        aria-label="Previous period"
                    >
                        <ChevronLeft size={18} />
                    </button>

                    <button
                        className="icon-button"
                        onClick={() => navigateCalendar(1)}
                        aria-label="Next period"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* View tabs */}
            <div className="calendar-view-tabs">
                {(["Month", "Week", "Day", "Year"] as CalendarView[]).map(
                    (view) => (
                        <button
                            key={view}
                            className={`calendar-tab ${activeView === view
                                ? "calendar-tab-active"
                                : ""
                                }`}
                            onClick={() => setActiveView(view)}
                            aria-pressed={activeView === view}
                        >
                            {view}
                        </button>
                    )
                )}
            </div>

            {/* Month title */}
            <h3 className="calendar-month-title">
                {activeView === "Year"
                    ? year
                    : activeView === "Day"
                        ? selectedDate.toLocaleDateString("en-US", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })
                        : activeView === "Week"
                            ? `${weekDates[0].toLocaleDateString("en-US", {
                                day: "numeric",
                                month: "short",
                            })} – ${weekDates[6].toLocaleDateString("en-US", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                            })}`
                            : monthName}
            </h3>

            {/* MONTH VIEW */}
            {activeView === "Month" && (
                <div className="calendar-grid">
                    {days.map((day) => (
                        <div className="calendar-weekday" key={day}>
                            {day}
                        </div>
                    ))}

                    {monthDates.map((date, index) => {
                        if (date === null) {
                            return (
                                <div
                                    key={index}
                                    className="calendar-date-empty"
                                />
                            );
                        }

                        const dateObject = new Date(year, month, date);
                        const isToday = isSameDate(dateObject, today);
                        const isSelected = isSameDate(
                            dateObject,
                            selectedDate
                        );

                        return (
                            <button
                                key={index}
                                onClick={() => selectDate(dateObject)}
                                className={`calendar-date ${isToday ? "calendar-date-today" : ""
                                    } ${isSelected
                                        ? "calendar-date-selected"
                                        : ""
                                    }`}
                                aria-label={dateObject.toDateString()}
                                aria-pressed={isSelected}
                            >
                                {date}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* WEEK VIEW */}
            {activeView === "Week" && (
                <div className="calendar-week-view">
                    {weekDates.map((date) => {
                        const isToday = isSameDate(date, today);
                        const isSelected = isSameDate(date, selectedDate);

                        return (
                            <button
                                key={date.toISOString()}
                                className={`calendar-week-day ${isToday ? "calendar-date-today" : ""
                                    } ${isSelected
                                        ? "calendar-date-selected"
                                        : ""
                                    }`}
                                onClick={() => selectDate(date)}
                                aria-pressed={isSelected}
                            >
                                <span>
                                    {date.toLocaleDateString("en-US", {
                                        weekday: "short",
                                    })}
                                </span>
                                <strong>{date.getDate()}</strong>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* DAY VIEW */}
            {activeView === "Day" && (
                <div className="calendar-day-view">
                    <div className="calendar-day-number">
                        {selectedDate.getDate()}
                    </div>

                    <h4>
                        {selectedDate.toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "long",
                            year: "numeric",
                        })}
                    </h4>

                    <p>Your schedule for this day will appear here.</p>
                </div>
            )}

            {/* YEAR VIEW */}
            {activeView === "Year" && (
                <div className="calendar-year-grid">
                    {Array.from({ length: 12 }, (_, index) => {
                        const miniDates = getMonthDates(year, index);

                        return (
                            <div className="calendar-year-month" key={index}>
                                <button
                                    className="calendar-year-month-title"
                                    onClick={() => {
                                        const newMonth = new Date(year, index, 1);

                                        const lastDay = new Date(
                                            year,
                                            index + 1,
                                            0
                                        ).getDate();

                                        const newSelectedDate = new Date(
                                            year,
                                            index,
                                            Math.min(selectedDate.getDate(), lastDay)
                                        );

                                        setCurrentDate(newMonth);
                                        setSelectedDate(newSelectedDate);
                                        setActiveView("Month");
                                    }}
                                >
                                    {new Date(year, index, 1).toLocaleDateString(
                                        "en-US",
                                        { month: "long" }
                                    )}
                                </button>

                                <div className="calendar-mini-grid">
                                    {days.map((day) => (
                                        <span key={day}>
                                            {day.charAt(0)}
                                        </span>
                                    ))}

                                    {miniDates.map((date, dateIndex) => {
                                        if (date === null) {
                                            return (
                                                <span key={dateIndex} />
                                            );
                                        }

                                        const dateObject = new Date(
                                            year,
                                            index,
                                            date
                                        );

                                        const isToday = isSameDate(
                                            dateObject,
                                            today
                                        );

                                        const isSelected = isSameDate(
                                            dateObject,
                                            selectedDate
                                        );

                                        return (
                                            <button
                                                key={dateIndex}
                                                className={`calendar-mini-date ${isToday
                                                    ? "calendar-date-today"
                                                    : ""
                                                    } ${isSelected
                                                        ? "calendar-date-selected"
                                                        : ""
                                                    }`}
                                                onClick={() => {
                                                    selectDate(dateObject);
                                                    setActiveView("Month");
                                                }}
                                                aria-label={dateObject.toDateString()}
                                            >
                                                {date}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Legend */}
            <div className="calendar-legend">
                <span>
                    <i className="legend-dot legend-task" /> Tasks
                </span>
                <span>
                    <i className="legend-dot legend-event" /> Events
                </span>
            </div>

            {/* Selected date */}
            <p className="selected-date-label">
                Selected date: {selectedDateLabel}
            </p>
        </Card>
    );
}