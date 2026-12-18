export type CvJob = {
  company: string;
  title: string;
  location: string;
  period: string;
  summary?: string;
  highlights: string[];
};

export const CV = {
  name: "Nguyen Thanh Huy",
  headline: "Full Stack Engineer · Automotive Diagnostics",
  location: "Ho Chi Minh City, Vietnam",
  workPreference: "Open to remote, hybrid or relocation · Vietnam, EU, US, Singapore",
  email: "contact@nguyenthanhhuy.io.vn",
  contactNote: "Please email first; phone and Zalo shared on request",
  linkedin: "https://www.linkedin.com/in/huy-nguy%E1%BB%85n-thanh-7a32b3212/",
  website: "https://cv.nguyenthanhhuy.io.vn",

  summary:
    "Full stack engineer at the Vietnam subsidiary of a US automotive diagnostics company, working from raw CAN and K-Line frames to the Android app, SDK, lab tooling and backend. Designed the field tracing system that cut critical bug fixes from 3–5 days to under 24 hours; sole engineer on the Passthru Virtual Tool (patent application in progress).",

  experience: [
    {
      company: "Innova Electronics Corp.",
      title: "Full Stack Engineer",
      location: "Ho Chi Minh City, Vietnam",
      period: "Jan 2024 – Present",
      summary:
        "Vietnam subsidiary of a US scan tool maker based in California. Diagnostic software for its SDS50, SDS70, SDS100 and 7111 series scan tools.",
      highlights: [
        "Sole engineer on the Passthru Virtual Tool: took the business analyst's requirements from paper to a live product, building on-device and web clients, an encrypted API and backend services from scratch. Used by automotive customers; patent application in progress with me as inventor.",
        "Led the 4-person team building the Android tablet diagnostic app (Ionic, Angular) and its protocol library: OBD-II and OEM scans, DTCs, live data and special functions across 85+ makes; reviewed the team's merge requests.",
        "Designed the field logging and tracing system from scratch: every raw CAN and K-Line frame exchanged with the ECU, every screen and tap, and every app event is captured, AES-256 encrypted and uploaded automatically from tools in the field.",
        "Cut critical field-bug turnaround from 3–5 days to under 24 hours: trace a failure from the user's taps to the exact ECU command, reproduce it in the lab and ship a hotfix.",
        "Built the lab tooling used by QA, support and firmware to reproduce field bugs without the customer's vehicle: a log decryptor, a command sender that drives the scan tool over ADB and TCP, and a serial-to-TCP bridge to the VCI (Tauri, Rust, React, Kotlin).",
        "Designed the VCI communication layer over USB and BLE (session control, error handling, reconnects) and contributed to the Kotlin Multiplatform SDK. Wrote 230+ of the protocol library's 640 unit and integration tests.",
        "Wrote the threat model for the Virtual Tool API and built its controls: AES-256-GCM payload encryption, replay protection, Redis-backed rate limits, daily quotas and row caps, failing closed when the replay store is down.",
        "Built CI/CD and releases: multi-arch Docker builds with Kaniko, release-candidate promotion without rebuilding, signed auto-updates for the command sender; office Linux servers and Grafana and Loki observability.",
      ],
    },
    {
      company: "Kie.IO (GoWare Technology JSC)",
      title: "Full Stack Developer",
      location: "Ho Chi Minh City, Vietnam",
      period: "Sep 2022 – Sep 2023",
      highlights: [
        "Handled high-volume real-time requests by tuning Apache and WebSockets, optimizing queries and caching.",
        "Stress-tested the servers with k6, found that each submission ran its own database insert, and queued submissions in Redis to save them in one batch, making the feature up to 3x faster.",
        "Built and maintained features and APIs across React, Next.js, WordPress, Go and Node.js; optimized the PostgreSQL database and wrote data crawlers.",
      ],
    },
  ] satisfies CvJob[],

  skills: [
    {
      label: "Automotive",
      items: "OBD-II, CAN, K-Line, OEM special functions, DTC and live data, VCI over USB and BLE",
    },
    { label: "Languages", items: "TypeScript, JavaScript, Kotlin, Java, Rust, Go" },
    {
      label: "Frameworks",
      items: "Angular, Ionic, React, Next.js, Node.js, Express, Kotlin Multiplatform, Tauri, Vitest, Karma",
    },
    {
      label: "Data and infra",
      items: "PostgreSQL, MariaDB, MongoDB, Redis, InfluxDB, SQLite, Docker, Nginx, Linux, Grafana, Loki",
    },
  ],

  education: [
    {
      school: "Ton Duc Thang University",
      degree: "Engineer's Degree, Information Technology",
      period: "2018 – 2023",
      note: "Technical leader of ITZone Club (2019 – 2021)",
    },
  ],

  certifications: ["AWS Certified Solutions Architect – Associate (SAA-C03), in progress"],

  languages: [
    "Vietnamese: native",
    "English: professional working proficiency (TOEIC 900)",
  ],
};
