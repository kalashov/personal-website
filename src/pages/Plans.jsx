import { useI18n } from '../i18n.jsx'

export default function Plans() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('plans.title')}</h1>
      <p className="lead">{t('plans.intro')}</p>
      <ul className="grid" role="list">
        {t('plans.items').map((p, i) => (
          <li key={p.title} className="card">
            <p className="mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
            <h2>{p.title}</h2>
            <p>{p.desc}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
