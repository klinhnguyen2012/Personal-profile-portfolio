import Toolbox from "./Toolbox";
import { profileContent } from "./profile-content";

export default function ProfileSection() {
  return (
    <section className="portfolio-section frame section-about" id="about" aria-labelledby="about-title">
      <div className="section-meta"><span>01 / 05</span><span>About</span></div>
      <h2 id="about-title" className="profile-title">Who is Linh?<span className="heading-period">.</span></h2>

      <div className="profile-content">
        <div className="profile-summary">
          <div className="profile-introduction" data-reveal>
            <h3>{profileContent.introduction.title}</h3>
            <p>{profileContent.introduction.description}</p>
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
