import PortfolioSection from "../../components/PortfolioSection";
import { innovateFutureProject, innovateProjects } from "./project-content";

export default function InnovateChapter() {
  return <PortfolioSection id="innovate" projects={innovateProjects} futureProject={innovateFutureProject} />;
}
