import { useEffect, useLayoutEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Strengths from "./components/Strengths";
import CaseStudy from "./components/CaseStudy";
import TechStack from "./components/TechStack";
import Milestones from "./components/Milestones";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";

type ThemeMode = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "theme-mode";

function App() {
  const [activeTech, setActiveTech] = useState<string | null>(null);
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

  const handleSelectTech = (tech: string) => {
    setActiveTech((current) => (current === tech ? null : tech));
  };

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

  return (
    <div className="min-h-screen bg-white text-black transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      <Header themeMode={themeMode ?? "system"} onThemeModeChange={setThemeMode} />
      <main>
        <Hero />
        <Strengths />
        <CaseStudy />
        <TechStack activeTech={activeTech} onSelectTech={handleSelectTech} />
        <Milestones activeTech={activeTech} onSelectTech={handleSelectTech} />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
