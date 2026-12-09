import { press, profile } from "./content";

const SITE = "https://www.vitaliypikalo.com";

// Person + WebSite JSON-LD so search engines can tie every profile to one person.
// Add a headshot at public/headshot.jpg and set HEADSHOT to "/headshot.jpg" to include "image".
const HEADSHOT: string | null = "/headshot.jpg";

export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: profile.name,
      alternateName: ["Vitaly Pikalo", "Vitaliy P."],
      url: SITE,
      ...(HEADSHOT ? { image: `${SITE}${HEADSHOT}` } : {}),
      jobTitle: "Founder & Software Engineer",
      worksFor: { "@type": "Organization", name: "Pikalo", url: "https://pikalo.org" },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "The Pennsylvania State University",
        url: "https://www.psu.edu",
      },
      knowsAbout: [
        "Software engineering",
        "Artificial intelligence",
        "Machine learning",
        "Computer engineering",
        "Quantitative finance",
      ],
      subjectOf: [...press.tennis, ...press.swimming].map((p) => ({
        "@type": "CreativeWork",
        name: p.label,
        url: p.url,
      })),
      sameAs: [profile.linkedin, profile.github, "https://huggingface.co/VitaliyPik"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: profile.name,
      publisher: { "@id": `${SITE}/#person` },
    },
  ],
};
