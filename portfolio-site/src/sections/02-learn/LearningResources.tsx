import Link from "next/link";
import { additionalTraining, learningCertificates } from "./content";

export { learningCertificates } from "./content";

export default function LearningResources() {
  return (
    <section className="learning-resources" aria-labelledby="learning-resources-title">
      <div className="learning-resources-heading">
        <div><p className="project-overline">Further study</p><h3 id="learning-resources-title">Certificates &amp; related work.</h3></div>
        <p>Selected course certificates and links to related project work.</p>
      </div>
      <div className="learning-resource-columns">
        <Link className="learning-resource-link" href="/projects/ahafood-ai">Figma screens · AhaFood.ai <span aria-hidden="true">↗</span></Link>
        <Link className="learning-resource-link" href="/projects/eucerin-skin-diary">Video work · Eucerin Skin Diary <span aria-hidden="true">↗</span></Link>
      </div>
      <ul className="certificate-list">
        {learningCertificates.map((certificate) => (
          <li key={certificate.href}><a href={certificate.href} target="_blank" rel="noreferrer"><span className="certificate-name">{certificate.label}</span><span className="certificate-date">{certificate.date}</span><span className="certificate-arrow" aria-hidden="true">↗</span></a></li>
        ))}
      </ul>
      <div className="training-list" aria-labelledby="ai-training-title">
        <h4 id="ai-training-title">AI training &amp; certifications</h4>
        <ul>{additionalTraining.map((training) => <li key={training.name}><strong>{training.name}</strong><span>{training.detail}</span></li>)}</ul>
      </div>
    </section>
  );
}
