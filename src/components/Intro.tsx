const QUICK_FACTS = [
  { label: "FOCUS", value: "Vehicle diagnostics software" },
  { label: "ROLE", value: "Senior engineer · Technical lead" },
  { label: "WORKS ACROSS", value: "Android · SDK · Desktop · Backend" },
  { label: "OPEN TO", value: "Senior / Lead roles · Remote or hybrid" },
];

export default function Intro() {
  return (
    <section className="mx-auto max-w-4xl px-6 pt-14 text-center sm:px-10 md:pt-20">
      <p className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-gray-600 dark:border-white/20 dark:text-neutral-300">
        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
        OPEN TO NEW OPPORTUNITIES
      </p>
      <h2 className="mt-6 font-serif text-3xl font-black leading-tight tracking-tight text-black dark:text-white sm:text-4xl md:text-5xl">
        I build the software between the vehicle and the technician.
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-neutral-300 sm:text-base">
        Senior software engineer in automotive diagnostics. I turn raw CAN and K-Line traffic, OEM
        special functions and VCI hardware into tools workshops trust: from the protocol layer and
        SDK up to the tablet app, desktop tooling and the servers behind them.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="#contact"
          className="rounded-full bg-black px-6 py-3 text-xs font-semibold tracking-wider text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
        >
          HIRE ME
        </a>
        <a
          href="#milestones"
          className="rounded-full border border-black px-6 py-3 text-xs font-semibold tracking-wider transition-colors hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
        >
          SEE MY WORK
        </a>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 text-left dark:border-white/10 dark:bg-white/10 md:grid-cols-4">
        {QUICK_FACTS.map((fact) => (
          <div key={fact.label} className="bg-white p-5 dark:bg-neutral-950">
            <dt className="text-[10px] font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
              {fact.label}
            </dt>
            <dd className="mt-2 text-sm font-medium text-black dark:text-white">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
