import { getContent, SITE_URL, type Locale } from "@/content";

// Structured data (schema.org JSON-LD) so Google and AI assistants understand
// that this page describes an online course by Monique Della, its stages and
// its FAQ. Built from the same content as the page.
export function JsonLd({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const inLanguage = lang === "pt" ? "pt-BR" : "en";
  const pageUrl = `${SITE_URL}/${lang}`;
  const image = `${SITE_URL}/og/${lang}.jpg`;
  const person = `${SITE_URL}/#monique-della`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: c.brand,
        alternateName: lang === "pt" ? "Daughter of the King" : "Filha do Rei",
        inLanguage: ["pt-BR", "en"],
        publisher: { "@id": person },
      },
      {
        "@type": "Person",
        "@id": person,
        name: "Monique Della",
        url: SITE_URL,
        sameAs: ["https://www.instagram.com/herdeirasfilhasdorei/"],
        knowsAbout: c.meta.keywords,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.meta.title,
        description: c.meta.description,
        inLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${pageUrl}#course` },
        primaryImageOfPage: image,
      },
      {
        "@type": "Course",
        "@id": `${pageUrl}#course`,
        name: c.brand,
        description: c.meta.description,
        url: pageUrl,
        image,
        inLanguage,
        provider: { "@id": person },
        creator: { "@id": person },
        teaches: c.patterns.items.map((i) => i.title),
        keywords: c.meta.keywords.join(", "),
        timeRequired: "P30D",
        syllabusSections: c.journey.stages.map((s) => ({
          "@type": "Syllabus",
          name: `${s.label}: ${s.title}`,
          description: s.subtitle,
        })),
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: "P30D",
          courseSchedule: {
            "@type": "Schedule",
            repeatFrequency: "P1W",
            duration: "PT1H",
          },
          instructor: { "@id": person },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage,
        mainEntity: c.faq.items.map((i) => ({
          "@type": "Question",
          name: i.q,
          acceptedAnswer: { "@type": "Answer", text: i.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
