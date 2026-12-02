import { Link } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'

export default function NotFound() {
  const { t } = useI18n()

  return (
    <div className="not-found">
      <p className="code" aria-hidden="true">404</p>
      <h1>{t('notFound.title')}</h1>
      <p className="lead">{t('notFound.text')}</p>
      <p>
        <Link className="button-link" to="/"><span aria-hidden="true">←</span> {t('notFound.back')}</Link>
      </p>
    </div>
  )
}
