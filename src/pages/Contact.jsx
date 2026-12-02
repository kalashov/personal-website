import { useI18n } from '../i18n.jsx'

const EMAIL = 'ramazan131005@gmail.com'

const PROFILES = [
  { name: 'GitHub', url: 'https://github.com/kalashov' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ramazan-perdebay-574aa91a8' },
  { name: 'Codeforces', url: 'https://codeforces.com/profile/MagnusCarlsen321_alt' },
]

export default function Contact() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('contact.title')}</h1>
      <p className="lead">{t('contact.intro')}</p>

      <ul className="contacts" role="list">
        <li>
          <span className="muted">{t('contact.email')}</span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </li>
        {PROFILES.map((p) => (
          <li key={p.name}>
            <span className="muted">{p.name}</span>
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              {p.url.replace('https://', '').replace('www.', '')} <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> ({t('newTab')})</span>
            </a>
          </li>
        ))}
      </ul>

      <section className="card privacy">
        <h2>{t('contact.privacyTitle')}</h2>
        <p>{t('contact.privacy')}</p>
      </section>
    </>
  )
}
