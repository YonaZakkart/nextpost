import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PostCard from '../components/posts/PostCard.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import { useUser } from '../hooks/useUser.js'
import { useUserPosts } from '../hooks/usePosts.js'
import { getInitials } from '../utils/initials.js'

export default function UserDetailPage() {
  const { t } = useTranslation()
  const { userId } = useParams()
  const user = useUser(userId)
  const posts = useUserPosts(userId)

  return (
    <div className="shell py-14">
      <Link
        to="/users"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span> {t('userDetail.back')}
      </Link>

      {user.isLoading && <ProfileSkeleton />}

      {user.isError &&
        (user.error.status === 404 ? (
          <EmptyState
            title={t('userDetail.notFoundTitle')}
            description={t('userDetail.notFoundBody')}
            action={
              <Link to="/users" className="btn btn-ghost">
                {t('userDetail.back')}
              </Link>
            }
          />
        ) : (
          <ErrorState onRetry={user.retry} />
        ))}

      {user.isSuccess && (
        <>
          <header className="mt-8 flex flex-col gap-8 border-b border-line/70 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-5">
              <span
                aria-hidden="true"
                className="grid size-16 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 font-display text-xl text-accent"
              >
                {getInitials(user.data.name)}
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                  {t('userDetail.eyebrow')}
                </p>
                <h1 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
                  {user.data.name}
                </h1>
                <p className="mt-1 text-sm text-muted">
                  @{user.data.username} · {user.data.company.name}
                </p>
              </div>
            </div>

            <dl className="grid gap-3 text-sm sm:text-right">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {t('userDetail.email')}
                </dt>
                <dd className="mt-0.5 break-all">{user.data.email}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {t('userDetail.city')}
                </dt>
                <dd className="mt-0.5">{user.data.address.city}</dd>
              </div>
            </dl>
          </header>

          <section className="mt-10" aria-labelledby="user-posts">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="user-posts"
                className="font-display text-2xl tracking-tight"
              >
                {t('userDetail.posts')}
              </h2>
              {posts.isSuccess && (
                <span className="text-xs text-muted">
                  {t('posts.count', { count: posts.data.length })}
                </span>
              )}
            </div>

            {posts.isLoading && <PostsSkeleton />}

            {posts.isError && <ErrorState onRetry={posts.retry} />}

            {posts.isSuccess &&
              (posts.data.length === 0 ? (
                <EmptyState
                  title={t('userDetail.noPostsTitle')}
                  description={t('userDetail.noPostsBody')}
                  action={
                    <Link to="/users" className="btn btn-ghost">
                      {t('userDetail.back')}
                    </Link>
                  }
                />
              ) : (
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {posts.data.map((post) => (
                    <li key={post.id}>
                      <PostCard post={post} authorName={user.data.name} />
                    </li>
                  ))}
                </ul>
              ))}
          </section>
        </>
      )}
    </div>
  )
}

function ProfileSkeleton() {
  const { t } = useTranslation()

  return (
    <div role="status" aria-busy="true" className="mt-8">
      <span className="sr-only">{t('userDetail.loading')}</span>
      <div
        aria-hidden="true"
        className="flex items-center gap-5 border-b border-line/70 pb-8"
      >
        <div className="size-16 animate-pulse rounded-full bg-surface-2" />
        <div className="flex-1 space-y-3">
          <div className="h-3 w-24 animate-pulse rounded bg-surface-2" />
          <div className="h-8 w-64 max-w-full animate-pulse rounded bg-surface-2" />
          <div className="h-4 w-48 max-w-full animate-pulse rounded bg-surface-2" />
        </div>
      </div>
    </div>
  )
}

function PostsSkeleton() {
  const { t } = useTranslation()

  return (
    <div role="status" aria-busy="true" className="mt-6">
      <span className="sr-only">{t('userDetail.postsLoading')}</span>
      <ul aria-hidden="true" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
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
