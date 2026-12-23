const STRENGTHS = [
  {
    title: "Vehicle diagnostics, down to the bytes",
    body: "OBD-II, OEM scans, DTC read and erase, live data and special functions. I work from raw CAN and K-Line frames and OEM databases, so issues get traced to the exact request, not guessed.",
  },
  {
    title: "Field bugs fixed in under 24 hours",
    body: "I designed the logging and tracing system that captures every ECU frame, screen and tap from tools in the field. Critical bugs now go from customer report to hotfix in under 24 hours, down from 3–5 days.",
  },
  {
    title: "End-to-end ownership",
    body: "One engineer across the whole path: Android tablet app, Kotlin Multiplatform SDK, Rust desktop tooling, Node.js backend and the Linux servers they run on.",
  },
  {
    title: "Technical leadership",
    body: "Led the 4-person team behind the tablet diagnostics app: turned product scope into modules and reviewed the code that shipped. As the only engineer on the Passthru Virtual Tool, took it from requirements to a live product.",
  },
];

export default function Strengths() {
  return (
    <section
      id="strengths"
      className="border-t border-gray-100 px-6 py-16 dark:border-white/10 sm:px-10 md:px-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="reveal text-xs font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
          WHAT I BRING
        </p>
        <h2 className="reveal mt-3 font-serif text-3xl font-black tracking-tight text-black dark:text-white sm:text-4xl">
          From ECU frames to production servers.
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {STRENGTHS.map((strength, index) => (
            <article
              key={strength.title}
              className="reveal rounded-2xl border border-black/10 p-6 transition-colors duration-200 hover:border-black/40 dark:border-white/10 dark:hover:border-white/40"
            >
              <span className="font-serif text-sm font-black text-gray-400 dark:text-neutral-500">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-base font-semibold text-black dark:text-white">
                {strength.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
                {strength.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
