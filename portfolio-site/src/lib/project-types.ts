export type PortfolioSection = "learn" | "innovate" | "network" | "horizon";

export type ProjectMedia = {
  src: string;
  thumbnail?: string;
  alt: string;
  caption: string;
};

export type ProjectLink = { label: string; href: string };

export type PortfolioProject = {
  slug: string;
  section: PortfolioSection;
  category: string;
  title: string;
  summary: string;
  role?: string;
  outcome?: string;
  challenge?: string;
  contribution?: string;
  cover?: ProjectMedia;
  gallery?: ProjectMedia[];
  video?: { id: string; title: string; caption: string };
  links?: ProjectLink[];
};

export type FutureProject = {
  slug: string;
  section: PortfolioSection;
  title: string;
  summary: string;
};

