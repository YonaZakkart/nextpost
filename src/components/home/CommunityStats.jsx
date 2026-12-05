import { useTranslation } from 'react-i18next'

export default function CommunityStats({ users, posts, onRetry }) {
  const { t, i18n } = useTranslation()

  const isLoading = users.isLoading || posts.isLoading
  const isError = users.isError || posts.isError
  const numberFormat = new Intl.NumberFormat(i18n.resolvedLanguage ?? 'en')

  const companies = users.data
    ? new Set(users.data.map((user) => user.company.name)).size
    : null

  const stats = [
    { key: 'members', value: users.data?.length ?? null },
    { key: 'stories', value: posts.data?.length ?? null },
    { key: 'companies', value: companies },
  ]

  return (
    <section
      aria-label={t('home.stats.label')}
      className="mt-16 border-t border-line/70 pt-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
          {t('home.stats.label')}
        </h2>
        <span className="flex items-center gap-2 text-[11px] text-muted">
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${isError ? 'bg-danger' : 'bg-success'}`}
          />
          {isError ? t('home.stats.offline') : t('home.stats.live')}
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {stats.map(({ key, value }) => (
          <div key={key} className="bg-surface px-6 py-6">
            <dt className="text-xs text-muted">{t(`home.stats.${key}`)}</dt>
            <dd className="mt-2 font-display text-4xl tracking-tight">
              {isLoading ? (
                <>
                  <span
                    aria-hidden="true"
                    className="inline-block h-9 w-16 animate-pulse rounded-md bg-surface-2"
                  />
                  <span className="sr-only">{t('common.loading')}</span>
                </>
              ) : isError ? (
                '—'
              ) : (
                numberFormat.format(value)
              )}
            </dd>
          </div>
        ))}
      </dl>

      {isError && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3">
          <p className="text-sm text-muted">{t('common.errorBody')}</p>
          <button type="button" onClick={onRetry} className="btn btn-ghost">
            {t('common.retry')}
          </button>
        </div>
      )}
    </section>
  )
}
