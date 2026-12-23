/**
 * Awards, recognition, and press for /achievements.
 *
 * Every entry is sourced from a public post on @_bintobetter (linked as
 * `source`) or from the awarding body's own page. Wording stays close to what
 * those posts say: this page is a list of claims about the organisation, so
 * nothing goes here that the source does not support.
 *
 * Newest first. `featured` gives an entry the full-width card at the top.
 */

export type Award = {
  title: string;
  /** Who gave it. */
  from: string;
  /** Short, human date line, e.g. "October 2026". */
  when: string;
  summary: string;
  /** Optional second paragraph with the detail behind the headline. */
  detail?: string;
  /** Primary link: the awarding body's page or the original report. */
  link?: { href: string; label: string };
  /** The Instagram post the entry is sourced from. */
  source?: string;
  featured?: boolean;
};

export const awards: Award[] = [
  {
    title: "2026 Global Citizen Award",
    from: "United Nations Association of the USA, East Bay Chapter",
    when: "October 2026",
    summary:
      "Bin to Better received the UNA-USA East Bay Global Citizen Award for inspiring young people to support climate action and the Sustainable Development Goals.",
    detail:
      "We are the first high school nonprofit ever to receive it, selected from more than 800 nonprofits across the award's 21-year history. The team accepted the award at International House at UC Berkeley, at a celebration themed “Youth Transforming the World: Vision, Unity, and Leadership.”",
    link: {
      href: "https://www.unausaeastbay.org/events/un-day-global-citizen-awards-1",
      label: "UNA-USA East Bay celebration details",
    },
    source: "https://www.instagram.com/p/DfqV4q9gZjV/",
    featured: true,
  },
  {
    title: "Letter of recognition from the White House",
    from: "The White House",
    when: "October 2026",
    summary:
      "Bin to Better was recognized in a letter from the White House for its work and its commitment to making a difference in our communities.",
    source: "https://www.instagram.com/p/DepKC9_KYm4/",
  },
  {
    title: "Outstanding School Recycling Program Award",
    from: "California Resource Recovery Association (CRRA)",
    when: "2026",
    summary:
      "CRRA honored Bin to Better with its 2026 Outstanding School Recycling Program Award for giving discarded materials a second life through student-led recycling, reuse, and community education.",
    detail:
      "Our president accepted the award on the team's behalf at the CRRA ceremony. It recognizes the work of every program: Bounce Back, Tech to Treasure, and Eco-Filament.",
    source: "https://www.instagram.com/p/Ddm-lXgGPT_/",
  },
];

export const press: Award[] = [
  {
    title: "A second life for used tennis balls",
    from: "NBC Bay Area",
    when: "September 2026",
    summary:
      "NBC Bay Area reporter Cinthia Pimentel featured Bin to Better's Bounce Back program, showing how students prepare donated tennis balls for reuse in classrooms, assisted living centers, and pet care.",
    link: {
      href: "https://www.nbcbayarea.com/news/local/bay-area-students-recycle-tennis-balls-bin-to-better/4145767/",
      label: "Read the NBC Bay Area report",
    },
    source: "https://www.instagram.com/reel/Dd7tExvK0Xp/",
  },
];
