"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { toDateKey } from "./dateUtils";
import { newEventSchema, type NewCalendarEvent } from "./events";
import "./EventForm.css";

interface EventFormProps {
    date: Date;
    onAdd: (event: NewCalendarEvent) => void;
    onCancel?: () => void;
}

export default function EventForm({ date, onAdd, onCancel }: EventFormProps) {
    const [title, setTitle] = useState("");
    const [time, setTime] = useState("");
    const [kind, setKind] = useState<NewCalendarEvent["kind"]>("task");
    const [priority, setPriority] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const result = newEventSchema.safeParse({
            title,
            date: toDateKey(date),
            time: time || undefined,
            kind,
            priority: kind === "task" && priority ? priority : undefined,
        });

        if (!result.success) {
            setError(result.error.issues[0]?.message ?? "Check the details");
            return;
        }

        onAdd(result.data);
        setTitle("");
        setTime("");
        setError("");
    };

    return (
        <form className="calendar-event-form" onSubmit={handleSubmit} noValidate>
            <div className="calendar-event-fields">
                <Input
                    label="Title"
                    name="calendar-event-title"
                    placeholder="Add a task or event"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    autoFocus
                />

                <div className="input-wrapper">
                    <label className="input-label" htmlFor="calendar-event-kind">
                        Type
                    </label>
                    <select
                        id="calendar-event-kind"
                        className="input-field"
                        value={kind}
                        onChange={(event) =>
                            setKind(event.target.value as NewCalendarEvent["kind"])
                        }
                    >
                        <option value="task">Task</option>
                        <option value="event">Event</option>
                    </select>
                </div>

                <Input
                    label="Time (optional)"
                    name="calendar-event-time"
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                />

                {kind === "task" && (
                    <div className="input-wrapper">
                        <label
                            className="input-label"
                            htmlFor="calendar-event-priority"
                        >
                            Priority
                        </label>
                        <select
                            id="calendar-event-priority"
                            className="input-field"
                            value={priority}
                            onChange={(event) => setPriority(event.target.value)}
                        >
                            <option value="">None</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>
                )}
            </div>

            {error && (
                <p className="calendar-form-error" role="alert">
                    {error}
                </p>
            )}

            <div className="calendar-event-actions">
                {onCancel && (
                    <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
                        Close
                    </Button>
                )}

                <Button type="submit" size="sm">
                    <Plus size={14} /> Add
                </Button>
            </div>
        </form>
    );
}
