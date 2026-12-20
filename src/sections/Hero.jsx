import { useLanguage } from '../i18n.jsx';
export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="scene hero" id="surface" aria-labelledby="surface-title">
      <div className="hero-photo" aria-hidden="true">
        <img src="/assets/two-divers-cover.webp" alt="" fetchPriority="high" />
      </div>
      <div className="hero-cover" aria-hidden="true" />
      <div className="power-up" aria-hidden="true"><i /></div>
      <div className="hero-title">
        <h1 id="surface-title">{t("Go")}<br />{t("below")}<span>.</span></h1>
        <p className="hero-deck">{t("Guided reef dives, wrecks and first dives in Hikkaduwa, Sri Lanka.")}</p>
        <a className="action" href="#dives">{t("Find your dive")} <span aria-hidden="true">↘</span></a>
      </div>
      <div className="ticker" aria-hidden="true">
        <div>
          <span>{t("From shore to seabed")}</span>
          <span>{t("Dive Hikkaduwa")}</span>
          <span>{t("From shore to seabed")}</span>
          <span>{t("Dive Hikkaduwa")}</span>
        </div>
      </div>
      <div className="mask" aria-hidden="true">
        <img src="/assets/black-mask-clear.webp" alt="" />
      </div>
    </section>
  );
}
