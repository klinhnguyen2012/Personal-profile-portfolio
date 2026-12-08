import PortfolioSection from "../../components/PortfolioSection";
import { innovateCompetitions, innovateFutureProject, innovateShowcaseProjects } from "./project-content";

export default function InnovateChapter() {
  return <PortfolioSection id="innovate" projects={innovateShowcaseProjects} competitions={innovateCompetitions} futureProject={innovateFutureProject} />;
}
