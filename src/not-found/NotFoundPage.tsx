import Header from "../components/Header";
import Footer from "../components/Footer";
import { useThemeMode } from "../hooks/useThemeMode";

const LINKS = [
  { label: "HOME", href: "/" },
  { label: "CASE STUDY", href: "/case-studies/field-tracing/" },
  { label: "CV", href: "/cv/" },
];

export default function NotFoundPage() {
  const [themeMode, setThemeMode] = useThemeMode();

  return (
    <div className="min-h-screen bg-white text-black transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      <Header themeMode={themeMode} onThemeModeChange={setThemeMode} />
      <main className="px-6 py-24 text-center sm:px-10 md:px-16">
        <p className="text-xs font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
          404
        </p>
        <h1 className="mt-3 font-serif text-4xl font-black tracking-tight sm:text-5xl">
          This page doesn't exist.
        </h1>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-black px-6 py-3 text-xs font-semibold tracking-wider transition-colors hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
            >
              {link.label}
            </a>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
