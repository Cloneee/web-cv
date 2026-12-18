import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  postedAt: string;
  url: string;
  region?: string;
  seniority?: string;
  employmentType?: string;
  applicants?: string;
  score: number;
  matched: string[];
  minYears?: number;
};

async function loadDescription(cacheDir: string, id: string) {
  try {
    return JSON.parse(await readFile(join(cacheDir, `${id}.json`), "utf8")).description ?? "";
  } catch {
    return "";
  }
}

export async function writeHtmlReport(jsonPath: string) {
  const jobs: Job[] = JSON.parse(await readFile(jsonPath, "utf8"));
  const cacheDir = join(dirname(jsonPath), "cache");
  const rows = await Promise.all(
    jobs.map(async (j) => ({
      ...j,
      region: j.region ?? (/singapore/i.test(j.location) ? "Singapore" : "Vietnam"),
      description: await loadDescription(cacheDir, j.id),
    })),
  );
  const stamp = basename(jsonPath).replace(/^jobs-|\.json$/g, "");
  // Escape "<" so a description containing "</script>" cannot break out of the data block.
  const data = JSON.stringify(rows).replace(/</g, "\\u003c");
  const htmlPath = jsonPath.replace(/\.json$/, ".html");
  await writeFile(
    htmlPath,
    TEMPLATE.replaceAll("__STAMP__", stamp).replace("__DATA__", () => data),
  );
  return htmlPath;
}

const TEMPLATE = /* html */ `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Job matches · __STAMP__</title>
<style>
  :root {
    --bg: #f6f7f9; --card: #fff; --text: #16181d; --muted: #646b78; --line: #e3e6eb;
    --accent: #2457d6; --accent-soft: #e8eefc; --good: #1a7f4b; --mid: #a86b00; --low: #8a8f99;
    color-scheme: light dark;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #111317; --card: #1a1d23; --text: #e8eaee; --muted: #9aa1ad; --line: #2a2e36;
      --accent: #7ea2ff; --accent-soft: #232c45; --good: #4cc38a; --mid: #e0a53a; --low: #6b717c;
    }
  }
  * { box-sizing: border-box; }
  body { margin: 0; font: 14px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; background: var(--bg); color: var(--text); }
  header { position: sticky; top: 0; z-index: 1; background: var(--bg); border-bottom: 1px solid var(--line); padding: 16px 24px 12px; }
  h1 { margin: 0 0 2px; font-size: 18px; }
  .summary { color: var(--muted); font-size: 13px; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; margin-top: 12px; }
  .controls label { display: flex; gap: 6px; align-items: center; color: var(--muted); font-size: 13px; }
  input[type=search], select { font: inherit; padding: 6px 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--card); color: var(--text); }
  input[type=search] { width: 260px; }
  .seg { display: inline-flex; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
  .seg button { font: inherit; border: 0; padding: 6px 12px; background: var(--card); color: var(--text); cursor: pointer; }
  .seg button + button { border-left: 1px solid var(--line); }
  .seg button[aria-pressed=true] { background: var(--accent-soft); color: var(--accent); font-weight: 600; }
  main { max-width: 1100px; margin: 0 auto; padding: 16px 24px 48px; display: grid; gap: 8px; }
  .job { background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 12px 14px; display: grid; grid-template-columns: 48px 1fr auto; gap: 4px 14px; }
  .job.applied { border-left: 3px solid var(--good); }
  .job.saved { border-left: 3px solid var(--accent); }
  .job.dismissed { opacity: .45; }
  .score { grid-row: span 3; align-self: start; text-align: center; font-weight: 700; font-size: 18px; border-radius: 6px; padding: 6px 0; font-variant-numeric: tabular-nums; }
  .score.hi { color: var(--good); background: color-mix(in srgb, var(--good) 12%, transparent); }
  .score.md { color: var(--mid); background: color-mix(in srgb, var(--mid) 12%, transparent); }
  .score.lo { color: var(--low); background: color-mix(in srgb, var(--low) 12%, transparent); }
  .title { font-weight: 600; font-size: 15px; color: var(--text); text-decoration: none; }
  .title:hover { color: var(--accent); text-decoration: underline; }
  .meta { color: var(--muted); font-size: 13px; grid-column: 2; }
  .meta span + span::before { content: " · "; }
  .tags { grid-column: 2; display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
  .tag { font-size: 12px; padding: 1px 8px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); }
  .actions { grid-row: 1 / span 3; grid-column: 3; display: flex; flex-direction: column; gap: 4px; }
  .actions button { font: inherit; font-size: 12px; padding: 4px 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--card); color: var(--text); cursor: pointer; white-space: nowrap; }
  .actions button[aria-pressed=true] { background: var(--accent-soft); color: var(--accent); border-color: transparent; }
  details { grid-column: 2 / span 2; margin-top: 4px; }
  summary { cursor: pointer; color: var(--accent); font-size: 13px; }
  .desc { white-space: pre-line; color: var(--text); font-size: 13px; max-height: 420px; overflow: auto; padding: 8px 0 0; }
  mark { background: color-mix(in srgb, var(--mid) 30%, transparent); color: inherit; border-radius: 2px; }
  .empty { text-align: center; color: var(--muted); padding: 48px; }
</style>
</head>
<body>
<header>
  <h1>Job matches · __STAMP__</h1>
  <div class="summary" id="summary"></div>
  <div class="controls">
    <input type="search" id="q" placeholder="Search title, company, description…">
    <div class="seg" id="region">
      <button data-v="" aria-pressed="true">All</button>
      <button data-v="Vietnam">Vietnam</button>
      <button data-v="Singapore">Singapore</button>
    </div>
    <label>Min score <input type="range" id="min" min="0" max="40" value="0"><b id="minv">0</b></label>
    <label>Seniority <select id="seniority"><option value="">Any</option></select></label>
    <label>Sort <select id="sort">
      <option value="score">Score</option>
      <option value="date">Newest</option>
      <option value="company">Company</option>
    </select></label>
    <label>Show <select id="status">
      <option value="active">Not dismissed</option>
      <option value="saved">Saved</option>
      <option value="applied">Applied</option>
      <option value="all">Everything</option>
    </select></label>
  </div>
</header>
<main id="list"></main>
<script id="data" type="application/json">__DATA__</script>
<script>
  const jobs = JSON.parse(document.getElementById("data").textContent);
  const STORE = "job-crawler-status";
  const status = JSON.parse(localStorage.getItem(STORE) || "{}");
  const state = { q: "", region: "", min: 0, seniority: "", sort: "score", status: "active" };
  const $ = (id) => document.getElementById(id);

  const seniorities = [...new Set(jobs.map((j) => j.seniority).filter(Boolean))].sort();
  for (const s of seniorities) $("seniority").append(new Option(s, s));
  $("min").max = Math.max(40, ...jobs.map((j) => j.score));

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter((c) => c != null && c !== false));
    return node;
  };

  function highlight(text, q) {
    const frag = document.createDocumentFragment();
    if (!q) return frag.append(text), frag;
    const lower = text.toLowerCase();
    let i = 0, hit;
    while ((hit = lower.indexOf(q, i)) !== -1) {
      frag.append(text.slice(i, hit), el("mark", { textContent: text.slice(hit, hit + q.length) }));
      i = hit + q.length;
    }
    frag.append(text.slice(i));
    return frag;
  }

  function toggle(id, key) {
    const cur = status[id] || {};
    cur[key] = !cur[key];
    if (key === "dismissed" && cur.dismissed) cur.saved = false;
    status[id] = cur;
    localStorage.setItem(STORE, JSON.stringify(status));
    render();
  }

  function card(j) {
    const s = status[j.id] || {};
    const q = state.q;
    const action = (label, key) =>
      el("button", { textContent: label, ariaPressed: String(!!s[key]), onclick: () => toggle(j.id, key) });
    const cls = j.score >= 20 ? "hi" : j.score >= 12 ? "md" : "lo";
    return el("article", { className: ["job", s.applied && "applied", s.saved && "saved", s.dismissed && "dismissed"].filter(Boolean).join(" ") },
      el("div", { className: "score " + cls, textContent: j.score, title: "Match score" }),
      el("a", { className: "title", href: j.url, target: "_blank", rel: "noopener" }, highlight(j.title, q)),
      el("div", { className: "actions" }, action("Save", "saved"), action("Applied", "applied"), action("Dismiss", "dismissed")),
      el("div", { className: "meta" },
        el("span", {}, highlight(j.company, q)),
        el("span", { textContent: j.location }),
        el("span", { textContent: "posted " + j.postedAt }),
        j.seniority && el("span", { textContent: j.seniority }),
        j.minYears != null && el("span", { textContent: j.minYears + "+ yrs" }),
        j.applicants && el("span", { textContent: j.applicants })),
      el("div", { className: "tags" }, ...j.matched.map((m) => el("span", { className: "tag", textContent: m }))),
      j.description && el("details", { open: !!q && j.description.toLowerCase().includes(q) },
        el("summary", { textContent: "Description" }),
        el("div", { className: "desc" }, highlight(j.description, q))));
  }

  function render() {
    const q = state.q;
    const list = jobs
      .filter((j) => !state.region || j.region === state.region)
      .filter((j) => j.score >= state.min)
      .filter((j) => !state.seniority || j.seniority === state.seniority)
      .filter((j) => {
        const s = status[j.id] || {};
        return state.status === "all" || (state.status === "active" ? !s.dismissed : s[state.status]);
      })
      .filter((j) => !q || [j.title, j.company, j.location, j.description].join("\\n").toLowerCase().includes(q))
      .sort({
        score: (a, b) => b.score - a.score,
        date: (a, b) => b.postedAt.localeCompare(a.postedAt) || b.score - a.score,
        company: (a, b) => a.company.localeCompare(b.company),
      }[state.sort]);

    const count = (r) => jobs.filter((j) => j.region === r).length;
    const applied = Object.values(status).filter((s) => s.applied).length;
    $("summary").textContent =
      \`Showing \${list.length} of \${jobs.length} jobs · Vietnam \${count("Vietnam")} · Singapore \${count("Singapore")} · \${applied} applied\`;
    $("list").replaceChildren(...(list.length ? list.map(card) : [el("div", { className: "empty", textContent: "No jobs match these filters." })]));
  }

  $("q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("min").addEventListener("input", (e) => { state.min = +e.target.value; $("minv").textContent = e.target.value; render(); });
  $("seniority").addEventListener("change", (e) => { state.seniority = e.target.value; render(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("status").addEventListener("change", (e) => { state.status = e.target.value; render(); });
  $("region").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    state.region = btn.dataset.v;
    for (const b of $("region").children) b.ariaPressed = String(b === btn);
    render();
  });
  render();
</script>
</body>
</html>
`;

async function latestJson(outDir: string) {
  const files = (await readdir(outDir)).filter((f) => /^jobs-.*\.json$/.test(f)).sort();
  if (!files.length) throw new Error(`No jobs-*.json in ${outDir}; run crawl-jobs.ts first`);
  return join(outDir, files.at(-1)!);
}

if (process.argv[1] === import.meta.filename) {
  const jsonPath = process.argv[2] ?? (await latestJson(join(import.meta.dirname, "out")));
  console.log(`Wrote ${await writeHtmlReport(jsonPath)}`);
}
