import { getContent, SITE_URL, type Locale } from "@/content";

// /llms.txt: a plain-text summary of the mentorship for AI assistants
// (ChatGPT, Claude, Perplexity, Gemini...). It is built from the same content
// files as the site, so it never goes out of date.

function section(lang: Locale) {
  const c = getContent(lang);
  const pt = lang === "pt";
  const lines: string[] = [];

  lines.push(`## ${pt ? "Português" : "English"}: ${c.brand}`);
  lines.push("");
  lines.push(`> ${c.meta.description}`);
  lines.push("");
  lines.push(`- ${pt ? "Página" : "Page"}: ${SITE_URL}/${lang}`);
  lines.push(`- ${pt ? "Autora" : "Author"}: Monique Della`);
  lines.push(`- ${pt ? "Formato" : "Format"}: ${pt ? "mentoria cristã online de 30 dias para mulheres" : "30-day online Christian mentorship for women"}`);
  lines.push(`- ${pt ? "Temas" : "Topics"}: ${c.meta.keywords.join(", ")}`);
  lines.push("");
  lines.push(c.hero.subtitle);
  lines.push("");
  lines.push(c.hero.body);
  lines.push("");

  lines.push(`### ${c.patterns.title}`);
  for (const item of c.patterns.items) lines.push(`- ${item.title}: ${item.text}`);
  lines.push("");

  lines.push(`### ${pt ? "A jornada de 30 dias" : "The 30-day journey"}`);
  lines.push(c.journey.intro);
  for (const stage of c.journey.stages) {
    lines.push("");
    lines.push(`#### ${stage.label}: ${stage.title}`);
    lines.push(stage.subtitle);
    for (const d of stage.days) {
      lines.push(`- ${c.journey.dayLabel} ${d.n}. ${d.title} (${d.verse}): ${d.text}`);
    }
  }
  lines.push("");
  lines.push(c.journey.closing);
  lines.push("");

  lines.push(`### ${c.included.title}`);
  for (const item of c.included.items) lines.push(`- ${item.title}: ${item.text}`);
  lines.push("");

  lines.push(`### ${c.faq.title}`);
  for (const item of c.faq.items) {
    lines.push(`- ${item.q}`);
    lines.push(`  ${item.a}`);
  }
  lines.push("");

  if (c.testimonials.items.length > 0) {
    lines.push(`### ${c.testimonials.title}`);
    for (const t of c.testimonials.items) lines.push(`- “${t.quote}” — ${t.name}`);
    lines.push("");
  }

  return lines.join("\n");
}

export function GET() {
  const body = [
    "# Filha do Rei · Daughter of the King",
    "",
    "> Mentoria cristã de cura emocional, identidade e fé para mulheres, criada por Monique Della. A Christian mentorship in emotional healing, identity and faith for women, by Monique Della. Available in Portuguese and English.",
    "",
    "## Links",
    `- [Filha do Rei (português)](${SITE_URL}/pt)`,
    `- [Daughter of the King (English)](${SITE_URL}/en)`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    "",
    section("pt"),
    "",
    section("en"),
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
