import PortfolioSection from "../../components/PortfolioSection";
import { horizonFutureProject, horizonProjects } from "./project-content";

export default function HorizonChapter() {
  return <PortfolioSection id="horizon" projects={horizonProjects} futureProject={horizonFutureProject} />;
}
