import { useI18n } from '../i18n.jsx'

export default function Education() {
  const { t } = useI18n()

  return (
    <>
      <h1>{t('education.title')}</h1>

      <section className="card">
        <h2>{t('education.universityTitle')}</h2>
        <p className="item-title">{t('education.university')}</p>
        <p>{t('education.school')}</p>
        <p>{t('education.major')} · {t('education.year')}</p>
      </section>

      <section className="card">
        <h2>{t('education.highSchoolTitle')}</h2>
        <p className="item-title">{t('education.highSchool')}</p>
      </section>

      <section>
        <h2>{t('education.subjectsTitle')}</h2>
        <ul className="grid">
          {t('education.subjects').map((s) => (
            <li key={s.name} className="card">
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
