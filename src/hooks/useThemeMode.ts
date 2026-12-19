import { useEffect, useLayoutEffect, useState } from "react";

export type ThemeMode = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "theme-mode";

export function useThemeMode() {
  // Starts from the prerendered defaults so hydration matches; the saved theme is read before paint
  const [themeMode, setThemeMode] = useState<ThemeMode | null>(null);
  const [isSystemDark, setIsSystemDark] = useState(false);

  useLayoutEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    setThemeMode(
      savedTheme === "light" || savedTheme === "dark" || savedTheme === "system"
        ? savedTheme
        : "system",
    );
    setIsSystemDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaQuery = (event: MediaQueryListEvent) => {
      setIsSystemDark(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQuery);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQuery);
    };
  }, []);

  useEffect(() => {
    if (themeMode === null) {
      return;
    }

    const resolvedTheme = themeMode === "system" ? (isSystemDark ? "dark" : "light") : themeMode;

    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
    document.documentElement.style.colorScheme = resolvedTheme;
    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
  }, [themeMode, isSystemDark]);

  return [themeMode ?? "system", setThemeMode] as const;
}
