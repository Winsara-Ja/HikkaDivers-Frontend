import { useLanguage } from '../i18n.jsx';
import { Link } from 'react-router-dom';

const routes = [
  { title: 'Coral ledges', image: 'reef.jpg', alt: 'A turtle cruising beside a tropical reef' },
  { title: 'Wreck dives', image: 'wreck.jpg', alt: 'The bow of an underwater wreck' },
  { title: 'First dives', image: 'descent.jpg', alt: 'A diver heading into clear blue water' },
  { title: 'Shallow reef', image: 'hikkaduwa-reef-photo.webp', alt: 'Sunlight over Hikkaduwa’s reef' },
  { title: 'Wildlife dives', image: 'sri-lanka-turtle-photo.webp', alt: 'A sea turtle swimming in Sri Lankan waters' },
  { title: 'Guided dives', image: 'guided-dive-photo.webp', alt: 'A diver following the edge of a reef' },
];

export default function DiveRoutes() {
  const { t } = useLanguage();
  return (
    <section className="scene scene--sand work" id="dives" aria-labelledby="dives-title">
      <div className="work-track">
        <div className="work-lead chapter-copy">
          <h2 id="dives-title">{t("Pick your route.")}</h2>
          <p>{t("Ask what suits your experience and the day’s conditions.")}</p>
        </div>
        {routes.map(({ title, image, alt }) => (
          <figure key={title}>
            <img src={`/assets/${image}`} alt={t(alt)} />
            <figcaption>{t(title)}</figcaption>
          </figure>
        ))}
        <div className="work-lead chapter-copy">
          <p>{t("Choose a route with the team.")}</p>
          <Link className="text-link" to="/packages">{t("Compare dive packages")} <span aria-hidden="true">↗</span></Link>
          <Link className="text-link" to="/booking">{t("Plan a dive")} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="work-coda" aria-hidden="true">
        <p>{t("Look closer")}</p>
        <p>{t("Go deeper")}</p>
        <p>{t("Take it slow")}</p>
        <p>{t("Come back up")}</p>
      </div>
    </section>
  );
}
