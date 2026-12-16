
import type { InputHTMLAttributes } from "react";

interface InputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export default function Input({
    label,
    error,
    className = "",
    id,
    ...props
}: InputProps) {
    const inputId = id ?? props.name;

    return (
        <div className="input-wrapper">
            {label && (
                <label className="input-label" htmlFor={inputId}>
                    {label}
                </label>
            )}

            <input
                id={inputId}
                className={`input-field ${error ? "input-error" : ""} ${className}`}
                aria-invalid={Boolean(error)}
                {...props}
            />

            {error && <span className="input-error-text">{error}</span>}
        </div>
    );
}
