"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";
type Lang = "en" | "vi";

export default function SettingsGroup() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="mt-2.5 flex shrink-0 items-center justify-center gap-2">
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="flex cursor-pointer items-center gap-1.5 rounded-full bg-(--card) p-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-(--muted) transition-colors duration-200 hover:text-(--text)"
        title={theme === "dark" ? "Switch to Light" : "Switch to Dark"}
      >
        {theme === "dark" ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M9.5 7.5A4 4 0 015 2.5a4.5 4.5 0 100 9 4 4 0 004.5-4z" fill="currentColor" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="2.2" fill="currentColor" />
            <path d="M6 1v1M6 10v1M1 6h1M10 6h1M2.5 2.5l.7.7M8.8 8.8l.7.7M2.5 9.5l.7-.7M8.8 3.2l.7-.7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </div>
  );
}
