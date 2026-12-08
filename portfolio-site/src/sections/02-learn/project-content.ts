import type { FutureProject, PortfolioProject } from "../../lib/project-types";

export const learnProjects: PortfolioProject[] = [
{
    slug: "dragon-capital",
    section: "learn",
    category: "Course project · Digital Content Creation",
    title: "Making investing feel within reach.",
    summary: "A campaign helping young mothers see investing as an empowering, attainable habit.",
    role: "Audience insight, big idea, video concept, content pillars, branded assets, and storyboard.",
    outcome: "Pitching winner · Digital Video Category",
    challenge: "Help young mothers see investing as an attainable habit rather than something reserved for financial experts.",
    contribution: "Developed audience insight and the big idea, brainstormed the video concept, defined content pillars, and created branded assets and the storyboard.",
    cover: { src: "/02-learn/dcc-storyboard.png", alt: "Dragon Capital campaign storyboard about a mother learning to invest and building a future for her family", caption: "Campaign storyboard." },
    gallery: [
      { src: "/02-learn/dcc-storyboard.png", alt: "Dragon Capital campaign storyboard about a mother learning to invest and building a future for her family", caption: "Campaign storyboard." },
      { src: "/02-learn/dcc-recognition.jpg", alt: "Linh and a teammate holding a Dragon Capital recognition certificate and presentation gift", caption: "Team recognition." },
      { src: "/02-learn/dcc-team-presentation.jpg", alt: "Student team presenting its investment campaign concept", caption: "Campaign presentation." },
    ],
    video: { id: "ry32kiSDDKQ", title: "Dragon Capital pitching winner video", caption: "The team's winning pitch in the Digital Video category." },
    links: [
      { label: "View submitted slides", href: "https://canva.link/htjonomxpflne8h" },
      { label: "View pitching slides", href: "https://canva.link/xykw3m2cgbkkqan" },
      { label: "Open video on YouTube", href: "https://youtu.be/ry32kiSDDKQ" },
    ],
  },
{
    slug: "eucerin-skin-diary",
    section: "learn",
    category: "Course project · Digital Marketing Strategy & Planning",
    title: "A skincare checklist for the years before 30.",
    summary: "A pitch assignment exploring a skincare checklist for women approaching age 30.",
    role: "Storyboard and one video component for the pitch assignment.",
    outcome: "RMIT client project",
    challenge: "Explore a useful skincare checklist for women approaching age 30 in the Eucerin client context.",
    contribution: "Researched consumer needs, designed the Eucerin Skin Diary concept and Figma web prototype, and created one video component for the pitching assignment. The team received Second Prize in the RMIT client project. The video is one component, not the full pitch.",
    cover: { src: "/02-learn/dmsp-eucerin-storyboard.png", alt: "Eucerin campaign storyboard showing a woman preparing a skincare checklist and exploring a product", caption: "Skincare checklist storyboard." },
    gallery: [
      { src: "/02-learn/dmsp-eucerin-storyboard.png", alt: "Eucerin campaign storyboard showing a woman preparing a skincare checklist and exploring a product", caption: "Skincare checklist storyboard." },
      { src: "/02-learn/eucerin-figma-overview.png", alt: "Overview of Eucerin Skin Diary Figma prototype screens, including landing, diary, analysis, and location views", caption: "Eucerin Skin Diary · Figma prototype screen overview supplied by Linh." },
    ],
    video: { id: "GUkFnAS8V04", title: "Eucerin interview video component by Khanh Linh Nguyen", caption: "One video component made for the DMSP pitching assignment." },
    links: [
      { label: "View DMSP pitch slides", href: "https://canva.link/fw0fyb1gy5db38q" },
      { label: "Open video on YouTube", href: "https://youtu.be/GUkFnAS8V04" },
    ],
  },
{
    slug: "coursework-design",
    section: "learn",
    category: "Selected class exercises",
    title: "Design and media work.",
    summary: "Selected visual exercises made with Adobe Illustrator and Photoshop.",
    role: "Visual design and media coursework.",
    gallery: [
      { src: "/02-learn/coursework/quidditch-infographic-optimized.jpg", alt: "Quidditch infographic explaining rules and gameplay", caption: "Quidditch infographic · Illustrator." },
      { src: "/02-learn/coursework/quidditch-sketch-optimized.jpg", alt: "Hand-drawn Quidditch rulebook layout sketch displayed in a drawing app", caption: "Quidditch rulebook sketch · Illustrator." },
      { src: "/02-learn/coursework/music-illustration-optimized.jpg", alt: "Music-themed illustration exercise", caption: "Music illustration · Illustrator." },
      { src: "/02-learn/coursework/character-stamp-study-optimized.jpg", alt: "Color variations for a character stamp design", caption: "Character stamp study · Illustrator." },
      { src: "/02-learn/coursework/poster-exercise.png", alt: "Fanta orange campaign poster with floating cans, orange slices, and the line Give in to the crave", caption: "Fanta campaign poster · Photoshop." },
    ],
  },
];
export const learnFutureProject: FutureProject = { slug: "learn-next", section: "learn", title: "Next learning project", summary: "A space for another course project or selected class exercise." };
