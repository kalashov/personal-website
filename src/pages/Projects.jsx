import { useI18n } from '../i18n.jsx'

export default function Projects() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('projects.title')}</h1>

      <section>
        <h2>{t('projects.projectsTitle')}</h2>
        <ul className="list">
          {t('projects.items').map((p) => (
            <li key={p.name} className="card">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <ul className="tags">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  {t('projects.visit')} ↗<span className="visually-hidden"> ({t('newTab')})</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{t('projects.experienceTitle')}</h2>
        <ol className="timeline">
          {t('projects.experience').map((e) => (
            <li key={e.company}>
              <p className="muted">{e.period} · {e.place}</p>
              <h3>{e.company} — {e.role}</h3>
              <p>{e.desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
