export type CvHighlight = string | { label: string; text: string };

export type CvJob = {
  company: string;
  title: string;
  location: string;
  period: string;
  summary?: string;
  highlights: CvHighlight[];
};

export const CV = {
  name: "Nguyen Thanh Huy",
  headline: "Software Engineer · Systems & Integration",
  location: "Ho Chi Minh City, Vietnam",
  workPreference: "Open to remote, hybrid or relocation · Vietnam, EU, US, Singapore",
  email: "contact@nguyenthanhhuy.io.vn",
  contactNote: "Please email first; phone and Zalo shared on request",
  linkedin: "https://www.linkedin.com/in/huy-nguy%E1%BB%85n-thanh-7a32b3212/",
  website: "https://cv.nguyenthanhhuy.io.vn",

  summary:
    "Software engineer specializing in automotive diagnostics and cross-platform systems, with experience spanning device communication, Android applications, SDKs, backend services and developer tooling. Built production systems from the ground up, including a secure automotive diagnostics platform and field tracing infrastructure that reduced critical bug turnaround from 3–5 days to under 24 hours. Experienced in technical leadership, protocol integration, security engineering and CI/CD across complex hardware-software environments.",

  experience: [
    {
      company: "Innova Electronics Corp.",
      title: "Full Stack Engineer",
      location: "Ho Chi Minh City, Vietnam",
      period: "Jan 2024 – Present",
      summary: "US-based automotive diagnostics company headquartered in California",
      highlights: [
        {
          label: "Product ownership",
          text: "Sole engineer behind the Passthru Virtual Tool, taking business requirements from concept to a production product with on-device and web clients, encrypted APIs and backend services. Used by automotive customers; named inventor on a patent application in progress.",
        },
        {
          label: "Technical leadership",
          text: "Led a 4-person team and the technical architecture of Android diagnostic applications and protocol libraries for 85+ vehicle makes. Reviewed merge requests and drove engineering quality.",
        },
        {
          label: "Diagnostics infrastructure",
          text: "Designed a field tracing system capturing raw CAN/K-Line frames, application events and user interactions, with AES-256 encryption and automated uploads from 1,000+ field devices. Reduced critical field-bug turnaround from 3–5 days to under 24 hours.",
        },
        {
          label: "Developer tooling",
          text: "Built lab tools for QA, support and firmware teams, including a log decryptor, ADB/TCP command sender and serial-to-TCP VCI bridge (Tauri, Rust, React, Kotlin).",
        },
        {
          label: "Device integration & testing",
          text: "Designed VCI communication over USB/BLE, contributed to the Kotlin Multiplatform SDK, and authored 230+ (~36%) of the protocol library's 640 unit and integration tests.",
        },
        {
          label: "Security engineering",
          text: "Authored the Virtual Tool API threat model and implemented AES-256-GCM payload encryption, replay protection, Redis-backed rate limits, daily quotas and fail-closed replay validation.",
        },
        {
          label: "Platform & delivery",
          text: "Built CI/CD pipelines with multi-architecture Docker builds using Kaniko, release-candidate promotion without rebuilding, signed auto-updates and Grafana/Loki observability.",
        },
      ],
    },
    {
      company: "Kie.IO (GoWare Technology JSC)",
      title: "Full Stack Developer",
      location: "Ho Chi Minh City, Vietnam",
      period: "Sep 2022 – Sep 2023",
      highlights: [
        "Improved high-volume real-time request handling through Apache, WebSockets, query optimization and caching.",
        "Identified database I/O bottlenecks using k6 stress testing and introduced Redis-based batch processing, improving feature performance by up to 15x.",
        "Developed and maintained full-stack features and APIs using React, Next.js, Go and Node.js; optimized PostgreSQL and built data crawlers.",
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
      degree: "Engineering Degree in Information Technology",
      period: "2018 – 2023",
      note: "Technical leader of ITZone Club (2019 – 2021)",
    },
  ],

  certifications: ["AWS Certified Solutions Architect – Associate (SAA-C03) | In Progress"],

  languages: [
    "Vietnamese: native",
    "English: professional working proficiency (TOEIC 900)",
  ],
};
