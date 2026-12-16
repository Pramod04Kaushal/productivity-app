
import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
    children,
    padding = "md",
    className = "",
    ...props
}: CardProps) {
    return (
        <div
            className={`card card-padding-${padding} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}
