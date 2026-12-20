import { useLanguage } from '../i18n.jsx';
const experiences = [
  { name: 'Try scuba', image: 'descent.jpg', detail: 'Start with an instructor and find out what breathing underwater feels like.' },
  { name: 'Follow the reef', image: 'reef.jpg', detail: 'Follow coral ledges and see what’s sheltering between them.' },
  { name: 'Look for wildlife', image: 'sri-lanka-turtle-photo.webp', detail: 'Ask your guide where you might spot turtles, rays or shoaling fish.' },
  { name: 'Explore a wreck', image: 'wreck.jpg', detail: 'Find out which wrecks suit your experience and the conditions.' },
  { name: 'Return to diving', image: 'boat-entry-photo.webp', detail: 'Tell us when you last dived so we can plan at a pace that fits.' },
  { name: 'Plan with a guide', image: 'guided-dive-photo.webp', detail: 'Share your dates and what you’re curious about. We’ll talk through your options.' },
];

export default function DiveExperiences() {
  const { t } = useLanguage();
  return (
    <section className="scene scene--kelp services" id="experiences" aria-labelledby="services-title">
      <div className="service-copy">
        <h2 id="services-title">{t("Make it your dive.")}</h2>
        <ul className="service-list">
          {experiences.map(({ name, detail }) => <li key={name} data-detail={t(detail)}>{t(name)}</li>)}
        </ul>
        <p className="service-detail">{t(experiences[0].detail)}</p>
      </div>
      <div className="service-stage" aria-hidden="true">
        {experiences.map(({ name, image }) => <img key={name} className="service-frame" src={`/assets/${image}`} alt="" />)}
      </div>
    </section>
  );
}
