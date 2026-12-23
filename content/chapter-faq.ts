/**
 * Q&A for the chapter page.
 *
 * People looking to start a chapter search in questions — "how to start an
 * environmental club chapter", "can I start a chapter outside the US", "what
 * support do chapter leaders get" — and /chapter answered them only as three
 * short cards. Each answer below is grounded in something the page states or
 * the organisation has announced publicly:
 *
 *  - who can apply            → the intro ("Become a Chapter Director") and the
 *                               Eligibility card
 *  - outside the US           → the Kano City, Nigeria and Delhi, India
 *                               chapters announced on Instagram in Sep/Nov 2026
 *  - what a chapter does      → the intro and meta description (collections,
 *                               workshops, cleanups, outreach); the San Diego and
 *                               College Station chapters run Bounce Back; the
 *                               Delhi chapter's November 2026 workshop
 *  - support                  → the intro's list (onboarding, templates, impact
 *                               tracking, partner outreach materials, check-ins)
 *  - how to apply             → the Application card and the email fallback
 *
 * These strings go verbatim into FAQPage schema, so an overclaim here is
 * published in a machine-readable surface as well as a human one. Do not add an
 * answer the page cannot back up — in particular, nothing here promises an
 * approval, a response time, or funding, because the page promises none.
 * Chapter leaders are students: name cities, never people.
 */
export const chapterFaq: { question: string; answer: string }[] = [
  {
    question: "Who can start a Bin to Better chapter?",
    answer:
      "Students who want to bring Bin to Better to their own school or community can apply to become a Chapter Director. You should have guardian or school-advisor support where that is required locally.",
  },
  {
    question: "Can I start a chapter outside the United States?",
    answer:
      "Yes. Bin to Better has chapters outside the US, including in Kano City, Nigeria and Delhi, India. The application is the same wherever you are; if you cannot use Google Forms, email outreach@bintobetter.org.",
  },
  {
    question: "What does a chapter do?",
    answer:
      "Chapter Directors lead local collection drives, workshops, cleanups, and outreach. Our San Diego and College Station chapters run Bounce Back, our tennis-ball reuse program, and our Delhi chapter has led 160 sixth-grade students in a workshop on repurposing discarded plastic.",
  },
  {
    question: "What support do new chapters get?",
    answer:
      "We help new chapters get started with onboarding, templates, impact tracking, partner outreach materials, and regular check-ins. In return, chapters coordinate their projects, report their impact, follow the logo and name rules, and stay in touch monthly during active periods.",
  },
  {
    question: "How do I apply to start a chapter?",
    answer:
      "Fill in the chapter application on this page. It asks about your location, team, program interests, advisor support, and expected launch timeline, and applications are reviewed by the Bin to Better leadership team.",
  },
];

/** FAQPage schema built from the same source as the visible list, so the two cannot drift. */
export function chapterFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: chapterFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
