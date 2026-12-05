import { useTranslation } from 'react-i18next'

export default function ErrorState({ title, description, onRetry }) {
  const { t } = useTranslation()

  return (
    <div
      role="alert"
      className="mt-8 rounded-2xl border border-danger/30 bg-danger/5 px-6 py-10 text-center"
    >
      <h2 className="font-display text-xl tracking-tight">
        {title ?? t('common.errorTitle')}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
        {description ?? t('common.errorBody')}
      </p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-ghost mt-5">
          {t('common.retry')}
        </button>
      )}
    </div>
  )
}
