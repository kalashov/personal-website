import { useI18n } from '../i18n.jsx'

export default function Activities() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('activities.title')}</h1>

      <section>
        <h2>{t('activities.achievementsTitle')}</h2>
        <ol className="timeline" role="list">
          {t('activities.achievements').map((a) => (
            <li key={a.year + a.title}>
              <p className="when mono">{a.year}</p>
              <div>
                <h3>{a.title}</h3>
                <p>{a.result}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>{t('activities.extraTitle')}</h2>
        <ul className="grid" role="list">
          {t('activities.extra').map((x) => (
            <li key={x.title} className="card">
              <h3>{x.title}</h3>
              <p>{x.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{t('activities.hobbiesTitle')}</h2>
        <ul className="grid" role="list">
          {t('activities.hobbies').map((h) => (
            <li key={h.title} className="card">
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
