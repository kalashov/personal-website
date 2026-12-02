import { useI18n } from '../i18n.jsx'

export default function Projects() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('projects.title')}</h1>

      <section>
        <h2>{t('projects.projectsTitle')}</h2>
        <ul className="list" role="list">
          {t('projects.items').map((p) => (
            <li key={p.name} className="card project">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <ul className="tags" role="list">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              {p.link && (
                <a className="button-link" href={p.link} target="_blank" rel="noopener noreferrer">
                  {t('projects.visit')} <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> ({t('newTab')})</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{t('projects.experienceTitle')}</h2>
        <ol className="timeline" role="list">
          {t('projects.experience').map((e) => (
            <li key={e.company}>
              <p className="when mono">{e.period}<br />{e.place}</p>
              <div>
                <h3>{e.company} — {e.role}</h3>
                <p>{e.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
