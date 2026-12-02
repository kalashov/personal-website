import { Link } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'

const SECTIONS = ['education', 'projects', 'activities', 'plans', 'contact']

export default function Home() {
  const { t } = useI18n()

  return (
    <>
      <section className="hero">
        <div className="avatar-frame">
          <img className="avatar" src="/avatar.svg" alt="" width="128" height="128" />
        </div>
        <div>
          <h1>{t('home.name')}<span className="cursor" aria-hidden="true"></span></h1>
          <p className="role">{t('home.role')}</p>
          <p className="hero-meta mono">
            <span>{t('home.location')}</span>
            <span>{t('education.major')}</span>
          </p>
        </div>
      </section>

      <p className="lead">{t('home.intro')}</p>

      <section>
        <h2>{t('home.highlightsTitle')}</h2>
        <ul className="stats">
          {t('home.highlights').map((h) => (
            <li key={h.value}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{t('home.exploreTitle')}</h2>
        <ul className="explore">
          {SECTIONS.map((key, i) => (
            <li key={key}>
              <Link to={`/${key}`}>
                <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="explore-text">
                  <strong>{t(`nav.${key}`)}</strong>
                  <span>{t(`home.explore.${key}`)}</span>
                </span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
