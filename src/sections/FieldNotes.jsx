import { useLanguage } from '../i18n.jsx';
const notes = [
  { title: 'What happens on a first dive', href: '#process', image: 'descent.jpg' },
  { title: 'Reef, wreck or somewhere shallow', href: '#dives', image: 'reef.jpg' },
  { title: 'What to ask before you book', href: '#questions', image: 'hikkaduwa-reef-photo.webp' },
];

export default function FieldNotes() {
  const { t } = useLanguage();
  return (
    <section className="scene scene--sand field-notes" id="notes" aria-labelledby="notes-title">
      <h2 id="notes-title">{t("Field notes")}</h2>
      <div className="notes-grid">
        {notes.map(({ title, href, image }) => (
          <a href={href} key={title}>
            <img src={`/assets/${image}`} alt="" />
            <span>{t(title)} <b aria-hidden="true">↗</b></span>
          </a>
        ))}
      </div>
    </section>
  );
}
