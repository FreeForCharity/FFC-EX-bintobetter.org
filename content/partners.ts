/**
 * Logos in the partner wall. `name` is printed as the caption under the logo,
 * and that caption is what screen readers read: the logo image itself has
 * empty alt, so the name is not announced twice. The extracted logos below
 * without a `name` have no confirmed organisation name yet, so they show no
 * caption and stay decorative. Fill in a `name` as each one is identified.
 *
 * Sun Dragon Computers and eWasteDirect are intentionally absent — they get a
 * full write-up in `corporatePartners` further down this file, and listing them
 * here rendered each logo twice on the same page.
 */
export const partnerLogos: { src: string; name?: string }[] = [
  { src: "/partners-logos/page-21-xref-82.webp" },
  { src: "/partners-logos/page-21-xref-84.webp", name: "Los Gatos Swim and Racquet Club" },
  { src: "/partners-logos/page-22-xref-87.webp", name: "NorCal Tennis Academy" },
  { src: "/partners-logos/page-22-xref-88.webp", name: "Mountain View Tennis" },
  { src: "/partners-logos/page-23-xref-91.webp", name: "Lifetime Activities" },
  { src: "/partners-logos/page-23-xref-92.webp", name: "Kim Grant Tennis Academy" },
  { src: "/partners-logos/page-23-xref-94.webp", name: "Cupertino Hills Swim and Racquet Club" },
  { src: "/partners-logos/page-24-xref-97.webp", name: "San José Swim & Racquet Club" },
  { src: "/partners-logos/page-24-xref-99.webp", name: "Kona Kai Swim and Racquet Club" },
  { src: "/partners-logos/page-25-xref-102.webp", name: "Allie's Doggie Day Camp" },
  { src: "/partners-logos/page-26-xref-105.webp", name: "Lucky Buddies Pet Sitting" },
  { src: "/partners-logos/page-26-xref-106.webp", name: "Furrtropolis" },
];

export const whyPartner: string[] = [
  "Redirect usable materials to schools, shelters, and community organizations.",
  "Support education through hands-on sustainability projects and workshops.",
  "Show visible community commitment through collection and reuse programs.",
];

export const corporatePartners: {
  name: string;
  logo: string;
  note: string;
  /** Marks a paid relationship: shows a "Sponsor" label and links out with rel="sponsored". */
  sponsorUrl?: string;
}[] = [
  {
    name: "Anakin.io",
    logo: "/partners-logos/anakin.webp",
    note: "Anakin.io proudly sponsors Bin to Better. Anakin.io is a web scraping and data API that gives AI agents and workflows one way to search, interact with, and extract data from the web.",
    sponsorUrl: "https://anakin.io",
  },
  {
    name: "Sun Dragon Computers",
    logo: "/partners-logos/sun-dragon-computers.webp",
    note: "Sun Dragon Computers supports Bin to Better's technology reuse work. Contact outreach@bintobetter.org if your organization can provide devices, repair support, mentorship, recycling support, or workshop materials.",
  },
  {
    name: "eWasteDirect.com",
    logo: "/partners-logos/ewaste-direct.webp",
    note: "eWaste Direct partners with us on Tech to Treasure, making sure every device that passes through our workshops is recycled responsibly through certified e-waste channels.",
  },
];

export const tennisClubs: string[] = [
  "Mission Hills Swim and Racquet Club",
  "Los Gatos Swim and Racquet Club",
  "NorCal Tennis Academy",
  "Mountain View Tennis",
  "Lifetime Activities – Santa Clara & Sunnyvale",
  "Kim Grant Tennis Academy",
  "Cupertino Hills Swim & Racquet Club",
  "Kona Kai Swim & Racquet Club",
  "San José Swim & Racquet Club",
];

export const animalShelters: string[] = [
  "Allie's Doggie Day Camp",
  "Lucky Buddies Pet Sitting",
  "Furrtropolis",
  "A Pet Villa Dog Boarding and Grooming",
];
