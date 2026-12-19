"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useCalendar } from "./CalendarContext";
import DayTimeline from "./DayTimeline";
import EventDots from "./EventDots";
import {
    changeMonth,
    getMonthDates,
    getWeekDates,
    isSameDate,
    toDateKey,
} from "./dateUtils";
import { useCalendarEvents } from "./events";
import "./CalendarPanel.css";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type CalendarView = "Month" | "Week" | "Day" | "Year";

export default function CalendarPanel() {
    const { today, selectedDate, selectDate } = useCalendar();

    // Placeholder for the server render and first paint, until today is known.
    if (!today || !selectedDate) {
        return (
            <Card className="calendar-panel" aria-busy="true">
                <div className="panel-heading">
                    <div>
                        <h2>Calendar</h2>
                        <p>Keep track of your schedule</p>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <CalendarPanelContent
            today={today}
            selectedDate={selectedDate}
            onSelectDate={selectDate}
        />
    );
}

interface CalendarPanelContentProps {
    today: Date;
    selectedDate: Date;
    onSelectDate: (date: Date) => void;
}

function CalendarPanelContent({
    today,
    selectedDate,
    onSelectDate,
}: CalendarPanelContentProps) {
    const { eventsByDate, toggleDone, deleteEvent } = useCalendarEvents();

    // Month currently shown (the selected day itself lives in the shared context)
    const [currentDate, setCurrentDate] = useState(
        () => new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
    );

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

    const selectedEvents = eventsByDate.get(toDateKey(selectedDate)) ?? [];

    const selectDate = (date: Date) => {
        onSelectDate(date);
        setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
    };

    // Navigate according to the active calendar view.
    const navigateCalendar = (direction: number) => {
        if (activeView === "Month") {
            selectDate(changeMonth(selectedDate, direction));
            return;
        }

        if (activeView === "Week" || activeView === "Day") {
            const step = activeView === "Week" ? 7 : 1;
            const nextDate = new Date(selectedDate);
            nextDate.setDate(nextDate.getDate() + direction * step);
            selectDate(nextDate);
            return;
        }

        // Year view: 12 months, with the day clamped (29 Feb -> 28 Feb).
        selectDate(changeMonth(selectedDate, direction * 12));
    };

    const countLabel = (date: Date) => {
        const count = eventsByDate.get(toDateKey(date))?.length ?? 0;
        return count > 0 ? `, ${count} ${count === 1 ? "item" : "items"}` : "";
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
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => selectDate(today)}
                        disabled={isSameDate(selectedDate, today)}
                    >
                        Today
                    </Button>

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
                                aria-label={`${dateObject.toDateString()}${countLabel(dateObject)}`}
                                aria-pressed={isSelected}
                            >
                                {date}
                                <EventDots
                                    events={eventsByDate.get(toDateKey(dateObject))}
                                />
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
                                aria-label={`${date.toDateString()}${countLabel(date)}`}
                                aria-pressed={isSelected}
                            >
                                <span>
                                    {date.toLocaleDateString("en-US", {
                                        weekday: "short",
                                    })}
                                </span>
                                <strong>{date.getDate()}</strong>
                                <span className="calendar-week-dots">
                                    <EventDots
                                        events={eventsByDate.get(toDateKey(date))}
                                    />
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* DAY VIEW */}
            {activeView === "Day" && (
                <div className="calendar-day-view">
                    <div className="calendar-day-header">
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
                    </div>

                    <DayTimeline
                        events={selectedEvents}
                        onToggle={toggleDone}
                        onDelete={deleteEvent}
                    />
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
                                        onSelectDate(newSelectedDate);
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

                                        const hasEvents = eventsByDate.has(
                                            toDateKey(dateObject)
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
                                                    } ${hasEvents
                                                        ? "calendar-mini-date-has-events"
                                                        : ""
                                                    }`}
                                                onClick={() => {
                                                    selectDate(dateObject);
                                                    setActiveView("Month");
                                                }}
                                                aria-label={`${dateObject.toDateString()}${countLabel(dateObject)}`}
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

            {/* Selected date (tasks and events are managed in Daily Tasks) */}
            <p className="selected-date-label">
                Selected date: {selectedDateLabel}
            </p>
        </Card>
    );
}
