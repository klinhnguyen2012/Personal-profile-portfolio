import HeroChapter from "../sections/00-hero/HeroChapter";
import ChapterIndex from "../sections/00-hero/ChapterIndex";
import ProfileSection from "../sections/01-about/ProfileSection";
import { portfolioSections } from "../lib/portfolio-sections";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Khanh Linh Nguyen, back to top">
          <span className="wordmark-mark" aria-hidden="true">KL</span>
          <span>Khanh Linh Nguyen</span>
        </a>
        <nav className="top-nav" aria-label="Portfolio sections">
          {portfolioSections.map((section) => (
            <a key={section.id} href={section.id === "about" ? "/#about" : `/?chapter=${section.id}#chapter-index`}>
              <span className="nav-number">{section.number}</span>
              <span>{section.name}</span>
            </a>
          ))}
        </nav>
        <a className="header-contact" href="mailto:klinhnguyen2012@gmail.com">Contact <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main-content">
        <HeroChapter />
        <ProfileSection />
        <ChapterIndex />
      </main>
    </>
  );
}
