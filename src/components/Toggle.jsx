// src/components/DarkModeToggle.jsx
import { useEffect, useState } from "react";

export default function Toggle() {
    const [dark, setDark] = useState(() => {
        // Load saved preference on first render
        return localStorage.getItem("theme") === "dark";
    });

    // Apply or remove dark mode class on <html>
    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [dark]);

    return (
        <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg shadow transition text-gray-800 dark:text-gray-100"
        >
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
    );
}
