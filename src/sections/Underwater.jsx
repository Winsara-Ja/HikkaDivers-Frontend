import { useLanguage } from '../i18n.jsx';
export default function Underwater() {
  const { t } = useLanguage();
  return (
    <section className="scene scene--sand reel" id="reel" aria-labelledby="reel-title">
      <div className="reel-picture" aria-hidden="true">
        <img src="/assets/descent.jpg" alt="" />
        <img src="/assets/reef.jpg" alt="" />
        <img src="/assets/wreck.jpg" alt="" />
      </div>
      <div className="reel-label">
        <h2 id="reel-title">{t("Underwater in Hikka")}</h2>
        <a href="#dives" className="text-link">{t("Explore dive sites")} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
