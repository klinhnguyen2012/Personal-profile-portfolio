import type { ProjectMedia } from "../../lib/projects";

export type AchievementLearnPage = {
  kind: "achievement";
  slug: string;
  projectSlug: string;
  client: string;
  award: string;
  cardDescription: string;
  nextSlug: string;
};

export type CreativeLearnPage = {
  kind: "creative";
  slug: string;
  title: string;
  discipline: string;
  logo: string;
  intro: string;
  gallery: ProjectMedia[];
  placeholder?: string;
  videos?: { id: string; title: string; caption: string }[];
  links?: { label: string; href: string }[];
  note?: string;
  nextSlug: string;
};

export type LearnPage = AchievementLearnPage | CreativeLearnPage;

export const learnPages: LearnPage[] = [
  {
    kind: "achievement",
    slug: "dcc-dragon-capital",
    projectSlug: "dragon-capital",
    client: "DCC · Dragon Capital",
    award: "Digital Video Winner",
    cardDescription: "Digital strategy & brand storytelling.",
    nextSlug: "dmsp-eucerin",
  },
  {
    kind: "achievement",
    slug: "dmsp-eucerin",
    projectSlug: "eucerin-skin-diary",
    client: "DMSP · Eucerin",
    award: "Second Place",
    cardDescription: "IMC strategy & AI Skin Diary.",
    nextSlug: "illustrator",
  },
  {
    kind: "creative",
    slug: "illustrator",
    title: "Adobe Illustrator",
    discipline: "Graphic Design",
    logo: "/shared/tool-logos/creative/illustrator.webp",
    intro: "Selected visual coursework, from information design to illustration and character studies.",
    gallery: [
      { src: "/02-learn/coursework/quidditch-infographic-optimized.jpg", alt: "Quidditch infographic explaining rules and gameplay", caption: "Quidditch infographic · Information design." },
      { src: "/02-learn/coursework/music-illustration-optimized.jpg", alt: "Music-themed illustration exercise", caption: "Music illustration." },
      { src: "/02-learn/coursework/character-stamp-study-optimized.jpg", alt: "Color variations for a character stamp design", caption: "Character stamp study." },
      { src: "/02-learn/coursework/quidditch-sketch-optimized.jpg", alt: "Hand-drawn Quidditch rulebook layout sketch", caption: "Quidditch rulebook · Early layout sketch." },
    ],
    nextSlug: "photoshop",
  },
  {
    kind: "creative",
    slug: "photoshop",
    title: "Adobe Photoshop",
    discipline: "Image Editing",
    logo: "/shared/tool-logos/creative/photoshop.webp",
    intro: "A selected campaign poster exercise from visual design coursework.",
    gallery: [
      { src: "/02-learn/coursework/poster-exercise.png", alt: "Fanta orange campaign poster with floating cans, orange slices, and the line Give in to the crave", caption: "Fanta campaign poster exercise." },
    ],
    nextSlug: "figma",
  },
  {
    kind: "creative",
    slug: "figma",
    title: "Figma",
    discipline: "UI/UX Design",
    logo: "/shared/tool-logos/creative/figma-96.png",
    intro: "Prototype work connected to the Eucerin Skin Diary concept and AhaFood.ai project.",
    gallery: [
      { src: "/02-learn/eucerin-figma-overview.png", alt: "Overview of Eucerin Skin Diary Figma prototype screens", caption: "Eucerin Skin Diary · Figma prototype screen overview." },
      { src: "/02-learn/dmsp-eucerin-storyboard.png", alt: "Eucerin Skin Diary campaign storyboard used as project context; this is not a Figma screen capture", caption: "Eucerin campaign storyboard · Context image, not a prototype screen." },
    ],
    links: [
      { label: "Open Eucerin Skin Diary prototype", href: "https://www.figma.com/proto/RKsgC8onzgE8pRaxF5CApn/DMSP--Eucerin?node-id=1-45&p=f&t=36fbmd1AHp1WUIJS-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A45" },
      { label: "Open AhaFood.ai design", href: "https://www.figma.com/design/iHk8KeTdDMHdI42B9nww5l/SMMM-x-AHAFOOD-app?t=bcQoF4G7yLgyoX0R-1" },
    ],
    nextSlug: "premiere-pro",
  },
  {
    kind: "creative",
    slug: "premiere-pro",
    title: "Adobe Premiere Pro",
    discipline: "Video Editing",
    logo: "/shared/tool-logos/creative/premiere-pro.webp",
    intro: "Selected video work from the DMSP Eucerin pitch assignment.",
    gallery: [],
    videos: [
      { id: "GUkFnAS8V04", title: "Eucerin interview video component", caption: "One video component created for the DMSP pitch assignment." },
    ],
    note: "The available project notes do not identify which editing software was used for this video.",
    nextSlug: "dcc-dragon-capital",
  },
];

export const learnRouteSlugs = learnPages.map((page) => page.slug);

export function getLearnPage(slug: string) {
  return learnPages.find((page) => page.slug === slug);
}
