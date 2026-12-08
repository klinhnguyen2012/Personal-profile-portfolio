import Toolbox from "./Toolbox";
import { profileContent } from "./profile-content";
import Image from "next/image";

export default function ProfileSection() {
  return (
    <section className="portfolio-section frame section-about" id="about" aria-labelledby="about-title">
      <div className="section-meta"><span>01 / 05</span><span>About</span></div>
      <div className="profile-cover">
        <div className="profile-cover-copy">
          <p className="profile-cover-kicker">A closer look</p>
          <h1 id="about-title" className="profile-title">Who is Linh?<span className="heading-period">.</span></h1>
          <p>Project management, business analysis and product development grounded in digital marketing.</p>
        </div>
        <figure className="profile-cover-image">
          <Image src="/01-about/about-cover.jpg" alt="Linh at RMIT University Vietnam" fill sizes="(max-width: 40rem) 90vw, (max-width: 72rem) 42vw, 34vw" loading="eager" />
          <figcaption>RMIT University Vietnam</figcaption>
        </figure>
      </div>

      <div className="profile-content">
        <div className="profile-summary">
          <div className="profile-introduction" data-reveal>
            <h3>{profileContent.introduction.title}</h3>
            <p>{profileContent.introduction.description}</p>
          </div>

          <div className="profile-capabilities" aria-label="Project and AI capabilities" data-reveal>
            {profileContent.capabilityGroups.map((group) => (
              <article key={group.label}>
                <h3>{group.label}</h3>
                <p>{group.detail}</p>
              </article>
            ))}
          </div>

          <div className="profile-bento">
            <article className="profile-bento-card profile-role-card" data-reveal>
              <span className="fact-label">Current role</span>
              <h3>{profileContent.currentRole.title} <span>{profileContent.currentRole.focus}</span></h3>
              <p className="profile-company">{profileContent.currentRole.company}</p>
              <p>{profileContent.currentRole.description}</p>
            </article>

            <article className="profile-bento-card" data-reveal>
              <span className="fact-label">Core competencies</span>
              <ul className="profile-competencies">
                {profileContent.competencies.map((competency) => <li key={competency}>{competency}</li>)}
              </ul>
            </article>

            <article className="profile-bento-card profile-education-card" data-reveal>
              <span className="fact-label">Education</span>
              <h3>{profileContent.education.institution}</h3>
              <p>{profileContent.education.degree} <span aria-hidden="true">·</span> {profileContent.education.dates}</p>
            </article>

            <article className="profile-bento-card profile-personal-card" data-reveal>
              <span className="fact-label">Personal</span>
              {profileContent.personal.map((fact) => <p key={fact.label}><strong>{fact.label}</strong> {fact.value}</p>)}
            </article>
          </div>
        </div>

        <Toolbox />
      </div>
    </section>
  );
}
