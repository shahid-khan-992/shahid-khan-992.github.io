import { useCallback, useEffect, useState } from "react";

// The initial theme is set on <html> by a script in index.html before React loads.
export default function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b0b12" : "#f6f6fb");
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage unavailable: theme still switches for this visit */
      }
      return next;
    });
  }, []);

  return [theme, toggle];
}
