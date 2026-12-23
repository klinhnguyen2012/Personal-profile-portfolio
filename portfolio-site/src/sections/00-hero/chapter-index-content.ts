import { learnPages } from "../../sections/02-learn/content";
import { learningCertificates } from "../../sections/02-learn/content";
import { innovateCompetitions, innovateShowcaseProjects } from "../../sections/03-innovate/project-content";
import { networkProjects } from "../../sections/04-network/project-content";
import { horizonProjects } from "../../sections/05-horizon/project-content";

export type ChapterIndexCard = {
  title: string;
  label: string;
  description: string;
  href: string;
  project?: string;
  outcome?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
};

export type ChapterIndexCompetition = {
  title: string;
  product: string;
  outcome: string;
  year: string;
  href: string;
};

export type ChapterIndexLink = { label: string; href: string };

export type ChapterIndexEntry = {
  id: "about" | "learn" | "innovate" | "network" | "horizon";
  number: string;
  letter?: "L" | "I" | "N" | "H";
  name: string;
  previewTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  exploreLabel: string;
  overviewHref: string;
  cards: ChapterIndexCard[];
  competitions?: ChapterIndexCompetition[];
  resources?: ChapterIndexLink[];
  recognition?: string;
};

const projectCard = (project: (typeof innovateShowcaseProjects)[number]): ChapterIndexCard => ({
  title: project.title,
  label: project.category,
  description: project.summary,
  href: `/projects/${project.slug}`,
  image: project.cover?.thumbnail ?? project.cover?.src ?? project.gallery?.find((media) => !media.src.endsWith(".pdf"))?.thumbnail ?? project.gallery?.find((media) => !media.src.endsWith(".pdf"))?.src,
  imageAlt: project.cover?.alt ?? project.gallery?.find((media) => !media.src.endsWith(".pdf"))?.alt,
});

const learnCards: ChapterIndexCard[] = learnPages.filter((page) => page.kind !== "education").map((page) => {
  if (page.kind === "achievement") {
    return {
      title: page.cardTitle,
      label: `${page.client} client project · ${page.year}`,
      description: page.cardDescription,
      href: `/learn/${page.slug}`,
      project: `${page.client.replace(/^[^·]+ · /, "")} · ${page.year}`,
      outcome: page.award,
      image: page.previewImage,
      imageAlt: page.previewImageAlt,
    };
  }

  return {
    title: page.title,
    label: page.discipline,
    description: page.intro,
    href: `/learn/${page.slug}`,
    image: page.certificatePreviewImage ?? page.previewImage ?? page.gallery[0]?.thumbnail ?? page.gallery[0]?.src ?? page.logo,
    imageAlt: page.certificatePreviewImageAlt ?? page.previewImageAlt ?? page.gallery[0]?.alt ?? `${page.title} selected work`,
    imageFit: page.certificatePreviewImage ? "contain" : "cover",
  };
});

export const chapterIndexEntries: ChapterIndexEntry[] = [
  {
    id: "about",
    number: "01",
    name: "ABOUT",
    previewTitle: "A little about me.",
    description: "Explore the person and approach behind the work.",
    image: "/01-about/about-cover.jpg",
    imageAlt: "Linh at RMIT University Vietnam",
    exploreLabel: "Explore About",
    overviewHref: "/about",
    cards: [
      { title: "Who is Linh?", label: "PROFILE & TOOLBOX", description: "Background, current focus, competencies and the tools I use.", href: "/about", image: "/01-about/about-cover.jpg", imageAlt: "Linh at RMIT University Vietnam" },
    ],
  },
  {
    id: "learn",
    number: "02",
    letter: "L",
    name: "LEARN",
    previewTitle: "Learning beyond the classroom.",
    description: "Client course projects, award-winning work and creative practice.",
    image: "/02-learn/eucerin-figma-overview.png",
    imageAlt: "Overview of Eucerin Skin Diary Figma prototype screens",
    exploreLabel: "Explore Learn",
    overviewHref: "/?chapter=learn#chapter-index",
    cards: learnCards,
    recognition: "Semi-finalist · Social Business Creation 2024 · 9th Edition · Montréal",
    resources: [
      ...learningCertificates.map(({ label, href }) => ({ label: `${label} certificate`, href })),
      { label: "AhaFood.ai Figma screens", href: "/projects/ahafood-ai" },
      { label: "Eucerin video work", href: "/projects/eucerin-skin-diary" },
    ],
  },
  {
    id: "innovate",
    number: "03",
    letter: "I",
    name: "INNOVATE",
    previewTitle: "From ideas to products.",
    description: "Products, prototypes and innovation challenges, with each project’s status clearly labeled.",
    image: "/03-innovate/lumos-edu/01-landing-desktop.png",
    imageAlt: "Lumos Edu landing interface",
    exploreLabel: "Explore Innovate",
    overviewHref: "/?chapter=innovate#chapter-index",
    cards: innovateShowcaseProjects.map(projectCard),
    competitions: innovateCompetitions.map(({ title, product, outcome, year, projectSlug }) => ({ title, product, outcome, year, href: `/projects/${projectSlug}` })),
  },
  {
    id: "network",
    number: "04",
    letter: "N",
    name: "NETWORK",
    previewTitle: "Experience through people.",
    description: "Selected work built through internships and collaboration.",
    image: "/04-network/merry-content-calendar-750.jpg",
    imageAlt: "June content calendar for The Merry Luxury",
    exploreLabel: "Explore Network",
    overviewHref: "/?chapter=network#chapter-index",
    cards: networkProjects.map(projectCard),
  },
  {
    id: "horizon",
    number: "05",
    letter: "H",
    name: "HORIZON",
    previewTitle: "Beyond the next milestone.",
    description: "Personal projects and experiments.",
    image: "/05-horizon/billiards-club-event-720.jpg",
    imageAlt: "RMIT Billiards Club booth during the event",
    exploreLabel: "Explore Horizon",
    overviewHref: "/?chapter=horizon#chapter-index",
    cards: horizonProjects.map(projectCard),
  },
];

export const defaultChapter = chapterIndexEntries.find((chapter) => chapter.id === "learn") ?? chapterIndexEntries[0];
