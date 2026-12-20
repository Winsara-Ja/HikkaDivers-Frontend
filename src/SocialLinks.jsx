import { useLanguage } from './i18n.jsx';
const contactNumber = '94742906169';

const channels = {
  whatsapp: {
    label: 'WhatsApp',
    action: 'Chat on WhatsApp',
    href: `https://wa.me/${contactNumber}`,
    icon: <>
      <path d="M20.7 11.7a8.7 8.7 0 0 1-12.9 7.6L3 20.6l1.3-4.7a8.7 8.7 0 1 1 16.4-4.2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.1 7.4c-.2-.4-.4-.5-.7-.5h-.6c-.3 0-.6.1-.8.4-.4.4-.6 1-.6 1.7 0 1.1.6 2.3 1.4 3.2 1.1 1.6 2.6 2.7 4.5 3.4 1.2.5 2 .6 2.6.4.7-.2 1.4-.7 1.5-1.3.1-.4.1-.8 0-.9-.3-.2-1.5-.8-1.9-1-.4-.2-.6-.1-.8.2l-.7.8c-.1.2-.3.3-.6.1a7.1 7.1 0 0 1-3.5-3c-.1-.3 0-.4.1-.6l.5-.6c.2-.2.2-.4.1-.6L9.1 7.4Z" />
    </>,
  },
  telegram: {
    label: 'Telegram',
    action: 'Chat on Telegram',
    href: `https://t.me/+${contactNumber}`,
    viewBox: '1.5 -1.3 27 27',
    icon: <path d="M21.8 3.5 2.6 11c-.8.3-.8.8-.2 1l4.9 1.6 1.9 5.8c.2.5.4.6.7.6.3 0 .5-.2.7-.4l2.6-2.5 5.1 3.7c.9.5 1.4.2 1.5-.7L23 4.6c.2-.9-.4-1.4-1.2-1.1Zm-3.5 3.8-9 8.1-.4 3.1-1.2-5.3 10.4-6.4c.4-.2.6.1.2.5Z" />,
  },
  facebook: {
    label: 'Facebook',
    action: 'Visit Hikka Divers on Facebook',
    href: 'https://www.facebook.com/share/16edvtd5Bo/',
    icon: <path d="M14 21v-8.2h2.8l.4-3.2H14v-2c0-.9.3-1.6 1.6-1.6h1.7V3.2a21 21 0 0 0-2.5-.2c-2.6 0-4.3 1.6-4.3 4.5v2.1H7.6v3.2h2.9V21H14Z" />,
  },
  instagram: {
    label: 'Instagram',
    action: 'Visit Hikka Divers on Instagram',
    href: 'https://www.instagram.com/hikka_divers/',
    icon: <>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.9" r="1.1" />
    </>,
  },
};

export default function SocialLinks({ floating = false }) {
  const { t } = useLanguage();
  const keys = floating ? ['whatsapp', 'telegram'] : ['facebook', 'instagram', 'whatsapp'];

  return (
    <nav className={`social-links${floating ? ' social-links--floating' : ''}`} aria-label={t(floating ? 'Chat with Hikka Divers' : 'Hikka Divers social links')}>
      {keys.map((key) => {
        const { label, action, href, viewBox = '0 0 24 24', icon } = channels[key];
        return (
          <a className={`social-link social-link--${key}`} key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={t(action)} title={floating ? t(action) : undefined}>
            <svg viewBox={viewBox} fill="currentColor" aria-hidden="true" focusable="false">{icon}</svg>
            {!floating && <span>{t(label)}</span>}
          </a>
        );
      })}
    </nav>
  );
}
