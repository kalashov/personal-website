import { useI18n } from '../i18n.jsx'

export default function Plans() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('plans.title')}</h1>
      <p className="lead">{t('plans.intro')}</p>
      <ul className="grid">
        {t('plans.items').map((p) => (
          <li key={p.title} className="card">
            <h2>{p.title}</h2>
            <p>{p.desc}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
