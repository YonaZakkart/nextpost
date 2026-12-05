import { useTranslation } from 'react-i18next'

export default function PostsSkeleton({ count = 6, labelKey = 'posts.loading' }) {
  const { t } = useTranslation()

  return (
    <div role="status" aria-busy="true" className="mt-6">
      <span className="sr-only">{t(labelKey)}</span>
      <ul aria-hidden="true" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="card space-y-3 p-5">
            <div className="h-2.5 w-20 animate-pulse rounded bg-surface-2" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-surface-2" />
            <div className="h-3 w-full animate-pulse rounded bg-surface-2" />
            <div className="h-3 w-5/6 animate-pulse rounded bg-surface-2" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-surface-2" />
          </li>
        ))}
      </ul>
    </div>
  )
}
