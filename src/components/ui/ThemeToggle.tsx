
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
                theme === "light"
                    ? "Switch to dark theme"
                    : "Switch to light theme"
            }
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        >
            {theme === "light" ? (
                <Moon size={19} />
            ) : (
                <Sun size={19} />
            )}
        </button>
    );
}
