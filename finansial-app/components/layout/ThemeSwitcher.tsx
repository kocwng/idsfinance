"use client";

import { useTheme } from "../providers/ThemeProvider";

const themes = [
  "dark",
  "light",
  "neo",
  "gold",
] as const;

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex gap-2">
      {themes.map((item) => (
        <button
          key={item}
          onClick={() => setTheme(item)}
          className={`rounded-xl px-3 py-2 text-sm transition ${
            theme === item
              ? "bg-emerald-500 text-black"
              : "bg-slate-800 text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}