import { OpeningScrollScene } from "./OpeningScrollScene";

export default function HeroChapter() {
  return (
    <OpeningScrollScene>
      <section className="cover frame" id="top" aria-labelledby="cover-title" data-hero-visual>
        <h1 className="visually-hidden" id="cover-title">Khanh Linh Nguyen — Portfolio</h1>
        <span className="hero-orbit" aria-hidden="true" />
        <span className="hero-number" aria-hidden="true">01</span>
        <span className="hero-location" aria-hidden="true">HANOI · VIETNAM</span>
        <p className="hero-edition" aria-hidden="true">PORTFOLIO <span>·</span> 2026</p>
        <div className="hero-scroll-cue" aria-hidden="true">
          <span className="hero-scroll-line" />
          <span>Scroll to explore</span>
        </div>
      </section>
    </OpeningScrollScene>
  );
}
