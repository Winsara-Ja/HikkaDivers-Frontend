import { useLanguage } from '../i18n.jsx';
export default function Intro() {
  const { t } = useLanguage();
  return (
    <section className="scene scene--sand intro" id="intro" aria-labelledby="intro-title">
      <div className="intro-copy chapter-copy">
        <h2 id="intro-title">{t("The coast")}<br />{t("keeps going.")}</h2>
        <p>{t("Follow Hikkaduwa’s reef from the sunlit shallows toward old hulls where new life has taken hold. Tell us what you’d like to see and we’ll help you choose a dive.")}</p>
      </div>
      <div className="intro-fins" aria-hidden="true">
        <img src="/assets/basic-fins.webp" alt="" />
      </div>
    </section>
  );
}
