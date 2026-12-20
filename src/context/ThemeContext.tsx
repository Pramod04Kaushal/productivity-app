
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(
    undefined
);

export function ThemeProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [theme, setTheme] = useState<Theme>("light");
    const [mounted, setMounted] = useState(false);

    // Load saved theme after mounting
    useEffect(() => {
        const savedTheme = localStorage.getItem("noteathing-theme");

        if (savedTheme === "dark" || savedTheme === "light") {
            setTheme(savedTheme);
        }

        setMounted(true);
    }, []);

    // Apply theme to the entire website
    useEffect(() => {
        if (!mounted) return;

        document.documentElement.setAttribute(
            "data-theme",
            theme
        );

        localStorage.setItem("noteathing-theme", theme);
    }, [theme, mounted]);

    const toggleTheme = () => {
        setTheme((current) =>
            current === "light" ? "dark" : "light"
        );
    };

    return (
        <ThemeContext.Provider
            value={{ theme, toggleTheme, setTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useTheme must be used inside ThemeProvider"
        );
    }

    return context;
}
