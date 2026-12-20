import { useLanguage } from '../i18n.jsx';
import { Link } from 'react-router-dom';

export default function LocalTeam() {
  const { t } = useLanguage();
  return (
    <section className="scene about" id="about" aria-labelledby="about-title">
      <div className="about-words">
        <h2 id="about-title">{t("Under the surface.")}</h2>
        <p aria-hidden="true">{t("Closer to the reef.")}</p>
      </div>
      <img className="about-object" src="/assets/black-mask-clear.webp" alt="" />
      <div className="about-card">
        <div className="about-brief chapter-copy">
          <h3>{t("Dive with the local team.")}</h3>
          <p>{t("Tell your guide what you’re curious about and how much time you’ve spent underwater. We’ll plan around your experience.")}</p>
          <Link className="text-link" to="/about">{t("About Hikka Divers ↗")}</Link>
          <dl className="about-counts">
            <div><dt data-count="6">6</dt><dd>{t("ways to plan a dive")}</dd></div>
            <div><dt data-count="4">4</dt><dd>{t("steps from shore to water")}</dd></div>
          </dl>
        </div>
        <img src="/assets/boat-entry-photo.webp" alt={t("Divers stepping off a dive boat")} />
      </div>
    </section>
  );
}
