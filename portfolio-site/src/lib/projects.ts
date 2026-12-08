import { learnFutureProject, learnProjects } from "../sections/02-learn/project-content";
import { innovateFutureProject, innovateProjects } from "../sections/03-innovate/project-content";
import { networkFutureProject, networkProjects } from "../sections/04-network/project-content";
import { horizonFutureProject, horizonProjects } from "../sections/05-horizon/project-content";
import type { FutureProject, PortfolioProject } from "./project-types";

export type { CompetitionRecognition, FutureProject, PortfolioProject, PortfolioSection, ProjectLink, ProjectMedia } from "./project-types";

export const projects: PortfolioProject[] = [
  ...learnProjects,
  ...innovateProjects,
  ...networkProjects,
  ...horizonProjects,
];

export const futureProjects: FutureProject[] = [
  learnFutureProject,
  innovateFutureProject,
  networkFutureProject,
  horizonFutureProject,
];

export const allProjectSlugs = [
  ...projects.map(({ slug }) => slug),
  ...futureProjects.map(({ slug }) => slug),
];
