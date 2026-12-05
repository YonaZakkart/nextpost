import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function PostForm({
  mode,
  initialValues,
  users,
  onSubmit,
  onCancel,
}) {
  const { t } = useTranslation()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isEditing = mode === 'edit'

  const handleChange = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = {}
    if (!values.title.trim()) nextErrors.title = t('posts.form.titleRequired')
    if (!values.body.trim()) nextErrors.body = t('posts.form.bodyRequired')

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      document
        .getElementById(nextErrors.title ? 'post-title' : 'post-body')
        ?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit({
        title: values.title.trim(),
        body: values.body.trim(),
        userId: Number(values.userId),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card mt-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl tracking-tight">
            {isEditing
              ? t('posts.form.editTitle')
              : t('posts.form.createTitle')}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {isEditing
              ? t('posts.form.editDescription')
              : t('posts.form.createDescription')}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label={t('posts.form.close')}
          className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/40 hover:text-fg"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      <div className="mt-6 grid gap-4">
        <div>
          <label
            htmlFor="post-title"
            className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted"
          >
            {t('posts.form.title')}
          </label>
          <input
            id="post-title"
            type="text"
            value={values.title}
            onChange={handleChange('title')}
            placeholder={t('posts.form.titlePlaceholder')}
            autoComplete="off"
            autoFocus
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'post-title-error' : undefined}
            className={`field mt-1.5 ${errors.title ? 'field-invalid' : ''}`}
          />
          {errors.title && (
            <p id="post-title-error" className="mt-1.5 text-xs text-danger">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="post-body"
            className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted"
          >
            {t('posts.form.body')}
          </label>
          <textarea
            id="post-body"
            rows={5}
            value={values.body}
            onChange={handleChange('body')}
            placeholder={t('posts.form.bodyPlaceholder')}
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? 'post-body-error' : undefined}
            className={`field mt-1.5 resize-y ${errors.body ? 'field-invalid' : ''}`}
          />
          {errors.body && (
            <p id="post-body-error" className="mt-1.5 text-xs text-danger">
              {errors.body}
            </p>
          )}
        </div>

        {!isEditing && (
          <div>
            <label
              htmlFor="post-author"
              className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              {t('posts.form.author')}
            </label>
            <select
              id="post-author"
              value={values.userId}
              onChange={handleChange('userId')}
              className="field mt-1.5"
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="btn btn-ghost"
        >
          {t('common.cancel')}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary"
        >
          {isSubmitting ? t('posts.form.saving') : t('posts.form.save')}
        </button>
      </div>
    </form>
  )
}
