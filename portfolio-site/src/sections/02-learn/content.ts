import type { ProjectMedia } from "../../lib/projects";

export type AchievementLearnPage = {
  kind: "achievement";
  slug: string;
  projectSlug: string;
  cardTitle: string;
  year: string;
  client: string;
  award: string;
  cardDescription: string;
  previewImage: string;
  previewImageAlt: string;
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
  previewImage?: string;
  previewImageAlt?: string;
  certificatePreviewImage?: string;
  certificatePreviewImageAlt?: string;
  placeholder?: string;
  videos?: { id: string; title: string; caption: string }[];
  links?: { label: string; href: string }[];
  note?: string;
  nextSlug: string;
};

export type EducationLearnPage = {
  kind: "education";
  slug: string;
  title: string;
  discipline: string;
  logo: string;
  intro: string;
  nextSlug: string;
};

export type CreativeSuitePage = {
  kind: "creative-suite";
  slug: "creative-tools";
  title: string;
  discipline: string;
  intro: string;
  tools: Array<Extract<LearnPage, { kind: "creative" }>>;
  nextSlug: string;
};

export type LearnPage = AchievementLearnPage | CreativeLearnPage | EducationLearnPage | CreativeSuitePage;

export const learnPages: LearnPage[] = [
  {
    kind: "education",
    slug: "rmit-university",
    title: "RMIT University",
    discipline: "Bachelor of Digital Marketing · Oct 2022–May 2026",
    logo: "/02-learn/rmit/rmit-university-logo.svg",
    intro: "Bachelor of Digital Marketing at RMIT University Vietnam, October 2022 to May 2026.",
    nextSlug: "dcc-dragon-capital",
  },
  {
    kind: "achievement",
    slug: "dcc-dragon-capital",
    projectSlug: "dragon-capital",
    cardTitle: "Digital Content Creation (Digital Video)",
    year: "2024",
    client: "DCC · Dragon Capital",
    award: "Winner",
    cardDescription: "Audience insight, campaign idea and video storyboard.",
    previewImage: "/02-learn/dcc/dcc-team-presentation.jpg",
    previewImageAlt: "Student team presenting its Dragon Capital investment campaign concept",
    nextSlug: "dmsp-eucerin",
  },
  {
    kind: "achievement",
    slug: "dmsp-eucerin",
    projectSlug: "eucerin-skin-diary",
    cardTitle: "Digital Marketing Strategy & Planning",
    year: "2026",
    client: "DMSP · Eucerin",
    award: "Second Prize",
    cardDescription: "Created a video component for the Eucerin pitch assignment.",
    previewImage: "/02-learn/dmsp-eucerin/team-award.jpg",
    previewImageAlt: "DMSP student team holding its Second Prize recognition at the client showcase",
    nextSlug: "illustrator",
  },
  {
    kind: "creative",
    slug: "illustrator",
    title: "Adobe Illustrator",
    discipline: "Graphic Design",
    logo: "/shared/tool-logos/creative/illustrator.webp",
    intro: "Selected visual coursework, from information design to illustration and character studies.",
    certificatePreviewImage: "/02-learn/certificates/illustrator-certificate.jpg",
    certificatePreviewImageAlt: "ColorME certificate confirming Khanh Linh Nguyen completed the Adobe Illustrator course with a Very Good rating.",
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
    certificatePreviewImage: "/02-learn/certificates/photoshop-certificate.jpg",
    certificatePreviewImageAlt: "ColorME certificate confirming Khanh Linh Nguyen completed the Adobe Photoshop course with a Very Good rating.",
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
    certificatePreviewImage: "/02-learn/certificates/figma-certificate.jpg",
    certificatePreviewImageAlt: "ColorME certificate confirming Khanh Linh Nguyen completed the UI Design with Figma course.",
    gallery: [
      { src: "/02-learn/dmsp-eucerin/figma-overview.png", alt: "Overview of Eucerin Skin Diary Figma prototype screens", caption: "Eucerin Skin Diary · Figma prototype screen overview." },
      { src: "/02-learn/dmsp-eucerin/storyboard.png", alt: "Eucerin Skin Diary campaign storyboard used as project context; this is not a Figma screen capture", caption: "Eucerin campaign storyboard · Context image, not a prototype screen." },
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
    intro: "Selected video and storyboard work, with the campaign storyboard shown as project context.",
    certificatePreviewImage: "/02-learn/certificates/premiere-certificate.jpg",
    certificatePreviewImageAlt: "ColorME certificate confirming Khanh Linh Nguyen completed the Adobe Premiere course.",
    previewImage: "/02-learn/premiere/video-thumbnail.jpg",
    previewImageAlt: "Video still from Khanh Linh Nguyen's Adobe Premiere Pro project",
    gallery: [
      { src: "/02-learn/premiere/storyboard.png", alt: "Storyboard sheet with scene descriptions, voiceover, shot sizes, and camera movement", caption: "Storyboard and shot plan · Supporting project material." },
    ],
    videos: [
      { id: "ieUrY0G6Z2M", title: "Adobe Premiere Pro video project", caption: "Selected video work edited in Adobe Premiere Pro." },
    ],
    nextSlug: "dcc-dragon-capital",
  },
];

const creativeToolSlugs = new Set(["illustrator", "photoshop", "figma", "premiere-pro"]);
const creativeTools = learnPages.filter((page): page is CreativeLearnPage => page.kind === "creative" && creativeToolSlugs.has(page.slug));
learnPages.push({ kind: "creative-suite", slug: "creative-tools", title: "Creative tools", discipline: "Design · UI/UX · Video", intro: "Selected coursework and projects across four creative tools.", tools: creativeTools, nextSlug: "dcc-dragon-capital" });

export const learnRouteSlugs = learnPages.map((page) => page.slug);

export const learningCertificates = [
  { label: "UI Design · Figma", date: "16 Nov 2025", href: "https://colorme.vn/digitalcertificate/152449" },
  { label: "Adobe Premiere", date: "19 Oct 2025", href: "https://colorme.vn/digitalcertificate/151423" },
  { label: "Adobe Photoshop", date: "27 Jul 2025", href: "https://colorme.vn/digitalcertificate/147623" },
  { label: "Adobe Illustrator", date: "24 Aug 2025", href: "https://colorme.vn/digitalcertificate/149255" },
];

export const additionalTraining = [
  { name: "Applied AI Talent Program · VinUniversity", detail: "LLM APIs, agents, tool calling, RAG, prompt engineering, evaluation, and AI application exercises · 2026" },
  { name: "Career Essentials in Generative AI · Microsoft & LinkedIn", detail: "Generative AI foundations." },
  { name: "Introduction to Generative AI · Microsoft", detail: "Generative AI foundations." },
  { name: "Introduction to Generative AI and Agents · Microsoft", detail: "Generative AI and agent fundamentals." },
  { name: "Google Cloud Skills Boost · Beginner", detail: "Introductory course." },
];

export function getLearnPage(slug: string) {
  return learnPages.find((page) => page.slug === slug);
}
