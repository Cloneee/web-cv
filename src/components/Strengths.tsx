const STRENGTHS = [
  {
    title: "Vehicle diagnostics, down to the bytes",
    body: "OBD-II, OEM scans, DTC read and erase, live data and special functions. I work from raw CAN and K-Line frames and OEM databases, so issues get traced to the exact request, not guessed.",
  },
  {
    title: "Reliability in the field",
    body: "Workshop conditions are hostile: flaky links, dropped VCIs, weak batteries. I design session control, reconnect strategies and structured logging that let a bug from one device be traced end to end.",
  },
  {
    title: "End-to-end ownership",
    body: "One engineer across the whole path: Android tablet app, Kotlin Multiplatform SDK, Rust desktop tooling, Node.js backend and the Linux servers they run on.",
  },
  {
    title: "Technical leadership",
    body: "Led delivery of a cross-platform virtual tool: turned product scope into modules, aligned teams on integration, set security standards and reviewed the code that shipped.",
  },
];

export default function Strengths() {
  return (
    <section
      id="strengths"
      className="border-t border-gray-100 px-6 py-16 dark:border-white/10 sm:px-10 md:px-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
          WHAT I BRING
        </p>
        <h2 className="mt-3 font-serif text-3xl font-black tracking-tight text-black dark:text-white sm:text-4xl">
          Rare domain depth, full-stack range.
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {STRENGTHS.map((strength, index) => (
            <article
              key={strength.title}
              className="rounded-2xl border border-black/10 p-6 dark:border-white/10"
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
