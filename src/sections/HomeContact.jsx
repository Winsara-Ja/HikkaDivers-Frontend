import { useLanguage } from '../i18n.jsx';
import { Link } from 'react-router-dom';

export default function HomeContact() {
  const { t } = useLanguage();
  return (
    <footer className="scene scene--kelp contact" id="shore" aria-labelledby="contact-title">
      <div className="contact-copy chapter-copy">
        <h2 id="contact-title">{t("See you")}<br />{t("underwater.")}</h2>
        <p>{t("Share your dates, group size and dive experience to start planning.")}</p>
        <Link className="action" to="/booking">{t("Request a booking")} <span aria-hidden="true">↗</span></Link>
        <Link className="text-link" to="/contact">{t("Contact us")}</Link>
        <a className="text-link return" href="#surface">{t("Back to the surface ↑")}</a>
      </div>
      <img className="footer-object" src="/assets/basic-jacket.webp" alt="" />
    </footer>
  );
}
