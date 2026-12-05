import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const tones = {
  success: 'border-success/50',
  error: 'border-danger/50',
  info: 'border-accent/50',
}

const dots = {
  success: 'bg-success',
  error: 'bg-danger',
  info: 'bg-accent',
}

export default function Toast({ toast, onDismiss }) {
  const { t } = useTranslation()

  useEffect(() => {
    if (!toast) return undefined

    const timer = setTimeout(onDismiss, 4000)
    return () => clearTimeout(timer)
  }, [toast, onDismiss])

  if (!toast) return null

  const tone = tones[toast.type] ?? tones.info
  const dot = dots[toast.type] ?? dots.info

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-auto flex items-center gap-3 rounded-full border bg-surface px-4 py-2.5 text-sm shadow-lg shadow-black/40 ${tone}`}
      >
        <span aria-hidden="true" className={`size-1.5 rounded-full ${dot}`} />
        <p>{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t('common.dismiss')}
          className="text-muted transition-colors hover:text-fg"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  )
}
