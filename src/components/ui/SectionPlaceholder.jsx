import { useTranslation } from 'react-i18next'

export default function SectionPlaceholder({ title, description }) {
  const { t } = useTranslation()

  return (
    <div className="mt-10 grid place-items-center rounded-2xl border border-dashed border-line bg-surface/40 px-6 py-16 text-center">
      <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
        {t('common.inProgress')}
      </span>
      <h2 className="mt-5 font-display text-2xl tracking-tight">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>
    </div>
  )
}
