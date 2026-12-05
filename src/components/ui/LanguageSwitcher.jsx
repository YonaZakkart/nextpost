import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
]

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = (i18n.resolvedLanguage ?? 'en').slice(0, 2)

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className="flex items-center rounded-full border border-line bg-surface/70 p-0.5"
    >
      {languages.map(({ code, label }) => {
        const isActive = current === code

        return (
          <button
            key={code}
            type="button"
            onClick={() => i18n.changeLanguage(code)}
            aria-pressed={isActive}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors ${
              isActive
                ? 'bg-accent text-ink'
                : 'text-muted hover:text-fg'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
