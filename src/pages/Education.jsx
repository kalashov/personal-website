import { useI18n } from '../i18n.jsx'

export default function Education() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('education.title')}</h1>

      <div className="grid">
        <section className="card">
          <h2>{t('education.universityTitle')}</h2>
          <p className="item-title">{t('education.university')}</p>
          <p className="muted">{t('education.school')}</p>
          <p className="muted">{t('education.major')} · {t('education.year')}</p>
        </section>

        <section className="card">
          <h2>{t('education.highSchoolTitle')}</h2>
          <p className="item-title">{t('education.highSchool')}</p>
        </section>
      </div>

      <section>
        <h2>{t('education.subjectsTitle')}</h2>
        <ul className="grid" role="list">
          {t('education.subjects').map((s, i) => (
            <li key={s.name} className="card">
              <p className="mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
