import { useLayoutEffect, useState, type ReactNode } from "react";
import { CV } from "../data/cv";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-3 break-inside-avoid-page">
      <h2 className="border-b border-black pb-0.5 text-[13px] font-bold tracking-[0.12em] uppercase">
        {title}
      </h2>
      <div className="mt-1.5">{children}</div>
    </section>
  );
}

const linkClass = "underline-offset-2 hover:underline";

const A4_WIDTH_PX = 794;
const PAGE_GUTTER_PX = 48;
const MIN_ZOOM = 0.4;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.1;

const clampZoom = (value: number) =>
  Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));

const fitWidthZoom = () =>
  clampZoom(Math.min((window.innerWidth - PAGE_GUTTER_PX) / A4_WIDTH_PX, 1.6));

const toolButtonBase =
  "inline-flex h-8 min-w-8 items-center justify-center whitespace-nowrap rounded-full border px-3 font-semibold disabled:opacity-40";
const toolButtonClass = `${toolButtonBase} border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black`;
const toolButtonActiveClass = `${toolButtonBase} border-black bg-black text-white`;

export default function CvPage() {
  const [isFitWidth, setIsFitWidth] = useState(true);
  // 1 matches the prerendered HTML; the fit-width zoom is applied before first paint
  const [zoom, setZoom] = useState(1);

  useLayoutEffect(() => {
    if (!isFitWidth) {
      return;
    }
    const handleResize = () => setZoom(fitWidthZoom());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isFitWidth]);

  const changeZoom = (delta: number) => {
    setIsFitWidth(false);
    setZoom((current) => clampZoom(current + delta));
  };

  return (
    <div className="min-h-screen bg-neutral-100 pb-8 print:bg-white print:pb-0">
      <div className="sticky top-0 z-10 mb-6 border-b border-neutral-200 bg-neutral-100/90 backdrop-blur print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 text-xs sm:px-6">
          <a href="/" className="whitespace-nowrap text-neutral-600 hover:text-black">
            ← Web CV
          </a>

          <div
            className="order-last flex w-full items-center justify-center gap-1.5 sm:order-none sm:w-auto"
            aria-label="Zoom"
          >
            <button
              type="button"
              onClick={() => changeZoom(-ZOOM_STEP)}
              disabled={zoom <= MIN_ZOOM}
              className={toolButtonClass}
              aria-label="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => {
                setIsFitWidth(false);
                setZoom(1);
              }}
              className={`${toolButtonClass} w-16 tabular-nums`}
              title="Reset to 100%"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => changeZoom(ZOOM_STEP)}
              disabled={zoom >= MAX_ZOOM}
              className={toolButtonClass}
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setIsFitWidth(true)}
              aria-pressed={isFitWidth}
              className={isFitWidth ? toolButtonActiveClass : toolButtonClass}
            >
              Fit width
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a href="/cv.md" className="hidden text-neutral-600 hover:text-black sm:inline">
              Markdown
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-8 items-center whitespace-nowrap rounded-full bg-black px-4 font-semibold text-white hover:opacity-80"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>

      <main
        style={{ zoom }}
        className="cv-paper mx-auto max-w-[210mm] bg-white px-[16mm] py-[14mm] text-[12.5px] leading-snug text-black shadow-sm print:max-w-none print:p-0 print:shadow-none"
      >
        <header className="text-center">
          <h1 className="text-[26px] font-bold tracking-tight">{CV.name}</h1>
          <p className="mt-0.5 text-[14px] font-medium">{CV.headline}</p>
          <p className="mt-1.5 text-neutral-700">
            {CV.location} ·{" "}
            <a href={`mailto:${CV.email}`} className={linkClass}>
              {CV.email}
            </a>
          </p>
          <p className="text-neutral-700">
            <a href={CV.linkedin} className={linkClass}>
              LinkedIn
            </a>{" "}
            ·{" "}
            <a href={CV.website} className={linkClass}>
              {CV.website.replace("https://", "")}
            </a>{" "}
            · {CV.workPreference}
          </p>
        </header>

        <Section title="Summary">
          <p>{CV.summary}</p>
        </Section>

        <Section title="Experience">
          {CV.experience.map((job) => (
            <article key={job.company} className="mb-2 break-inside-avoid last:mb-0">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-bold">
                  {job.title}, {job.company}
                </h3>
                <span className="shrink-0 text-neutral-700">{job.period}</span>
              </div>
              <p className="text-neutral-700 italic">
                {job.location}
                {job.summary ? ` · ${job.summary}` : ""}
              </p>
              <ul className="mt-0.5 list-disc pl-5">
                {job.highlights.map((item) =>
                  typeof item === "string" ? (
                    <li key={item}>{item}</li>
                  ) : (
                    <li key={item.label}>
                      <span className="font-bold">{item.label}:</span> {item.text}
                    </li>
                  ),
                )}
              </ul>
            </article>
          ))}
        </Section>

        <Section title="Skills">
          <ul className="space-y-0.5">
            {CV.skills.map((skill) => (
              <li key={skill.label}>
                <span className="font-bold">{skill.label}:</span> {skill.items}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          {CV.education.map((edu) => (
            <div key={edu.school}>
              <div className="flex items-baseline justify-between gap-4">
                <p>
                  <span className="font-bold">{edu.school}</span>, {edu.degree}
                </p>
                <span className="shrink-0 text-neutral-700">{edu.period}</span>
              </div>
              {edu.note ? (
                <ul className="mt-0.5 list-disc pl-5">
                  <li>{edu.note}</li>
                </ul>
              ) : null}
            </div>
          ))}
        </Section>

        <Section title={CV.certifications.length ? "Certifications and languages" : "Languages"}>
          <ul className="space-y-0.5">
            {CV.certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>{CV.languages.join(" · ")}</li>
          </ul>
        </Section>
      </main>
    </div>
  );
}
