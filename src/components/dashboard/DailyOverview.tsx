
"use client";

import { useState } from "react";
import { Plus, Circle, CheckCircle2, Target, Trash2, X } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { useCalendar } from "@/context/CalendarContext";
import { isSameDate, toDateKey } from "@/components/calendar/dateUtils";
import EventForm from "@/components/calendar/EventForm";
import { useCalendarEvents } from "@/components/calendar/events";
import "./DailyOverview.css";

const priorityVariant = {
    high: "danger",
    medium: "warning",
    low: "default",
} as const;

const priorityLabel = {
    high: "High",
    medium: "Medium",
    low: "Low",
} as const;

export default function DailyOverview() {
    const { today, selectedDate } = useCalendar();
    const { eventsByDate, addEvent, toggleDone, deleteEvent } =
        useCalendarEvents();

    const [showForm, setShowForm] = useState(false);

    const isToday = today && selectedDate
        ? isSameDate(today, selectedDate)
        : true;

    const items = selectedDate
        ? eventsByDate.get(toDateKey(selectedDate)) ?? []
        : [];

    const tasks = items.filter((item) => item.kind === "task");
    const completed = tasks.filter((task) => task.done).length;

    const progress = tasks.length === 0
        ? 0
        : (completed / tasks.length) * 100;

    const subtitle =
        isToday || !selectedDate
            ? "Your tasks for today"
            : `Tasks for ${selectedDate.toLocaleDateString("en-US", {
                weekday: "short",
                day: "numeric",
                month: "short",
            })}`;

    return (
        <div className="daily-overview">

            {/* DAILY TASKS */}
            <section className="daily-tasks-card">

                <div className="panel-heading">
                    <div>
                        <h2>Daily Tasks</h2>
                        <p>{subtitle}</p>
                    </div>

                    <button
                        className="small-add-button"
                        aria-label={showForm ? "Close add form" : "Add task"}
                        aria-expanded={showForm}
                        disabled={!selectedDate}
                        onClick={() => setShowForm((open) => !open)}
                    >
                        {showForm ? <X size={18} /> : <Plus size={18} />}
                    </button>
                </div>

                <div className="task-progress">
                    <div>
                        <span>Daily progress</span>
                        <strong>
                            {completed} of {tasks.length} completed
                        </strong>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <div className="task-list">
                    {items.length === 0 && (
                        <p className="task-empty">
                            Nothing scheduled for this day.
                        </p>
                    )}

                    {items.map((item) => (
                        <div className="task-item" key={item.id}>
                            {item.kind === "task" ? (
                                <button
                                    type="button"
                                    className="task-row-toggle"
                                    onClick={() => toggleDone(item.id)}
                                    aria-label={`Mark "${item.title}" as ${item.done ? "not done" : "done"
                                        }`}
                                >
                                    {item.done ? (
                                        <CheckCircle2
                                            size={19}
                                            className="task-completed-icon"
                                        />
                                    ) : (
                                        <Circle
                                            size={19}
                                            className="task-circle-icon"
                                        />
                                    )}
                                </button>
                            ) : (
                                <i
                                    className="task-event-dot"
                                    aria-label="Event"
                                    role="img"
                                />
                            )}

                            <span className={item.done ? "task-done" : ""}>
                                {item.title}
                            </span>

                            {item.time && (
                                <span className="task-time">
                                    {item.time}
                                </span>
                            )}

                            {item.priority && (
                                <Badge variant={priorityVariant[item.priority]}>
                                    {priorityLabel[item.priority]}
                                </Badge>
                            )}

                            <button
                                type="button"
                                className="task-row-delete"
                                onClick={() => deleteEvent(item.id)}
                                aria-label={`Delete "${item.title}"`}
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}
                </div>

                {showForm && selectedDate && (
                    <EventForm
                        date={selectedDate}
                        onAdd={addEvent}
                        onCancel={() => setShowForm(false)}
                    />
                )}

            </section>

            {/* DAILY GOALS */}
            <section className="daily-goals-card">

                <div className="panel-heading">
                    <div>
                        <h2>Daily Goals</h2>
                        <p>Stay focused on what matters</p>
                    </div>

                    <Target size={20} className="goal-icon" />
                </div>

                <div className="goal-empty">
                    <Target size={27} />
                    <p>No goals added yet</p>
                    <span>Start by creating your first daily goal.</span>

                    <button className="goal-add-button">
                        <Plus size={15} />
                        Add a goal
                    </button>
                </div>

            </section>

        </div>
    );
}
