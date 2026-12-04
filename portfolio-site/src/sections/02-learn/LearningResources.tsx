import Link from "next/link";

const certificates = [
  { label: "UI Design · Figma", date: "16 Nov 2025", href: "https://colorme.vn/digitalcertificate/152449" },
  { label: "Adobe Premiere", date: "19 Oct 2025", href: "https://colorme.vn/digitalcertificate/151423" },
  { label: "Adobe Photoshop", date: "27 Jul 2025", href: "https://colorme.vn/digitalcertificate/147623" },
  { label: "Adobe Illustrator", date: "24 Aug 2025", href: "https://colorme.vn/digitalcertificate/149255" },
];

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
        {certificates.map((certificate) => (
          <li key={certificate.href}><a href={certificate.href} target="_blank" rel="noreferrer"><span className="certificate-name">{certificate.label}</span><span className="certificate-date">{certificate.date}</span><span className="certificate-arrow" aria-hidden="true">↗</span></a></li>
        ))}
      </ul>
    </section>
  );
}
