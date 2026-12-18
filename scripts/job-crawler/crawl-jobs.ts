import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { CV } from "../../src/data/cv.ts";
import { writeHtmlReport } from "./render-html.ts";

const { values: args } = parseArgs({
  options: {
    days: { type: "string", default: "7" },
    pages: { type: "string", default: "3" },
    "max-details": { type: "string", default: "150" },
    "min-score": { type: "string", default: "8" },
    delay: { type: "string", default: "2500" },
    locations: { type: "string", default: "Vietnam,Singapore" },
  },
});

const DAYS = Number(args.days);
const PAGES = Number(args.pages);
const MAX_DETAILS = Number(args["max-details"]);
const MIN_SCORE = Number(args["min-score"]);
const DELAY_MS = Number(args.delay);
const LOCATIONS = args.locations.split(",").map((l) => l.trim());

const OUT_DIR = join(import.meta.dirname, "out");
const CACHE_DIR = join(OUT_DIR, "cache");

const QUERIES = [
  "full stack engineer",
  "fullstack developer typescript",
  "frontend engineer angular",
  "frontend engineer react",
  "node.js engineer",
  "software engineer typescript",
  "automotive software engineer",
  "kotlin multiplatform",
  "rust engineer",
];

// Titles that pass the cheap pre-filter before spending a detail request.
const TITLE_INCLUDE =
  /full[\s-]?stack|front[\s-]?end|back[\s-]?end|software|web|node|typescript|javascript|react|angular|kotlin|rust|golang|\bgo\b|mobile|android|automotive|embedded|platform|product engineer|developer|engineer/i;
const TITLE_EXCLUDE =
  /intern|fresher|graduate|trainee|\bjunior\b|\bjr\b|director|head of|vp\b|manager|sales|recruit|teacher|tutor|qa\b|tester|data (scientist|analyst)|\.net|c#|php|salesforce|sap\b|ios\b|unity|game/i;

// LinkedIn f_E experience levels: 2 entry, 3 associate, 4 mid-senior.
const EXPERIENCE_LEVELS = "3,4";
const MY_YEARS = new Date().getFullYear() - 2022;

const CORE_WEIGHTS: Record<string, number> = {
  typescript: 4,
  angular: 4,
  react: 3,
  "node.js": 3,
  nodejs: 3,
  ionic: 3,
  "kotlin multiplatform": 4,
  kotlin: 3,
  rust: 3,
  tauri: 3,
  automotive: 5,
  "obd-ii": 5,
  obd: 4,
  "can bus": 5,
  "k-line": 5,
  diagnostic: 3,
  "full stack": 3,
  fullstack: 3,
  "next.js": 2,
  golang: 2,
  postgresql: 2,
  redis: 2,
  docker: 1,
  bluetooth: 2,
  ble: 2,
  iot: 2,
  "ci/cd": 1,
  grafana: 1,
};

const PENALTIES: [RegExp, number][] = [
  [/\b(java|spring boot)\b(?![\s-]?script)/i, -1],
  [/\.net\b|\bc#/i, -3],
  [/\bphp\b|laravel/i, -2],
  [/\b(swift|swiftui)\b/i, -2],
  [
    /must (be|have) .{0,30}(japanese|chinese|mandarin|korean)|(japanese|mandarin|korean) (is )?(required|fluent|n[12])/i,
    -6,
  ],
  [/singapore (citizen|pr)s? only|only (singaporean|citizens)/i, -10],
];

// Plain English words in the CV skill list ("CAN", "Go") that would match almost every description.
const AMBIGUOUS_TERMS = new Set(["can", "go"]);

const SKILL_TERMS = CV.skills
  .flatMap((s) => s.items.split(","))
  .map((t) => t.trim().toLowerCase())
  .filter((t) => !AMBIGUOUS_TERMS.has(t) && !(t in CORE_WEIGHTS));

type JobCard = {
  id: string;
  title: string;
  company: string;
  location: string;
  postedAt: string;
  url: string;
  query: string;
  region: string;
};

type JobDetail = {
  description: string;
  seniority?: string;
  employmentType?: string;
  applicants?: string;
};

type ScoredJob = JobCard &
  Omit<JobDetail, "description"> & { score: number; matched: string[]; minYears?: number };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const jitter = () => DELAY_MS + Math.random() * DELAY_MS;

const decode = (s: string) =>
  s
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|ul|h\d)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();

const pick = (html: string, re: RegExp) => {
  const m = html.match(re);
  return m ? decode(m[1]) : "";
};

async function fetchHtml(url: string): Promise<string | null> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
        "accept-language": "en-US,en;q=0.9",
      },
    });
    const blocked = res.status === 429 || res.status === 999 || res.url.includes("authwall");
    if (res.ok && !blocked) return res.text();
    if (res.status === 400 || res.status === 404) return null;
    const wait = 15_000 * 2 ** attempt;
    console.warn(`  ${res.status} on ${url.slice(0, 90)}… backing off ${wait / 1000}s`);
    await sleep(wait);
  }
  return null;
}

function parseCards(html: string, query: string, region: string): JobCard[] {
  return html
    .split(/<li>/)
    .slice(1)
    .map((chunk) => ({
      id: pick(chunk, /urn:li:jobPosting:(\d+)/),
      title: pick(chunk, /base-search-card__title">([\s\S]*?)<\/h3>/),
      company: pick(chunk, /base-search-card__subtitle">([\s\S]*?)<\/h4>/),
      location: pick(chunk, /job-search-card__location">([\s\S]*?)<\/span>/),
      postedAt: pick(chunk, /<time[^>]*datetime="([^"]+)"/),
      url: "",
      query,
      region,
    }))
    .filter((c) => c.id)
    .map((c) => ({ ...c, url: `https://www.linkedin.com/jobs/view/${c.id}` }));
}

function parseDetail(html: string): JobDetail {
  const criteria = new Map<string, string>();
  for (const m of html.matchAll(
    /description__job-criteria-subheader">([\s\S]*?)<\/h3>[\s\S]*?description__job-criteria-text[^>]*>([\s\S]*?)<\/span>/g,
  )) {
    criteria.set(decode(m[1]).toLowerCase(), decode(m[2]));
  }
  return {
    description: pick(html, /show-more-less-html__markup[^>]*>([\s\S]*?)<\/div>/),
    seniority: criteria.get("seniority level"),
    employmentType: criteria.get("employment type"),
    applicants: pick(html, /num-applicants__caption[^>]*>([\s\S]*?)<\//) || undefined,
  };
}

async function getDetail(id: string): Promise<JobDetail | null> {
  const cacheFile = join(CACHE_DIR, `${id}.json`);
  try {
    return JSON.parse(await readFile(cacheFile, "utf8"));
  } catch {}
  await sleep(jitter());
  const html = await fetchHtml(`https://www.linkedin.com/jobs-guest/jobs/api/jobPosting/${id}`);
  if (!html) return null;
  const detail = parseDetail(html);
  await writeFile(cacheFile, JSON.stringify(detail));
  return detail;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const termRe = (t: string) => new RegExp(`(^|[^a-z0-9])${escapeRe(t)}(?![a-z0-9])`, "i");

function score(card: JobCard, detail: JobDetail): ScoredJob {
  const text = `${card.title}\n${detail.description}`;
  const matched: string[] = [];
  let total = 0;

  for (const [term, weight] of Object.entries(CORE_WEIGHTS)) {
    if (termRe(term).test(text)) {
      total += weight;
      matched.push(term);
    }
  }
  for (const term of SKILL_TERMS) {
    if (termRe(term).test(text)) {
      total += 1;
      matched.push(term);
    }
  }
  for (const [re, weight] of PENALTIES) {
    if (re.test(text)) total += weight;
  }

  const years = [
    ...detail.description.matchAll(/(\d{1,2})\s*\+?\s*(?:-\s*\d+\s*)?(?:years?|yrs)/gi),
  ]
    .map((m) => Number(m[1]))
    .filter((n) => n > 0 && n < 20);
  const minYears = years.length ? Math.min(...years) : undefined;
  if (minYears !== undefined && minYears > MY_YEARS + 2) total -= 2 * (minYears - MY_YEARS - 2);

  if (/full[\s-]?stack/i.test(card.title)) total += 3;
  if (/principal|staff|architect/i.test(card.title)) total -= 3;

  const { description: _, ...meta } = detail;
  return { ...card, ...meta, score: total, matched, minYears };
}

const csvCell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

async function main() {
  await mkdir(CACHE_DIR, { recursive: true });

  const cards = new Map<string, JobCard>();
  for (const location of LOCATIONS) {
    for (const query of QUERIES) {
      for (let page = 0; page < PAGES; page++) {
        const params = new URLSearchParams({
          keywords: query,
          location,
          f_TPR: `r${DAYS * 86_400}`,
          f_E: EXPERIENCE_LEVELS,
          sortBy: "DD",
          start: String(page * 10),
        });
        await sleep(jitter());
        const html = await fetchHtml(
          `https://www.linkedin.com/jobs-guest/jobs/api/seeMoreJobPostings/search?${params}`,
        );
        const found = html ? parseCards(html, query, location) : [];
        const fresh = found.filter((c) => !cards.has(c.id));
        fresh.forEach((c) => cards.set(c.id, c));
        console.log(
          `[${location}] "${query}" p${page}: ${found.length} cards, ${fresh.length} new`,
        );
        if (found.length < 10) break;
      }
    }
  }

  const titleScore = (c: JobCard) =>
    Object.entries(CORE_WEIGHTS).reduce(
      (sum, [t, w]) => sum + (termRe(t).test(c.title) ? w : 0),
      0,
    );
  const candidates = [...cards.values()]
    .filter((c) => TITLE_INCLUDE.test(c.title) && !TITLE_EXCLUDE.test(c.title))
    .sort((a, b) => titleScore(b) - titleScore(a))
    .slice(0, MAX_DETAILS);
  console.log(
    `\n${cards.size} unique jobs, ${candidates.length} pass the title filter. Fetching details…`,
  );

  const scored: ScoredJob[] = [];
  for (const [i, card] of candidates.entries()) {
    const detail = await getDetail(card.id);
    if (!detail) continue;
    const job = score(card, detail);
    scored.push(job);
    console.log(
      `  ${i + 1}/${candidates.length} ${job.score.toString().padStart(3)}  ${card.title} · ${card.company}`,
    );
  }

  const matches = scored.filter((j) => j.score >= MIN_SCORE).sort((a, b) => b.score - a.score);
  const stamp = new Date().toISOString().slice(0, 10);

  await writeFile(join(OUT_DIR, `jobs-${stamp}.json`), JSON.stringify(matches, null, 2));

  const columns = [
    "score",
    "title",
    "company",
    "location",
    "postedAt",
    "seniority",
    "applicants",
    "minYears",
    "matched",
    "url",
  ] as const;
  const csv = [
    columns.join(","),
    ...matches.map((j) =>
      columns.map((c) => csvCell(c === "matched" ? j.matched.join(" ") : j[c])).join(","),
    ),
  ].join("\n");
  await writeFile(join(OUT_DIR, `jobs-${stamp}.csv`), csv);

  const md = [
    `# Jobs matching ${CV.name} · ${stamp}`,
    "",
    `${matches.length} of ${scored.length} scored jobs at score ≥ ${MIN_SCORE} · ${LOCATIONS.join(", ")} · last ${DAYS} days`,
    "",
    "| Score | Title | Company | Location | Posted | Matched |",
    "| ---: | --- | --- | --- | --- | --- |",
    ...matches.map(
      (j) =>
        `| ${j.score} | [${j.title.replace(/\|/g, "/")}](${j.url}) | ${j.company} | ${j.location} | ${j.postedAt} | ${j.matched.slice(0, 8).join(", ")} |`,
    ),
  ].join("\n");
  await writeFile(join(OUT_DIR, `jobs-${stamp}.md`), md);

  await writeHtmlReport(join(OUT_DIR, `jobs-${stamp}.json`));

  console.log(`\n${matches.length} matches written to ${OUT_DIR}/jobs-${stamp}.{json,csv,md,html}`);
}

await main();
