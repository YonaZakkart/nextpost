import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Toast from '../components/ui/Toast.jsx'
import PostCard from '../components/posts/PostCard.jsx'
import PostForm from '../components/posts/PostForm.jsx'
import PostsSkeleton from '../components/posts/PostsSkeleton.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { usePosts } from '../hooks/usePosts.js'
import { useUsers } from '../hooks/useUsers.js'
import { createPost, deletePost, updatePost } from '../services/posts.js'
import { isLocalPost } from '../utils/posts.js'

export default function PostsPage() {
  const { t } = useTranslation()
  useDocumentTitle(t('meta.posts'))
  const { data: posts, status, retry, mutate } = usePosts()
  const { data: users } = useUsers()
  const [formMode, setFormMode] = useState(null)
  const [editingPost, setEditingPost] = useState(null)
  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [toast, setToast] = useState(null)

  const dismissToast = useCallback(() => setToast(null), [])

  const authorsById = useMemo(() => {
    const map = new Map()
    users?.forEach((user) => map.set(user.id, user.name))
    return map
  }, [users])

  const openCreate = () => {
    setEditingPost(null)
    setFormMode('create')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openEdit = (post) => {
    setEditingPost(post)
    setFormMode('edit')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeForm = () => {
    setFormMode(null)
    setEditingPost(null)
  }

  const handleSave = async (values) => {
    try {
      if (formMode === 'edit' && editingPost) {
        if (!isLocalPost(editingPost)) {
          await updatePost(editingPost.id, {
            title: values.title,
            body: values.body,
          })
        }
        mutate((current) =>
          current.map((item) =>
            item.id === editingPost.id
              ? { ...item, title: values.title, body: values.body }
              : item,
          ),
        )
        setToast({ type: 'success', message: t('posts.updated') })
      } else {
        const created = await createPost({
          title: values.title,
          body: values.body,
          userId: values.userId,
        })
        mutate((current) => {
          const nextId =
            current.reduce((max, item) => Math.max(max, item.id), 0) + 1
          return [{ ...created, id: nextId, userId: values.userId }, ...current]
        })
        setToast({ type: 'success', message: t('posts.created') })
      }
      closeForm()
    } catch {
      setToast({
        type: 'error',
        message:
          formMode === 'edit'
            ? t('posts.updateError')
            : t('posts.createError'),
      })
    }
  }

  const handleDelete = async (post) => {
    setDeletingId(post.id)

    try {
      if (!isLocalPost(post)) {
        try {
          await deletePost(post.id)
        } catch (error) {
          if (error.status !== 404) throw error
        }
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
      >
        {status === 'success' && (
          <button type="button" onClick={openCreate} className="btn btn-primary">
            {t('posts.create')}
          </button>
        )}
      </PageHeader>

      {formMode && (
        <PostForm
          key={formMode === 'edit' ? `edit-${editingPost.id}` : 'create'}
          mode={formMode}
          initialValues={
            formMode === 'edit'
              ? {
                  title: editingPost.title,
                  body: editingPost.body,
                  userId: editingPost.userId,
                }
              : { title: '', body: '', userId: users?.[0]?.id ?? 1 }
          }
          users={users ?? []}
          onSubmit={handleSave}
          onCancel={closeForm}
        />
      )}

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
                      <>
                        <button
                          type="button"
                          onClick={() => openEdit(post)}
                          className="btn btn-ghost"
                        >
                          {t('posts.edit')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(post.id)}
                          className="btn btn-ghost text-danger hover:border-danger/40 hover:text-danger"
                        >
                          {t('posts.delete')}
                        </button>
                      </>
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
