import type { FutureProject, PortfolioProject } from "../../lib/project-types";

export const networkProjects: PortfolioProject[] = [
{
    slug: "merry-luxury",
    section: "network",
    category: "Internship · Luxury retail · Content marketing",
    title: "Stories and details for a premium brand.",
    summary: "Content storytelling, creative coordination, and social planning for The Merry Luxury.",
    role: "Content Marketing Intern",
    challenge: "Support a luxury retailer specializing in curated, authentic jewelry from global houses.",
    contribution: "Assisted with content storytelling, photoshoot and video coordination, creative direction, product and sales content, and the content calendar.",
    cover: { src: "/04-network/merry-content-calendar.jpg", thumbnail: "/04-network/merry-content-calendar-750.jpg", alt: "June content calendar for The Merry Luxury with planned social media posts", caption: "June social content calendar." },
    gallery: [
      { src: "/04-network/merry-content-calendar.jpg", alt: "June content calendar for The Merry Luxury with planned social media posts", caption: "June social content calendar." },
      { src: "/04-network/merry-social-post.jpg", alt: "Selected The Merry Luxury social media post featuring the brand’s jewelry", caption: "Example of product-focused social content." },
    ],
  },
{
    slug: "ly-gia-vien",
    section: "network",
    category: "Internship · Field marketing · RMIT University",
    title: "Field marketing in an in-person setting.",
    summary: "Selected planning, campaign creative, and event work associated with LY Gia Vien at RMIT University.",
    role: "Field Marketing Intern",
    contribution: "The supplied portfolio shows field marketing work associated with LY Gia Vien at RMIT University. These are presented as work samples without adding unverified performance claims.",
    cover: { src: "/04-network/ly-gia-vien-field-event.jpg", thumbnail: "/04-network/ly-gia-vien-field-event-700.jpg", alt: "Presentation or event photograph with LY Gia Vien and RMIT University branding", caption: "LY Gia Vien field marketing evidence at RMIT University." },
    gallery: [
      { src: "/04-network/ly-gia-vien-content-calendar.jpg", alt: "LY Gia Vien work calendar listing planned marketing content", caption: "Work calendar and content planning." },
      { src: "/04-network/ly-gia-vien-social-creative.jpg", alt: "Contact sheet of LY Gia Vien confectionery social campaign designs", caption: "Selected social campaign creative." },
      { src: "/04-network/ly-gia-vien-field-event.jpg", alt: "Presentation or event photograph with LY Gia Vien and RMIT University branding", caption: "Field marketing evidence at RMIT University." },
    ],
  },
];
export const networkFutureProject: FutureProject = { slug: "network-next", section: "network", title: "Next experience", summary: "A space for another internship or collaboration." };
