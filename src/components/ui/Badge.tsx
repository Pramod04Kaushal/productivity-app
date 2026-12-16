
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: "default" | "success" | "warning" | "danger" | "primary";
}

export default function Badge({
    children,
    variant = "default",
    className = "",
    ...props
}: BadgeProps) {
    return (
        <span
            className={`badge badge-${variant} ${className}`}
            {...props}
        >
            {children}
        </span>
    );
}
