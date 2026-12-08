import Link from "next/link";
import ProfileSection from "../../sections/01-about/ProfileSection";

export default function AboutPage() {
  return (
    <main className="about-detail-page">
      <Link className="about-detail-back" href="/#chapter-index">Back to LINH</Link>
      <ProfileSection />
      <div className="about-detail-contact" aria-label="Contact Linh">
        <a href="mailto:klinhnguyen2012@gmail.com">klinhnguyen2012@gmail.com</a>
        <a href="tel:+84912716969">+84 912 716 969</a>
      </div>
    </main>
  );
}
