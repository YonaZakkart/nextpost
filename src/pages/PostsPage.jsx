import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Toast from '../components/ui/Toast.jsx'
import PostCard from '../components/posts/PostCard.jsx'
import PostsSkeleton from '../components/posts/PostsSkeleton.jsx'
import { usePosts } from '../hooks/usePosts.js'
import { useUsers } from '../hooks/useUsers.js'
import { deletePost } from '../services/posts.js'

export default function PostsPage() {
  const { t } = useTranslation()
  const { data: posts, status, retry, mutate } = usePosts()
  const { data: users } = useUsers()
  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [toast, setToast] = useState(null)

  const dismissToast = useCallback(() => setToast(null), [])

  const authorsById = useMemo(() => {
    const map = new Map()
    users?.forEach((user) => map.set(user.id, user.name))
    return map
  }, [users])

  const handleDelete = async (post) => {
    setDeletingId(post.id)

    try {
      try {
        await deletePost(post.id)
      } catch (error) {
        if (error.status !== 404) throw error
      }
      mutate((current) => current.filter((item) => item.id !== post.id))
      setPendingDeleteId(null)
      setToast({ type: 'success', message: t('posts.deleted') })
    } catch {
      setToast({ type: 'error', message: t('posts.deleteError') })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="shell py-14">
      <PageHeader
        eyebrow={t('posts.eyebrow')}
        title={t('posts.title')}
        description={t('posts.description')}
      />

      {status === 'success' && (
        <p className="mt-5 text-xs text-muted" aria-live="polite">
          {t('posts.count', { count: posts.length })}
        </p>
      )}

      {status === 'loading' && <PostsSkeleton labelKey="posts.loading" />}

      {status === 'error' && <ErrorState onRetry={retry} />}

      {status === 'success' &&
        (posts.length === 0 ? (
          <EmptyState
            title={t('posts.emptyTitle')}
            description={t('posts.emptyBody')}
          />
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id}>
                <PostCard
                  post={post}
                  authorName={authorsById.get(post.userId)}
                  actions={
                    pendingDeleteId === post.id ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-muted">
                          {t('posts.confirmDelete')}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDelete(post)}
                          disabled={deletingId === post.id}
                          className="btn btn-danger"
                        >
                          {deletingId === post.id
                            ? t('posts.deleting')
                            : t('posts.confirm')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          disabled={deletingId === post.id}
                          className="btn btn-ghost"
                        >
                          {t('common.cancel')}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(post.id)}
                        className="btn btn-ghost text-danger hover:border-danger/40 hover:text-danger"
                      >
                        {t('posts.delete')}
                      </button>
                    )
                  }
                />
              </li>
            ))}
          </ul>
        ))}

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  )
}
