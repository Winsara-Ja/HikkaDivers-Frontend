import { useLanguage } from './i18n.jsx';
import { Link } from 'react-router-dom';
import SocialLinks from './SocialLinks.jsx';

export function About() {
  const { t } = useLanguage();
  return (
    <main className="interior interior--about" id="main-content">
      <section className="page-grid">
        <div>
          <p className="page-kicker">{t("Hikkaduwa, Sri Lanka")}</p>
          <h1>{t("Dive with the local team")}<span>.</span></h1>
          <p className="page-intro">{t("Explore the reefs and wrecks off Hikkaduwa with Hikka Divers. We help you choose a dive that fits your experience, your interests, and the sea conditions on the day.")}</p>
          <Link className="action" to="/booking">{t("Request a booking")} <span aria-hidden="true">↗</span></Link>
        </div>
        <figure className="page-image">
          <img src="/assets/boat-entry-photo.webp" alt={t("Scuba divers entering the water from a dive boat")} />
        </figure>
      </section>
      <section className="page-grid page-grid--notes" aria-label={t("Diving with Hikka Divers")}>
        <div><h2>{t("Take your first breath underwater.")}</h2><p>{t("Tell us if you’re new to scuba. We’ll explain what an instructor-led first dive involves.")}</p></div>
        <div><h2>{t("Find a route that suits you.")}</h2><p>{t("From shallow coral ledges to wreck dives, share what you’d like to see and when you last dived.")}</p><Link className="text-link" to="/#dives">{t("Explore dive sites ↗")}</Link></div>
      </section>
    </main>
  );
}

const diveCentreCoordinates = '6.132121,80.102204';
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(diveCentreCoordinates)}&z=16&output=embed`;
const mapDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(diveCentreCoordinates)}`;

export function Contact() {
  const { t, language } = useLanguage();
  return (
    <main className="interior" id="main-content">
      <section className="page-grid">
        <div>
          <p className="page-kicker">{t("Hikkaduwa, Sri Lanka")}</p>
          <h1>{t("Contact us")}<span>.</span></h1>
          <p className="page-intro">{t("Ask about dive sites, gear, or what to expect on your first dive.")}</p>
          <a className="contact-email" href="mailto:hikkadivers@gmail.com">hikkadivers@gmail.com <span aria-hidden="true">↗</span></a>
          <SocialLinks />
          <p className="page-intro">{t("Already have dates in mind? Send them with your group size and dive experience.")}</p>
          <Link className="action" to="/booking">{t("Request a booking")} <span aria-hidden="true">↗</span></Link>
        </div>
        <figure className="page-image">
          <img src="/assets/guided-dive-photo.webp" alt={t("A scuba diver following a reef underwater")} />
        </figure>
      </section>
      <section className="page-grid contact-location" id="location" aria-labelledby="location-title">
        <div>
          <h2 id="location-title">{t("Find us in Hikkaduwa.")}</h2>
          <address>{t("25/2 Pannamgoda, behind the Janasalu Center")}<br />{t("Hikkaduwa 80240, Sri Lanka")}</address>
          <a className="action" href={mapDirections} target="_blank" rel="noopener noreferrer">
            {t('Get directions')} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <iframe className="contact-map" title={t("Map of Hikka Divers in Pannamgoda, Hikkaduwa")} src={`${mapEmbed}&hl=${language}`} loading="lazy" referrerPolicy="no-referrer" />
      </section>
    </main>
  );
}

export function NotFound() {
  const { t } = useLanguage();
  return (
    <main className="interior" id="main-content">
      <p className="page-kicker">{t("Page unavailable")}</p>
      <h1>{t("Back to the surface")}<span>.</span></h1>
      <p className="page-intro">{t("We couldn’t find that page.")}</p>
      <Link className="action" to="/">{t("Return home")} <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
