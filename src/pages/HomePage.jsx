import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import CommunityStats from '../components/home/CommunityStats.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useUsers } from '../hooks/useUsers.js'
import { usePosts } from '../hooks/usePosts.js'

const featureKeys = ['directory', 'stories', 'control']

export default function HomePage() {
  const { t } = useTranslation()
  useDocumentTitle(t('meta.home'))
  const users = useUsers()
  const posts = usePosts()

  const retryAll = () => {
    users.retry()
    posts.retry()
  }

  return (
    <div className="shell py-14 sm:py-20">
      <section className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            {t('home.eyebrow')}
          </p>
          <h1 className="mt-5 max-w-xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {t('home.title')}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            {t('home.description')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/users" className="btn btn-primary">
              {t('home.primaryCta')}
            </Link>
            <Link to="/posts" className="btn btn-ghost">
              {t('home.secondaryCta')}
            </Link>
          </div>
          <dl className="mt-12 grid max-w-xl gap-5 sm:grid-cols-3">
            {featureKeys.map((key) => (
              <div key={key} className="border-l border-line pl-4">
                <dt className="text-sm font-medium">
                  {t(`home.features.${key}Title`)}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-muted">
                  {t(`home.features.${key}Body`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <PostPreview />
      </section>

      <CommunityStats users={users} posts={posts} onRetry={retryAll} />
    </div>
  )
}

function PostPreview() {
  const { t } = useTranslation()

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="absolute inset-0 -rotate-3 rounded-3xl border border-line/60 bg-surface/30"
      />
      <article className="card relative rotate-1 p-6 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            {t('home.preview.label')}
          </p>
          <span className="size-2 rounded-full bg-success" aria-hidden="true" />
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border border-accent/30 bg-accent/10 font-display text-sm text-accent">
            LG
          </span>
          <div>
            <p className="text-sm font-medium">{t('home.preview.author')}</p>
            <p className="text-xs text-muted">{t('home.preview.handle')}</p>
          </div>
        </div>
        <h2 className="mt-6 font-display text-2xl leading-snug tracking-tight">
          {t('home.preview.title')}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {t('home.preview.body')}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-line/70 pt-4 text-xs text-muted">
          <span>{t('home.preview.meta')}</span>
          <span className="text-accent">
            {t('home.preview.read')} <span aria-hidden="true">→</span>
          </span>
        </div>
      </article>
    </div>
  )
}
