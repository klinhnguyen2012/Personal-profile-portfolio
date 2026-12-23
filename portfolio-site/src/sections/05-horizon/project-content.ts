import type { FutureProject, PortfolioProject } from "../../lib/project-types";

export const horizonProjects: PortfolioProject[] = [
{
    slug: "rmit-billiards-club",
    section: "horizon",
    category: "Personal project · RMIT Billiards Club",
    title: "RMIT Billiards Club",
    summary: "Led RMIT Billiards Club's Induction Day and Club Day, developing the booth and event experience from proposal through delivery.",
    role: "Club leadership · Event planning, production & hosting",
    challenge: "Create an engaging club booth with a clear concept and visitor activities.",
    contribution: "Led planning and delivery for Induction Day and Club Day. Drew the booth concept, prepared the proposal and presentation slides, handled finance checks and event paperwork, sourced props, managed materials and set design, built interactive games, and served as MC during the event.",
    cover: { src: "/05-horizon/billiards-club-event.jpg", thumbnail: "/05-horizon/billiards-club-event-720.jpg", alt: "RMIT Billiards Club booth with event banners, themed props, and a mini billiards table as visitors gather around", caption: "RMIT Billiards Club booth during the event." },
    gallery: [
      { src: "/05-horizon/billiards-club-event.jpg", alt: "RMIT Billiards Club booth with event banners, themed props, and a mini billiards table as visitors gather around", caption: "RMIT Billiards Club booth during the event." },
      { src: "/05-horizon/billiards-induction-day.jpg", alt: "RMIT Billiards Club members and attendees gathered for Induction Day", caption: "RMIT Billiards Club Induction Day." },
      { src: "/05-horizon/billiards-booth-sketch.jpg", alt: "Hand-drawn concept sketch for the RMIT Billiards Club booth, including its backdrop, game table, poster, and visitor activity", caption: "Booth layout and activity concept." },
      { src: "/05-horizon/booth-standee-sketch.jpg", alt: "Hand-drawn side view of a cardboard standee and booth structure", caption: "Standee structure sketch." },
    ],
  },
];
export const horizonFutureProject: FutureProject = { slug: "horizon-next", section: "horizon", title: "Next personal project", summary: "A space for a new experiment or personal project." };
