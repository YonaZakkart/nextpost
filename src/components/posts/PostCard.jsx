import { useTranslation } from 'react-i18next'

export default function PostCard({ post, authorName, actions }) {
  const { t } = useTranslation()

  return (
    <article className="card flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
        <span>{t('posts.postNumber', { id: post.id })}</span>
        {authorName && (
          <span className="truncate text-[11px] font-medium normal-case tracking-normal">
            {authorName}
          </span>
        )}
      </div>

      <h3 className="mt-3 font-display text-lg leading-snug tracking-tight">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted">
        {post.body}
      </p>

      {actions && (
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line/70 pt-4">
          {actions}
        </div>
      )}
    </article>
  )
}
