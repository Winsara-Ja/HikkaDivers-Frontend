import { useLanguage } from './i18n.jsx';
import { Link } from 'react-router-dom';
import { diveAreas, packageGroups } from './dive-catalog.js';

function PackageCard({ group }) {
  const { t, language } = useLanguage();
  return (
    <article className="package-card">
      {group.image && <img src={`/assets/${group.image}`} alt={t(group.imageAlt)} />}
      <div className="package-copy">
        <h2>{t(group.name)}</h2>
        <p>{t(group.description)}</p>
        <ul>{group.offers.map((offer) => <li key={offer.id}>{t(offer.name)}</li>)}</ul>
        <Link className="text-link" to={`/prices#${group.id}`}>{t('See {group} prices', { group: language === 'en' ? group.name.toLowerCase() : t(group.name) })} <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}

export function Packages() {
  const { t } = useLanguage();
  return (
    <main className="interior catalog" id="main-content">
      <header className="catalog-heading">
        <h1>{t("Packages")}<span>.</span></h1>
        <p className="page-intro">{t("Explore dive trips and courses, surfing lessons, snorkeling, fishing, and whale watching.")}</p>
        <div className="catalog-actions">
          <Link className="action" to="/prices">{t("Compare prices")} <span aria-hidden="true">↗</span></Link>
          <Link className="text-link" to="#water-activities">{t("More on the water ↓")}</Link>
        </div>
      </header>
      <div className="package-grid">
        {packageGroups.filter((group) => group.image).map((group) => <PackageCard group={group} key={group.id} />)}
      </div>
      <section className="water-packages" id="water-activities" aria-labelledby="water-title">
        <h2 id="water-title">{t("More on the water")}</h2>
        <div className="package-grid package-grid--water">
          {packageGroups.filter((group) => !group.image).map((group) => <PackageCard group={group} key={group.id} />)}
        </div>
      </section>
    </main>
  );
}

export function Prices() {
  const { t } = useLanguage();
  return (
    <main className="interior catalog" id="main-content">
      <header className="catalog-heading">
        <h1>{t("Prices")}<span>.</span></h1>
        <p className="page-intro">{t("Prices are in USD. We’ll confirm your rate and availability when we review your booking request.")}</p>
        <nav className="catalog-jumps" aria-label={t("Price categories")}>
          {packageGroups.map((group) => <Link className="text-link" key={group.id} to={`#${group.id}`}>{t(group.name)}</Link>)}
        </nav>
      </header>
      <div className="price-groups">
        {packageGroups.map((group) => (
          <section className="price-group" id={group.id} aria-labelledby={`${group.id}-title`} key={group.id}>
            <h2 id={`${group.id}-title`}>{t(group.name)}</h2>
            <ul className="price-list">
              {group.offers.map((offer) => (
                <li key={offer.id} className="price-item">
                  <span className="price-name">{t(offer.name)}</span>
                  <span className="price-amount">{offer.from && `${t('From')} `}${offer.price}{offer.fee ? <small> + ${offer.fee} {t('listed fee')}</small> : null}{offer.unit && <small> {t(offer.unit)}</small>}</span>
                  <Link className="text-link" to={`/booking?package=${offer.id}`} aria-label={t('Request {offer}', { offer: t(offer.name) })}>{t("Request")} <span aria-hidden="true">↗</span></Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

export function Locations() {
  const { t } = useLanguage();
  return (
    <main className="interior catalog" id="main-content">
      <header className="catalog-heading">
        <h1>{t("Dive locations")}<span>.</span></h1>
        <p className="page-intro">{t("Compare two Sri Lankan dive areas. Tell us where you’d like to go and we’ll confirm what we can arrange for your dates.")}</p>
      </header>
      <div className="area-grid">
        {diveAreas.map((area) => (
          <section className="area-card" key={area.id} id={area.id} aria-labelledby={`${area.id}-title`}>
            <p className="page-kicker">{t(area.coast)}</p>
            <h2 id={`${area.id}-title`}>{t(area.name)}</h2>
            <dl className="area-details">
              <div><dt>{t("Area")}</dt><dd>{t(area.location)}</dd></div>
              <div><dt>{t("Typical season")}</dt><dd>{t(area.season)}</dd></div>
            </dl>
            <h3>{t("Sites in the area")}</h3>
            <dl className="area-sites">
              {area.sites.map(([name, description]) => <div key={name}><dt>{t(name)}</dt><dd>{t(description)}</dd></div>)}
            </dl>
            <Link className="action" to={`/booking?area=${area.id}`}>{t('Ask about {area}', { area: t(area.name) })} <span aria-hidden="true">↗</span></Link>
          </section>
        ))}
      </div>
    </main>
  );
}
