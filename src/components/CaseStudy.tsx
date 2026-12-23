const STEPS = [
  {
    title: "Report",
    body: "A customer's DTC read fails on one specific vehicle.",
  },
  {
    title: "Logs",
    body: "The tool has already uploaded encrypted logs: every tap, app event and raw ECU frame.",
  },
  {
    title: "Trace",
    body: "Follow the user's taps to the exact command sent to the ECU, and the response that broke the read.",
  },
  {
    title: "Reproduce",
    body: "Repeat the user's steps in the app, or replay the raw bytes to the VCI, against a simulated ECU.",
  },
  {
    title: "Hotfix",
    body: "Fix, verify and release the update.",
  },
];

export default function CaseStudy() {
  return (
    <section
      id="case-study"
      className="border-t border-gray-100 px-6 py-16 dark:border-white/10 sm:px-10 md:px-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="reveal text-xs font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
          HOW I FIX FIELD BUGS
        </p>
        <h2 className="reveal mt-3 font-serif text-3xl font-black tracking-tight text-black dark:text-white sm:text-4xl">
          From customer report to hotfix in under 24 hours.
        </h2>
        <p className="reveal mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
          It used to take 3–5 days. The logging and tracing system I designed turns a vague report
          into the exact failing command.
        </p>

        <ol className="reveal mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className={`bg-white p-6 dark:bg-neutral-950 ${index === STEPS.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <span className="font-serif text-4xl font-black text-black dark:text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 text-sm font-semibold tracking-wide text-black dark:text-white">
                {step.title.toUpperCase()}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <a
          href="/case-studies/field-tracing/"
          className="group mt-8 inline-block rounded-full border border-black px-6 py-3 text-xs font-semibold tracking-wider transition-colors hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
        >
          READ THE FULL CASE STUDY{" "}
          <span className="inline-block transition-transform duration-200 motion-safe:group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
