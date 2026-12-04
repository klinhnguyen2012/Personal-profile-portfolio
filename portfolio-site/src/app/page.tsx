import HeroChapter from "../sections/00-hero/HeroChapter";
import LearnChapter from "../sections/02-learn/LearnChapter";
import { LearnScrollRestorer } from "../sections/02-learn/LearnNavigation";
import ProfileSection from "../sections/01-about/ProfileSection";
import InnovateChapter from "../sections/03-innovate/InnovateChapter";
import NetworkChapter from "../sections/04-network/NetworkChapter";
import HorizonChapter from "../sections/05-horizon/HorizonChapter";
import { portfolioSections } from "../lib/portfolio-sections";

export default function Home() {
  return (
    <>
      <LearnScrollRestorer />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Khanh Linh Nguyen, back to top">
          <span className="wordmark-mark" aria-hidden="true">KL</span>
          <span>Khanh Linh Nguyen</span>
        </a>
        <nav className="top-nav" aria-label="Portfolio sections">
          {portfolioSections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              <span className="nav-number">{section.number}</span>
              <span>{section.name}</span>
            </a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main-content">
        <HeroChapter sections={portfolioSections} />

        <ProfileSection />
        <LearnChapter />
        <InnovateChapter />
        <NetworkChapter />
        <HorizonChapter />

        <section className="contact-section frame" id="contact" aria-labelledby="contact-title">
          <div className="contact-callout">
            <p className="project-overline">05 / 05 · Contact</p>
            <h2 id="contact-title"><span>Let’s build</span><em>something next.</em></h2>
            <p className="contact-availability"><span aria-hidden="true" />Open to Product Manager and Business Analyst opportunities.</p>
            <a className="contact-email-button" href="mailto:klinhnguyen2012@gmail.com">Send me an email <span aria-hidden="true">↗</span></a>
          </div>
          <div className="contact-column">
            <h3>Reach me</h3>
            <a href="mailto:klinhnguyen2012@gmail.com">klinhnguyen2012@gmail.com</a>
            <a href="tel:+84912716969">+84 912 716 969</a>
            <span>Ho Chi Minh City, Vietnam</span>
          </div>
          <nav className="contact-column contact-explore" aria-label="Explore portfolio">
            <h3>Explore</h3>
            <a href="#about">Who is Linh?</a>
            <a href="#network">Experience</a>
            <a href="#innovate">Selected work</a>
            <a href="#learn">Education</a>
          </nav>
        </section>

        <footer className="site-footer frame">
          <span className="footer-signature" aria-hidden="true">KL</span>
          <span>© 2026 Khanh Linh Nguyen</span>
          <span className="footer-note">Made with curiosity</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </footer>
      </main>
    </>
  );
}
