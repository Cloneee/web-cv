import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Strengths from "./components/Strengths";
import CaseStudy from "./components/CaseStudy";
import TechStack from "./components/TechStack";
import Milestones from "./components/Milestones";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useThemeMode } from "./hooks/useThemeMode";

function App() {
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [themeMode, setThemeMode] = useThemeMode();
  useScrollReveal();

  const handleSelectTech = (tech: string) => {
    setActiveTech((current) => (current === tech ? null : tech));
  };

  return (
    <div className="min-h-screen bg-white text-black transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      <Header themeMode={themeMode} onThemeModeChange={setThemeMode} isHome />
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
