import { CV, type CvHighlight } from "./cv.ts";

const formatHighlight = (item: CvHighlight) =>
  typeof item === "string" ? item : `**${item.label}:** ${item.text}`;

export function renderCvMarkdown(): string {
  const lines = [
    `# ${CV.name}`,
    "",
    `**${CV.headline}**`,
    "",
    `- Location: ${CV.location}`,
    `- Work: ${CV.workPreference}`,
    `- Email: ${CV.email}`,
    `- Contact: ${CV.contactNote}`,
    `- LinkedIn: ${CV.linkedin}`,
    `- Website: ${CV.website}`,
    "",
    "## Summary",
    "",
    CV.summary,
    "",
    "## Experience",
    "",
  ];

  for (const job of CV.experience) {
    lines.push(`### ${job.title}, ${job.company}`, "", `${job.period} · ${job.location}`, "");
    if (job.summary) {
      lines.push(job.summary, "");
    }
    lines.push(...job.highlights.map((item) => `- ${formatHighlight(item)}`), "");
  }

  lines.push("## Skills", "", ...CV.skills.map((s) => `- **${s.label}:** ${s.items}`), "");
  lines.push(
    "## Education",
    "",
    ...CV.education.flatMap((e) => [
      `- ${e.degree}, ${e.school} (${e.period})`,
      ...(e.note ? [`  - ${e.note}`] : []),
    ]),
    "",
  );
  if (CV.certifications.length) {
    lines.push("## Certifications", "", ...CV.certifications.map((c) => `- ${c}`), "");
  }
  lines.push("## Languages", "", ...CV.languages.map((l) => `- ${l}`), "");

  return lines.join("\n");
}

export function renderLlmsTxt(): string {
  return [
    `# ${CV.name}`,
    "",
    `> ${CV.headline}. ${CV.location}. ${CV.workPreference}.`,
    "",
    "## CV",
    "",
    `- [CV in Markdown](${CV.website}/cv.md): full work history, skills, education and contact`,
    `- [Printable CV](${CV.website}/cv/): the same content as a one-page HTML CV`,
    "",
  ].join("\n");
}
