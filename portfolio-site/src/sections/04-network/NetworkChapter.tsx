import PortfolioSection from "../../components/PortfolioSection";
import { networkFutureProject, networkProjects } from "./project-content";

export default function NetworkChapter() {
  return <PortfolioSection id="network" projects={networkProjects} futureProject={networkFutureProject} />;
}
