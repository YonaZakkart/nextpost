import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function UserCard({ user }) {
  const { t } = useTranslation()

  return (
    <article className="card flex h-full flex-col p-5 transition-colors hover:border-accent/40">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 font-display text-sm text-accent"
        >
          {getInitials(user.name)}
        </span>
        <div className="min-w-0">
          <h2 className="truncate font-display text-lg tracking-tight">
            {user.name}
          </h2>
          <a
            href={`mailto:${user.email}`}
            className="mt-1 block truncate text-sm text-muted transition-colors hover:text-accent"
          >
            {user.email}
          </a>
        </div>
      </div>

      <dl className="mt-5 border-t border-line/70 pt-4">
        <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
          {t('users.company')}
        </dt>
        <dd className="mt-1 truncate text-sm">{user.company.name}</dd>
      </dl>

      <Link
        to={`/users/${user.id}`}
        className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent transition-colors hover:text-accent-soft"
      >
        {t('users.viewPosts')} <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
