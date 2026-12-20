import { useLanguage } from '../i18n.jsx';
const steps = [
  { title: 'Meet', image: 'basic-tank.webp', alt: '', detail: 'Tell us about your experience and what you want to see.' },
  { title: 'Prepare', image: 'basic-wetsuit.webp', alt: 'Black rental wetsuit with red shoulders', detail: 'Go over the gear and dive plan with your guide.' },
  { title: 'Descend', image: 'basic-regulator.webp', alt: 'Scuba regulator with black and yellow hoses', detail: 'Take your time as the reef comes into view.' },
  { title: 'Surface', image: 'basic-fins.webp', alt: 'Pair of orange scuba fins', detail: 'Share what you saw and ask about your next dive.' },
];

export default function FirstDive() {
  const { t } = useLanguage();
  return (
    <section className="scene process" id="process" aria-labelledby="process-title">
      <div className="process-heading">
        <h2 id="process-title">{t("Your first dive")}</h2>
        <p>{t("From meeting your guide to coming back to shore.")}</p>
      </div>
      <div className="process-word" aria-hidden="true">{t(steps[0].title)}</div>
      <div className="instruments">
        {steps.map(({ title, image, alt, detail }, index) => (
          <div className={index === 0 ? 'instrument' : 'instrument instrument--gear'} key={title}>
            <img src={`/assets/${image}`} alt={t(alt)} />
            <div>
              <h3>{t(title)}</h3>
              <p>{t(detail)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
