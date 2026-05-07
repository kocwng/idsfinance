"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

type Theme = "dark" | "light" | "neo" | "gold";

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext =
    createContext<ThemeContextType | null>(null);

const THEMES: Theme[] = ["dark", "light", "neo", "gold"];

function applyTheme(theme: Theme) {
    const root = document.documentElement;
    THEMES.forEach((t) => root.classList.remove(t));
    root.classList.add(theme);
}

export function ThemeProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [theme, setThemeState] =
        useState<Theme>("dark");

    useEffect(() => {
        const storedTheme = (localStorage.getItem("theme") ?? "dark") as Theme;
        setThemeState(storedTheme);
        applyTheme(storedTheme);
    }, []);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        applyTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    };

    return (
        <ThemeContext.Provider
            value={{ theme, setTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useTheme must be used within ThemeProvider"
        );
    }

    return context;
}