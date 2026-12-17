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
  phone: "+84 907 579 269 (Zalo)",
  linkedin: "https://www.linkedin.com/in/huy-nguy%E1%BB%85n-thanh-7a32b3212/",
  website: "https://cv.nguyenthanhhuy.io.vn",

  summary:
    "Full stack engineer building vehicle diagnostic software at Innova Electronics, from raw CAN and K-Line frames up to the Android tablet app, Kotlin Multiplatform SDK, desktop tooling and backend services. Built the Passthru Virtual Tool from scratch; patent application in progress.",

  experience: [
    {
      company: "Innova Electronics Corp.",
      title: "Full Stack Engineer",
      location: "Ho Chi Minh City, Vietnam",
      period: "Jan 2024 – Present",
      summary:
        "Diagnostic software for Innova's SDS50, SDS70, SDS100 and 7111 series scan tools.",
      highlights: [
        "Built the Passthru Virtual Tool from scratch and led the 4-person team that delivered it: on-device and web clients, secure authentication and backend services. Used by automotive customers; patent application in progress with me as inventor.",
        "Developed the Android tablet diagnostic app (Ionic, Angular) and its protocol library: OBD-II and OEM scans, DTC read and erase, live data and OEM special functions across 85+ vehicle makes, passenger cars and trucks.",
        "Designed the VCI communication layer over USB and BLE: session control, error handling and reconnect strategy for unreliable workshop conditions.",
        "Contributed to the SDK modernization in Kotlin and Kotlin Multiplatform, with cleaner module boundaries for multiple hardware generations.",
        "Built a cross-platform desktop tool (Tauri, Rust, React) for encrypted log decryption, file integrity checks and ADB device access, with automated versioning and release notes.",
        "Added structured device logging with per-operation tracing, so field bugs can be traced from the user's tap down to the raw CAN and K-Line frames.",
        "Administered the office Linux servers and network (Docker, Nginx).",
      ],
    },
    {
      company: "Kie.IO (GoWare Technology JSC)",
      title: "Full Stack Developer",
      location: "Ho Chi Minh City, Vietnam",
      period: "Sep 2022 – Sep 2023",
      highlights: [
        "Solved a high-volume real-time request problem by configuring Apache and WebSockets, optimizing queries and adding caching.",
        "Ran load and stress tests on the servers (k6, Grafana) and played a key role in scaling the product and automating its tests.",
        "Built new production features and APIs and maintained existing ones across React, Next.js and WordPress front ends and Go and Node.js back ends.",
        "Cleaned up and optimized the PostgreSQL database, and wrote crawlers that gathered data from many sources for product insights.",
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
      items: "Angular, Ionic, React, Next.js, Node.js, Express, Kotlin Multiplatform, Tauri",
    },
    {
      label: "Data and infra",
      items: "PostgreSQL, MariaDB, MongoDB, Redis, InfluxDB, SQLite, Docker, Nginx, Linux, k6, Grafana",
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
