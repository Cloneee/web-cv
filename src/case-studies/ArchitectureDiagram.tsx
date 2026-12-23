import type { ReactNode } from "react";

const LANES = [
  {
    source: "UI layer",
    stream: "Tracker",
    detail: "Clicks, swipes and 27 screen snapshots. Input fields are never recorded.",
    protection: "REDACTED",
  },
  {
    source: "App services",
    stream: "Logs",
    detail: "Session context, device health, operations with opId, errors.",
    protection: "AES-256",
  },
  {
    source: "VCI stream",
    stream: "Commands",
    detail: "TX/RX frames, CAN and non-CAN, with firmware timestamps.",
    protection: "AES-256",
  },
];

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 12"
      className="w-5 shrink-0 text-gray-400 dark:text-neutral-500 sm:w-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M0 6h22M17 1.5 22 6l-5 4.5" />
    </svg>
  );
}

function ArrowDown({ label, twoWay = false }: { label?: string; twoWay?: boolean }) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-1.5">
      <svg
        viewBox="0 0 12 28"
        className="col-start-2 h-7 text-gray-400 dark:text-neutral-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d={`M6 2v24M1.5 21 6 26l4.5-5${twoWay ? "M1.5 7 6 2l4.5 5" : ""}`} />
      </svg>
      {label ? (
        <span className="text-[11px] leading-tight text-gray-500 dark:text-neutral-400">
          {label}
        </span>
      ) : null}
    </div>
  );
}

function Node({
  title,
  children,
  className = "",
}: {
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-black/15 bg-white px-3 py-3 dark:border-white/15 dark:bg-neutral-950 sm:px-4 ${className}`}
    >
      <p className="text-[13px] font-semibold text-black dark:text-white">{title}</p>
      {children ? (
        <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-neutral-400">
          {children}
        </p>
      ) : null}
    </div>
  );
}

function Zone({ name, place, children }: { name: string; place: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-gray-50 p-4 dark:border-white/10 dark:bg-neutral-900 sm:p-6">
      <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-gray-500 dark:text-neutral-400">
        <span className="text-black dark:text-white">{name}</span> · {place}
      </p>
      {children}
    </div>
  );
}

function LinkBoth() {
  return (
    <svg
      viewBox="0 0 24 12"
      className="w-5 shrink-0 text-gray-400 dark:text-neutral-500 sm:w-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 6h20M7 1.5 2 6l5 4.5M17 1.5 22 6l-5 4.5" />
    </svg>
  );
}

function PathNode({ path, title, children }: { path: string; title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <ArrowDown />
      <div className="flex-1 rounded-xl border border-black/15 bg-white px-3 py-3 dark:border-white/15 dark:bg-neutral-950 sm:px-4">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-gray-500 dark:text-neutral-400">
          {path}
        </p>
        <p className="mt-1 text-[13px] font-semibold text-black dark:text-white">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-neutral-400">
          {children}
        </p>
      </div>
      <ArrowDown />
    </div>
  );
}

export default function ArchitectureDiagram() {
  return (
    <div>
      <Zone name="FIELD TEST" place="REAL VEHICLE">
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <Node title="Vehicle ECU" className="text-center" />
          <LinkBoth />
          <Node title="VCI" className="text-center" />
          <LinkBoth />
          <Node title="Tablet" className="text-center" />
        </div>
        <ArrowDown label="each session is captured" />
        <div className="space-y-3">
          {LANES.map((lane) => (
            <div
              key={lane.stream}
              className="grid grid-cols-[5.25rem_auto_1fr] items-center gap-2 sm:grid-cols-[8.5rem_auto_1fr] sm:gap-3"
            >
              <Node title={lane.source} className="text-center" />
              <ArrowRight />
              <div className="rounded-xl border border-black/15 bg-white px-3 py-3 dark:border-white/15 dark:bg-neutral-950 sm:px-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="text-[13px] font-semibold text-black dark:text-white">
                    {lane.stream}
                  </p>
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-gray-500 dark:text-neutral-400">
                    {lane.protection}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-neutral-400">
                  {lane.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Zone>

      <ArrowDown label="automatic upload over HTTPS" />

      <Zone name="CLOUD" place="SERVER">
        <Node title="Trace storage" className="text-center">
          Sessions found by VIN or device ID
        </Node>
      </Zone>

      <ArrowDown label="bug ticket + session files" />

      <Zone name="LAB" place="REPRODUCE AND HOTFIX">
        <Node title="Logger Utility" className="text-center">
          Trace taps, app events and frames to the failing layer
        </Node>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <PathNode path="APP FLOW" title="Diagnostic app">
            An engineer repeats the tracker's steps on the tablet
          </PathNode>
          <PathNode path="VCI MIDDLEWARE / FIRMWARE" title="Command Sender">
            Replays the exact raw bytes, without the app flow
          </PathNode>
        </div>
        <Node title="VCI" className="text-center">
          Real hardware
        </Node>
        <ArrowDown label="requests and responses" twoWay />
        <Node title="ECU simulation" className="text-center">
          Stands in for the vehicle
        </Node>
        <ArrowDown label="reproduced without the vehicle" />
        <p className="rounded-xl bg-black px-4 py-3 text-center text-[13px] font-semibold text-white dark:bg-white dark:text-black">
          Hotfix released to field tools
        </p>
      </Zone>
    </div>
  );
}
