export type TechTag = {
  name: string;
  iconClass?: string;
  category: "domain" | "language" | "framework";
};

export type MilestoneProject = {
  id: string;
  number: string;
  title: string;
  summary: string;
  stack: string[];
};

export const TECH_TAGS: TechTag[] = [
  { name: "OBD-II", category: "domain" },
  { name: "CAN", category: "domain" },
  { name: "K-Line", category: "domain" },
  { name: "OEM Special Functions", category: "domain" },
  { name: "VCI / BLE / USB", category: "domain" },
  { name: "Encrypted Logging", category: "domain" },
  { name: "TypeScript", iconClass: "devicon-typescript-plain", category: "language" },
  { name: "Java", iconClass: "devicon-java-plain", category: "language" },
  { name: "Kotlin", iconClass: "devicon-kotlin-plain", category: "language" },
  { name: "Rust", iconClass: "devicon-rust-original", category: "language" },
  { name: "Go", iconClass: "devicon-go-plain", category: "language" },
  { name: "Docker", iconClass: "devicon-docker-plain", category: "framework" },
  { name: "React", iconClass: "devicon-react-original", category: "framework" },
  { name: "Ionic", iconClass: "devicon-ionic-original", category: "framework" },
  { name: "Tauri", iconClass: "devicon-tauri-plain", category: "framework" },
  { name: "Next.js", iconClass: "devicon-nextjs-plain", category: "framework" },
  { name: "Node.js", iconClass: "devicon-nodejs-plain", category: "framework" },
  { name: "Express", iconClass: "devicon-express-original", category: "framework" },
  { name: "Angular", iconClass: "devicon-angular-plain", category: "framework" },
  { name: "PostgreSQL", iconClass: "devicon-postgresql-plain", category: "framework" },
  { name: "MariaDB", iconClass: "devicon-mariadb-original", category: "framework" },
  { name: "Redis", iconClass: "devicon-redis-plain", category: "framework" },
  { name: "KMP", iconClass: "devicon-kotlin-plain", category: "framework" },
  { name: "Linux", iconClass: "devicon-linux-plain", category: "framework" },
  { name: "Nginx", iconClass: "devicon-nginx-original", category: "framework" },
  { name: "Grafana", iconClass: "devicon-grafana-plain", category: "framework" },
  { name: "k6", category: "framework" },
  { name: "Networking", category: "framework" },
];

export const MILESTONES: MilestoneProject[] = [
  {
    id: "tablet-diagnostics",
    number: "1.",
    title: "BUILT THE FOUNDATION OF PASSTHRU TABLET DIAGNOSTICS",
    summary:
      "Led the 4-person team and the technical architecture of the diagnostic core of the Android scan-tool tablet: VCI transport, session control and reconnects that hold up in real workshops.",
    stack: ["Ionic", "Angular", "Java", "TypeScript", "OBD-II", "CAN", "K-Line", "OEM Special Functions", "VCI / BLE / USB"],
  },
  {
    id: "virtual-tool",
    number: "2.",
    title: "SOLE ENGINEER ON THE PASSTHRU VIRTUAL TOOL",
    summary:
      "As the only engineer, took the Virtual Tool from the BA's requirements to a live product: device and web clients, encrypted API and backend; patent application in progress.",
    stack: ["Ionic", "Angular", "Express", "MariaDB", "Docker"],
  },
  {
    id: "sdk-modernization",
    number: "3.",
    title: "CONTRIBUTED TO PASSTHRU SDK ARCHITECTURE MODERNIZATION",
    summary:
      "Moved legacy SDK flows to Kotlin with cleaner module boundaries, ready for Kotlin Multiplatform and new hardware generations.",
    stack: ["Kotlin", "KMP", "OBD-II", "CAN"],
  },
  {
    id: "internal-tools",
    number: "4.",
    title: "BUILT FIELD LOGGING, TRACING AND LAB TOOLING",
    summary:
      "Built the logging and tracing system and the lab tools QA, support and firmware use to reproduce field bugs, cutting critical fixes from 3–5 days to under 24 hours.",
    stack: ["Tauri", "Rust", "React", "TypeScript", "Kotlin", "Encrypted Logging"],
  },
  {
    id: "system-admin-infrastructure",
    number: "5.",
    title: "OPERATED COMPANY LOCAL SERVER AND NETWORK INFRASTRUCTURE",
    summary:
      "Ran the office Linux servers and network that the team's tools and environments depend on.",
    stack: ["Linux", "Docker", "Nginx", "Grafana", "Networking"],
  },
  {
    id: "kie-performance",
    number: "6.",
    title: "MADE A REAL-TIME WEB PRODUCT UP TO 15X FASTER",
    summary:
      "At Kie.IO, stress-tested the servers with k6, found that each submission ran its own database insert, and queued submissions in Redis to save them in one batch.",
    stack: ["Go", "Node.js", "Next.js", "React", "PostgreSQL", "Redis", "k6", "Grafana"],
  },
];
