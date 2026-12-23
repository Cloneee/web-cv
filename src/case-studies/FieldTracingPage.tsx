import type { ReactNode } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useThemeMode } from "../hooks/useThemeMode";

const META = [
  {
    label: "DOMAIN",
    value: "Automotive diagnostics · Observability · Developer productivity",
  },
  { label: "ROLE", value: "Software Engineer · System design and implementation" },
  { label: "PERIOD", value: "Nov 2024 – Present · Innova Electronics" },
];

const AT_A_GLANCE = [
  { value: "1,000+", label: "field devices running the tracer" },
  { value: "3–5 days", label: "critical field-bug turnaround before" },
  { value: "< 24 h", label: "critical field-bug turnaround after" },
  { value: "3", label: "correlated trace streams per session" },
];

const ARCHITECTURE = `FIELD · diagnostic tablet
─────────────────────────────────────────────────────────────────
  UI layer ──────► tracker    clicks, swipes, 27 screen snapshots
                              (redacted, input fields never recorded)
  App services ──► logs       session context, device health,
                              operations with opId, errors      AES-256
  VCI stream ────► commands   TX/RX frames, CAN and non-CAN,
                              firmware timestamps               AES-256
                     │
          per-session files, 1 s flush queue with retries
                     │
   auto-upload: online + no vehicle connected, oldest first,
   3 retries, deleted locally on success
                     ▼
LAB · engineering workflow
─────────────────────────────────────────────────────────────────
  Logger Utility ─ decrypt · beautify · search · live ADB tail
                     │
                     ▼  exact failing command identified
  Command Sender ─ ADB forward / TCP ─► tablet ─► VCI
                     │
                     ▼
          reproduced without the customer's vehicle`;

const STREAMS = [
  {
    name: "Commands",
    encrypted: true,
    items: [
      "TX and RX frames exchanged with the ECU, parsed from raw-command packets in the VCI stream",
      "CAN frames (header and data bytes) and non-CAN protocols such as K-Line",
      "Firmware timestamps, protocol and ECU profile lines, with duplicate profiles collapsed",
    ],
  },
  {
    name: "Logs",
    encrypted: true,
    items: [
      "Structured JSON lines with timestamp, level, service tag and method",
      "Session context: app, firmware, bootloader and database versions, Android version, USB or BLE",
      "Device health and connection events: battery, storage, VCI and vehicle connects with durations and vehicle voltage",
      "Operations with an opId, result and duration; errors with stack traces",
    ],
  },
  {
    name: "Tracker",
    encrypted: false,
    items: [
      "Button and element clicks and swipes, with coordinates and element text",
      "27 named screen snapshots such as DTCs, live data, freeze frame and ECU info",
      "FEATURE and FUNCTION banners that mark where a workflow starts",
    ],
  },
];

const BEFORE_AFTER = [
  ["3–5 days to resolve a critical field bug", "Under 24 hours"],
  [
    "Reproduction depended on the customer's vehicle",
    "Reproduced in the lab from collected traces",
  ],
  [
    "App errors and ECU traffic looked at separately",
    "Taps, screens and ECU frames lined up in one session",
  ],
  [
    "Logs collected by hand, when customers remembered",
    "Uploaded automatically from tools in the field",
  ],
];

const CONTRIBUTIONS = [
  "Designed the three-stream trace model and how the streams are correlated.",
  "Wrote most of the logging module in the tablet app (130 of its 155 commits): tracker, command capture, session context, file queue and upload service.",
  "Wrote the raw-command parsing that feeds ECU frames into the trace.",
  "Built the Logger Utility and the Command Sender desktop apps (about 95% of their commits) and the Rust decrypt CLI.",
  "Prototyped a Kotlin serial-to-TCP bridge so lab tools can reach a VCI over USB serial; not yet validated on production hardware.",
];

const TECH = [
  { label: "Automotive", items: "CAN, K-Line, VCI over USB and BLE, DTCs, live data" },
  { label: "Field app", items: "Ionic, Angular, TypeScript, structured logging" },
  { label: "Lab tooling", items: "Tauri 2, Rust, React, Kotlin" },
  { label: "Device integration", items: "ADB port forwarding, TCP, USB serial, scrcpy" },
  { label: "Security", items: "AES-256, redaction of credentials and personal data" },
];

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="reveal border-t border-gray-100 pt-12 dark:border-white/10">
      <p className="text-xs font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
        {number}
      </p>
      <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-black dark:text-white sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-gray-700 dark:text-neutral-300">
        {children}
      </div>
    </section>
  );
}

function Subheading({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 text-base font-semibold text-black dark:text-white">{children}</h3>;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-gray-400">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-black dark:text-white">{children}</strong>;
}

export default function FieldTracingPage() {
  const [themeMode, setThemeMode] = useThemeMode();
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white text-black transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      <Header themeMode={themeMode} onThemeModeChange={setThemeMode} />

      <main className="px-6 pb-20 sm:px-10 md:px-16">
        <article className="mx-auto max-w-3xl">
          <a
            href="/#case-study"
            className="text-xs font-medium tracking-wider text-gray-500 hover:text-black dark:text-neutral-400 dark:hover:text-white"
          >
            ← BACK
          </a>

          <header className="pt-6 pb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
              CASE STUDY
            </p>
            <h1 className="mt-3 font-serif text-4xl font-black leading-tight tracking-tight text-black dark:text-white sm:text-5xl">
              Field Diagnostics & Tracing System
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-neutral-300">
              From opaque field failures to reproducible lab debugging.
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {META.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10px] font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm text-black dark:text-white">{item.value}</dd>
                </div>
              ))}
            </dl>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 dark:border-white/10 dark:bg-white/10 sm:grid-cols-4">
              {AT_A_GLANCE.map((item) => (
                <div key={item.label} className="bg-white p-5 dark:bg-neutral-950">
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="font-serif text-3xl font-black text-black dark:text-white">
                    {item.value}
                  </dd>
                  <dd className="mt-1 text-xs leading-snug text-gray-600 dark:text-neutral-400">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="space-y-12">
            <Section number="OVERVIEW" title="A bug report is not a reproduction">
              <p>
                A failure on a scan tool can start anywhere: in what the technician tapped, in the
                app, in the USB or BLE link to the VCI, or in a single unexpected response from the
                vehicle's ECU. A customer report rarely says which. Without that context, getting a
                field failure to happen again in the lab took days, and often needed the customer's
                vehicle.
              </p>
              <p>
                I designed and built a tracing system for the Android diagnostic tablet that records
                what the user did, what the app did and every frame exchanged with the ECU, encrypts
                the sensitive parts and uploads them automatically. Around it I built the lab tools
                that QA, support and firmware teams use to read those traces and replay the failing
                commands on real hardware.
              </p>
              <p>
                It runs on <Strong>1,000+ field devices</Strong> and cut critical field-bug
                turnaround from <Strong>3–5 days to under 24 hours</Strong>.
              </p>
            </Section>

            <Section number="01" title="The problem">
              <p>
                A diagnostic session crosses several layers, and a failure can come from any of
                them, or from how they interact:
              </p>
              <BulletList
                items={[
                  "The tablet app and the technician's workflow through it",
                  "The VCI and its USB or BLE link to the tablet",
                  "CAN and K-Line traffic between the VCI and the vehicle's ECUs",
                  "The firmware, app and database versions on that particular tool",
                ]}
              />
              <p>
                An error message on its own does not say whether the ECU answered unexpectedly, the
                VCI dropped, or the user reached the screen in an order nobody tested. Every
                critical bug started with collecting that context by hand, which is where most of
                the 3–5 days went.
              </p>
              <Subheading>Goals</Subheading>
              <ol className="list-decimal space-y-1.5 pl-5 marker:text-gray-400">
                <li>
                  <Strong>Capture context</Strong> across the UI, app and protocol layers, so a
                  failure can be followed from tap to ECU frame.
                </li>
                <li>
                  <Strong>Collect automatically</Strong>, without asking customers to find and send
                  log files.
                </li>
                <li>
                  <Strong>Protect the data</Strong>: encrypt diagnostic traffic and keep credentials
                  and personal data out of the logs.
                </li>
                <li>
                  <Strong>Reproduce in the lab</Strong> without the customer's vehicle.
                </li>
              </ol>
            </Section>

            <Section number="02" title="Architecture">
              <p>
                Two halves: trace capture on the tablet in the field, and tooling in the lab that
                turns a trace into a reproduction.
              </p>
              <figure>
                <pre className="overflow-x-auto rounded-2xl border border-black/10 bg-gray-50 p-5 font-mono text-[11.5px] leading-relaxed text-gray-800 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-200">
                  {ARCHITECTURE}
                </pre>
                <figcaption className="mt-2 text-xs text-gray-500 dark:text-neutral-400">
                  Functional flow only; deployment topology and backend details are omitted.
                </figcaption>
              </figure>

              <Subheading>Three streams per session</Subheading>
              <p>
                Each diagnostic session writes three files. Their names carry the vehicle (VIN,
                year, make, model, engine) and the firmware, app and database versions, so an
                engineer knows what they are looking at before opening one.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {STREAMS.map((stream) => (
                  <div
                    key={stream.name}
                    className="rounded-2xl border border-black/10 p-5 dark:border-white/10"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-black dark:text-white">{stream.name}</h4>
                      <span className="text-[10px] font-semibold tracking-[0.16em] text-gray-500 dark:text-neutral-400">
                        {stream.encrypted ? "AES-256" : "REDACTED"}
                      </span>
                    </div>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm marker:text-gray-400">
                      {stream.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <Subheading>Correlating the streams</Subheading>
              <p>
                The tracker and the command stream both get the same FEATURE and FUNCTION banners
                when a workflow starts, and every line is timestamped. An engineer can take the tap
                that opened a DTC read and land on the exact frames sent to the ECU and the response
                that broke it. Operations in the log stream carry an <code>opId</code> with their
                result and duration.
              </p>

              <Subheading>Writing and uploading safely</Subheading>
              <BulletList
                items={[
                  "Writes go through an in-memory queue per stream, flushed every second, with retries and exponential backoff, so logging never blocks the diagnostic flow.",
                  "Log lines written before the encryption key is ready are buffered, up to 500, and anything dropped beyond that is counted rather than lost silently.",
                  "Uploads run only when the device is online and no vehicle is connected, so they never compete with a live diagnostic session.",
                  "Files upload oldest first, skip the session still in progress, retry three times and are deleted locally only after the server accepts them. Offline devices keep them until the next chance.",
                  "Auto-submit is on by default and the user can turn it off.",
                ]}
              />

              <Subheading>Lab tooling</Subheading>
              <p>
                <Strong>Logger Utility</Strong> (Tauri 2, Rust, React). Decrypts single
                files, batches or pasted strings, beautifies and searches logs with highlighting,
                pulls logs off a tablet over ADB and tails them live, and charts them in a
                virtual-scrolled view that stays fast on large sessions. A Rust CLI port of the
                decryptor handles scripted and batch use.
              </p>
              <p>
                <Strong>Command Sender</Strong> (Tauri 2, Rust, React). Sends raw hex commands to
                the tablet over TCP through ADB port forwarding, so the lab can replay the exact
                command from a trace against a real VCI. It reconnects with backoff, runs scripted
                scenarios and reports DTC read success rates, flashes firmware, mirrors the tablet
                screen through scrcpy and exposes a token-protected local API for automation. It
                ships signed auto-updates.
              </p>
              <p>
                <Strong>Serial-to-TCP bridge</Strong> (Kotlin, Android). A prototype that bridges
                TCP to a USB serial VCI with frame-aware transactions, so the same lab tools can
                reach hardware that only speaks serial. It is covered by unit tests but not yet
                validated on production hardware.
              </p>
            </Section>

            <Section number="03" title="Engineering decisions">
              <Subheading>Record the protocol, not just the app</Subheading>
              <p>
                App logs explain what the app thought happened. Many field failures sit between the
                VCI and the ECU, so the trace keeps the raw frames next to the user's actions
                instead of relying on error messages.
              </p>
              <Subheading>Encrypt what is sensitive, redact what is personal</Subheading>
              <p>
                Diagnostic traffic and app logs are encrypted with AES-256, line by line, before
                they reach disk. The UI tracker stays readable for quick triage, but passwords,
                tokens, emails, phone numbers and JWTs are redacted and input fields are never
                recorded.
              </p>
              <Subheading>Never get in the way of a diagnosis</Subheading>
              <p>
                Logging is asynchronous and uploads wait until no vehicle is connected. A technician
                in the middle of a special function should never pay for the tracer.
              </p>
              <Subheading>Make the lab independent of the vehicle</Subheading>
              <p>
                A trace is only useful if someone can act on it. The Command Sender closes the loop:
                find the failing command in the trace, send it again on the bench, confirm the fix.
              </p>
            </Section>

            <Section number="04" title="Impact">
              <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-[10px] tracking-[0.2em] text-gray-500 dark:bg-neutral-900 dark:text-neutral-400">
                    <tr>
                      <th className="px-4 py-3 font-semibold">BEFORE</th>
                      <th className="px-4 py-3 font-semibold">AFTER</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 dark:divide-white/10">
                    {BEFORE_AFTER.map(([before, after]) => (
                      <tr key={before}>
                        <td className="px-4 py-3 align-top">{before}</td>
                        <td className="px-4 py-3 align-top font-medium text-black dark:text-white">
                          {after}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                The bigger change was the workflow. A critical report now arrives with the session
                already uploaded: open it, follow the taps to the failing ECU command, replay it in
                the lab, ship a hotfix. Critical field bugs went from 3–5 days to under 24 hours.
              </p>
            </Section>

            <Section number="05" title="My contributions">
              <BulletList items={CONTRIBUTIONS} />
              <p>
                The AES-256 routine itself lives in the shared protocol library and was written
                mostly by a teammate; I integrated it into the logging pipeline and ported the
                decryptor to Rust for the lab tools.
              </p>
            </Section>

            <Section number="06" title="Takeaway">
              <p>
                <Strong>
                  Observability pays off when it lets someone reproduce the bug, not when it
                  produces more logs.
                </Strong>{" "}
                ECU frames without the user's actions miss the cause; actions without the frames
                miss the mechanism; both without a way to replay them stay a report. The value came
                from joining all three.
              </p>
            </Section>

            <Section number="STACK" title="Technologies">
              <ul className="space-y-1.5">
                {TECH.map((tech) => (
                  <li key={tech.label}>
                    <Strong>{tech.label}:</Strong> {tech.items}
                  </li>
                ))}
              </ul>
            </Section>

            <p className="border-t border-gray-100 pt-8 text-xs italic text-gray-500 dark:border-white/10 dark:text-neutral-400">
              This case study describes the work at a high level. Proprietary implementation
              details, keys, endpoints, customer data, device identifiers and source code are
              intentionally left out.
            </p>
          </div>
        </article>
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
