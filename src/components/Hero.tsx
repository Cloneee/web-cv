const QUICK_FACTS = [
  { label: "ROLE", value: "Software engineer · Team lead" },
  { label: "COVERAGE", value: "85+ vehicle makes · 1,000+ field devices" },
  { label: "WORKS ACROSS", value: "Android · SDK · Desktop · Backend" },
  { label: "OPEN TO", value: "Remote · Hybrid · Relocation" },
];

export default function Hero() {
  return (
    <section id="about" className="px-6 pt-6 pb-16 sm:px-10 md:px-16 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        <div className="text-center md:text-left">
          <p className="intro inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-gray-600 dark:border-white/20 dark:text-neutral-300">
            <span className="relative h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true">
              <span className="status-ping absolute inset-0 rounded-full bg-emerald-500 opacity-0"></span>
            </span>
            OPEN TO NEW OPPORTUNITIES
          </p>
          <h2 className="intro-headline mt-6 font-serif text-4xl font-black leading-tight tracking-tight text-black dark:text-white sm:text-5xl lg:text-6xl">
            I build the software between the vehicle and the technician.
          </h2>
          <p className="intro mx-auto mt-6 [--intro-delay:80ms] max-w-xl text-sm leading-relaxed text-gray-600 dark:text-neutral-300 sm:text-base md:mx-0">
            Full stack engineer at Innova Electronics, a US-based automotive diagnostics company
            headquartered in California. I turn raw CAN and K-Line traffic, OEM special functions
            and VCI hardware into tools workshops trust: from the protocol layer and SDK up to the
            tablet app, desktop tooling and the servers behind them.
          </p>

          <div className="intro mt-8 flex [--intro-delay:160ms] flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#contact"
              className="rounded-full bg-black px-6 py-3 text-xs font-semibold tracking-wider text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
            >
              HIRE ME
            </a>
            <a
              href="/cv/"
              className="rounded-full border border-black px-6 py-3 text-xs font-semibold tracking-wider transition-colors hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
            >
              VIEW CV
            </a>
          </div>
        </div>

        <img
          src="/images/portrait.jpeg"
          alt="Portrait of Nguyen Thanh Huy, hand resting near the chin, black turtleneck, rimless glasses"
          width={768}
          height={1173}
          fetchPriority="high"
          className="mx-auto w-full max-w-xs object-cover grayscale md:max-w-sm"
        />
      </div>

      <dl className="reveal mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 dark:border-white/10 dark:bg-white/10 md:grid-cols-4">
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
