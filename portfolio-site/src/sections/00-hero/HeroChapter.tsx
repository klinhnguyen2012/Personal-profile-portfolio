import { OpeningScrollScene } from "./OpeningScrollScene";
import { currentProducts } from "./content";
import type { PortfolioSectionInfo } from "../../lib/portfolio-sections";

export default function HeroChapter({ sections }: { sections: PortfolioSectionInfo[] }) {
  return (
    <OpeningScrollScene>
      <section className="cover frame" id="top" aria-labelledby="cover-title">
        <div className="cover-content">
          <p className="cover-script" aria-hidden="true">Creative</p>
          <h1 id="cover-title">Portfolio</h1>
          <p className="cover-name">Khanh Linh Nguyen</p>
          <p className="cover-role">AI Project Management <span aria-hidden="true">·</span> Product Development</p>
          <p className="cover-tagline">Connecting business, people and technology to turn ideas into impactful AI solutions.</p>
        </div>
        <div className="cover-greeting" aria-label="Hello, I'm Linh">
          <span>Hello, I’m</span>
          <em>Linh</em>
        </div>
        <nav className="section-index" aria-label="Explore the portfolio">
          {sections.map((section) => (
            <a className="index-link" key={section.id} href={`#${section.id}`}>
              <span className="index-number">{section.number}</span>
              <span className="index-copy"><span className="index-name">{section.name}</span><span className="index-description">{section.description}</span></span>
            </a>
          ))}
        </nav>
      </section>

      <section className="current-products frame" data-opening-products aria-labelledby="current-products-title">
        <div className="current-products-heading">
          <div>
            <p className="current-products-kicker">A selection of products and prototypes</p>
            <h2 id="current-products-title">Products I’m building<span>.</span></h2>
          </div>
          <p>Ideas I’m helping shape through product analysis, design, and testing.</p>
        </div>
        <div className="current-products-grid">
          {currentProducts.map((product, index) => (
            <a className="current-product-card" href={product.href} key={product.name} target={product.href.startsWith("/") ? undefined : "_blank"} rel={product.href.startsWith("/") ? undefined : "noreferrer"} aria-label={`Open ${product.name} — ${product.kind}`}>
              <span className="current-product-number">0{index + 1}</span>
              <span className="current-product-kind">{product.kind}<span aria-hidden="true"> ↗</span></span>
              <span className="current-product-name">{product.name}</span>
              <span className="current-product-role">{product.role}</span>
            </a>
          ))}
        </div>
      </section>
    </OpeningScrollScene>
  );
}
