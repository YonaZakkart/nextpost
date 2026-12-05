import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFoundPage() {
  const { t } = useTranslation()
  useDocumentTitle(t('meta.notFound'))

  return (
    <div className="shell py-24 text-center">
      <p className="font-display text-7xl text-accent/80 sm:text-8xl">404</p>
      <h1 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">
        {t('notFound.title')}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
        {t('notFound.description')}
      </p>
      <Link to="/" className="btn btn-primary mt-8">
        {t('notFound.cta')}
      </Link>
    </div>
  )
}
