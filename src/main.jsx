import { LanguageProvider, languages, useLanguage } from './i18n.jsx';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, matchPath, useLocation } from 'react-router-dom';
import Home from './Home.jsx';
import { About, Contact, NotFound } from './pages.jsx';
import Booking from './Booking.jsx';
import Admin from './Admin.jsx';
import { Locations, Packages, Prices } from './DiveCatalog.jsx';
import '../styles.css';
import './pages.css';

function CatalogLinks({ onClick }) {
  const { t } = useLanguage();
  return <>
    <NavLink to="/packages" onClick={onClick}>{t("Packages")}</NavLink>
    <NavLink to="/prices" onClick={onClick}>{t("Prices")}</NavLink>
    <NavLink to="/locations" onClick={onClick}>{t("Locations")}</NavLink>
  </>;
}

function Site() {
  const { t, language, changeLanguage } = useLanguage();
  const { pathname, hash } = useLocation();
  const onHome = pathname === '/';
  const menu = useRef(null);

  useLayoutEffect(() => {
    if (!onHome) {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    }
    menu.current.open = false;
  }, [pathname, hash, onHome]);

  function closeMenu() {
    menu.current.open = false;
  }

  return (
    <>
      <a className="skip" href={onHome ? '#intro' : '#main-content'}>{t(onHome ? 'Skip to the dive' : 'Skip to content')}</a>
      <header className="site-header">
        {onHome ? <a className="brand" href="#surface">Hikka <span>Divers</span></a>
          : <Link className="brand" to="/">Hikka <span>Divers</span></Link>}
        <nav className="desktop-nav" aria-label={t("Main navigation")}>
          <CatalogLinks />
          <NavLink to="/about">{t("About")}</NavLink>
          <NavLink to="/contact">{t("Contact")}</NavLink>
        </nav>
        <div className="header-tools">
          <details className="mobile-nav" ref={menu}>
            <summary>{t("Menu")}</summary>
            <nav aria-label={t("Mobile navigation")}>
              <CatalogLinks onClick={closeMenu} />
              <NavLink to="/about" onClick={closeMenu}>{t("About")}</NavLink>
              <NavLink to="/contact" onClick={closeMenu}>{t("Contact")}</NavLink>
            </nav>
          </details>
          <label className="language-picker">
            <span aria-hidden="true">{language.toUpperCase()}</span>
            <select aria-label={t('Language')} value={language} onChange={(event) => changeLanguage(event.target.value)}>
              {Object.entries(languages).map(([code, label]) => <option key={code} value={code} lang={code}>{label}</option>)}
            </select>
          </label>
          <Link className="action header-action" to="/booking">{t("Plan a dive")} <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
      <Outlet />
      {!onHome && <footer className="page-footer">
        <Link className="brand" to="/">Hikka <span>Divers</span></Link>
        <div><CatalogLinks /><NavLink to="/about">{t("About")}</NavLink><NavLink to="/contact">{t("Contact")}</NavLink><NavLink to="/admin">{t("Staff sign in")}</NavLink></div>
      </footer>}
    </>
  );
}

function App() {
  const { t, language } = useLanguage();
  const { pathname } = useLocation();
  const onAdmin = Boolean(matchPath('/admin', pathname));

  useLayoutEffect(() => {
    if (onAdmin) window.scrollTo(0, 0);
  }, [onAdmin]);

  useLayoutEffect(() => { document.documentElement.lang = onAdmin ? 'en' : language; }, [onAdmin, language]);

  useEffect(() => {
    const title = { '/': 'Beneath Hikkaduwa', '/about': 'About', '/contact': 'Contact us', '/booking': 'Request a booking', '/packages': 'Packages', '/prices': 'Prices', '/locations': 'Dive locations' };
    document.title = `Hikka Divers — ${onAdmin ? 'Booking inbox' : t(title[pathname] || 'Page unavailable')}`;
  }, [onAdmin, pathname, language, t]);

  return (
    <Routes>
      <Route path="/admin" element={<Admin />} />
      <Route element={<Site />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/prices" element={<Prices />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

createRoot(document.getElementById('root')).render(<BrowserRouter><LanguageProvider><App /></LanguageProvider></BrowserRouter>);
