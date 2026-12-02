import { Link } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'

const SECTIONS = ['education', 'projects', 'activities', 'plans', 'contact']

export default function Home() {
  const { t } = useI18n()

  return (
    <>
      <section className="hero">
        <img className="avatar" src="/avatar.svg" alt="" width="112" height="112" />
        <div>
          <h1>{t('home.name')}</h1>
          <p className="role">{t('home.role')}</p>
          <p className="muted">{t('home.location')}</p>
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
          {SECTIONS.map((key) => (
            <li key={key}>
              <Link to={`/${key}`}>
                <strong>{t(`nav.${key}`)}</strong>
                <span>{t(`home.explore.${key}`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
