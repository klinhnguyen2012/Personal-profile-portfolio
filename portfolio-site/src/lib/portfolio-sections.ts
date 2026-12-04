export type PortfolioSectionInfo = {
  id: "about" | "learn" | "innovate" | "network" | "horizon";
  number: string;
  name: string;
  description: string;
};

export const portfolioSections: PortfolioSectionInfo[] = [
  { id: "about", number: "01", name: "Who is Linh?", description: "RMIT Digital Marketing graduate, bringing customer insight and structured thinking to product management and business analysis." },
  { id: "learn", number: "02", name: "Learn", description: "Coursework and academic projects that shaped my approach." },
  { id: "innovate", number: "03", name: "Innovate", description: "Product and business challenges explored through research, strategy, and teamwork." },
  { id: "network", number: "04", name: "Network", description: "Experience built through internships and collaboration." },
  { id: "horizon", number: "05", name: "Horizon", description: "Personal projects, experiments, and what I want to explore next." },
];
