import { CV } from "./cv.ts";

export const SITE_PAGES = ["/", "/cv/", "/case-studies/field-tracing/"];

const currentJob = CV.experience[0];

export function buildJsonLd(pagePath: string, dateModified: string): string {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${CV.website}${pagePath}`,
    dateModified,
    mainEntity: {
      "@type": "Person",
      "@id": `${CV.website}/#person`,
      name: CV.name,
      alternateName: ["Nguyễn Thanh Huy", "Huy Nguyen"],
      jobTitle: currentJob.title,
      description: CV.summary,
      image: `${CV.website}/images/portrait.jpeg`,
      url: CV.website,
      email: `mailto:${CV.email}`,
      sameAs: [CV.linkedin],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ho Chi Minh City",
        addressCountry: "VN",
      },
      worksFor: {
        "@type": "Organization",
        name: currentJob.company,
        description: currentJob.summary,
      },
      alumniOf: CV.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
      knowsAbout: CV.skills.flatMap((s) => s.items.split(", ")),
      knowsLanguage: CV.languages.map((l) => l.split(":")[0]),
    },
  };

  // Keeps a "</script>" inside any string from closing the tag early
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function renderRobotsTxt(): string {
  return ["User-agent: *", "Allow: /", "", `Sitemap: ${CV.website}/sitemap.xml`, ""].join("\n");
}

export function renderSitemap(lastmod: string): string {
  const urls = SITE_PAGES.map(
    (path) =>
      `  <url>\n    <loc>${CV.website}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}
