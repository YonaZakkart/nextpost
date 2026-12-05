import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import UserCard from '../components/users/UserCard.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useUsers } from '../hooks/useUsers.js'

export default function UsersPage() {
  const { t } = useTranslation()
  useDocumentTitle(t('meta.users'))
  const { data: users, status, retry } = useUsers()
  const [query, setQuery] = useState('')

  const filteredUsers = useMemo(() => {
    if (!users) return []

    const term = query.trim().toLowerCase()
    if (!term) return users

    return users.filter((user) =>
      [user.name, user.email, user.company.name].some((value) =>
        value.toLowerCase().includes(term),
      ),
    )
  }, [users, query])

  return (
    <div className="shell py-14">
      <PageHeader
        eyebrow={t('users.eyebrow')}
        title={t('users.title')}
        description={t('users.description')}
      >
        <div className="relative w-full sm:w-80">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-3.2-3.2" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('users.searchPlaceholder')}
            aria-label={t('users.searchLabel')}
            className="w-full rounded-full border border-line bg-surface py-2.5 pr-4 pl-11 text-sm text-fg placeholder:text-muted/70 focus:border-accent/50"
          />
        </div>
      </PageHeader>

      {status === 'success' && (
        <p className="mt-5 text-xs text-muted" aria-live="polite">
          {t('users.count', { count: filteredUsers.length })}
        </p>
      )}

      {status === 'loading' && <UsersSkeleton />}

      {status === 'error' && <ErrorState onRetry={retry} />}

      {status === 'success' &&
        (filteredUsers.length === 0 ? (
          <EmptyState
            title={t('users.emptyTitle')}
            description={t('users.emptyBody', { query: query.trim() })}
            action={
              <button
                type="button"
                onClick={() => setQuery('')}
                className="btn btn-ghost"
              >
                {t('users.clearSearch')}
              </button>
            }
          />
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((user) => (
              <li key={user.id}>
                <UserCard user={user} />
              </li>
            ))}
          </ul>
        ))}
    </div>
  )
}

function UsersSkeleton() {
  const { t } = useTranslation()

  return (
    <div role="status" aria-busy="true" className="mt-6">
      <span className="sr-only">{t('users.loading')}</span>
      <ul aria-hidden="true" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <li key={index} className="card p-5">
            <div className="flex items-center gap-4">
              <div className="size-11 animate-pulse rounded-full bg-surface-2" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-2/3 animate-pulse rounded bg-surface-2" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-surface-2" />
              </div>
            </div>
            <div className="mt-6 h-3 w-1/3 animate-pulse rounded bg-surface-2" />
            <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-surface-2" />
          </li>
        ))}
      </ul>
    </div>
  )
}
