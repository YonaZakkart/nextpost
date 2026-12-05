import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-line/70">
      <div className="shell flex flex-col gap-1.5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{t('footer.builtWith')}</p>
        <p>{t('footer.bootcamp')}</p>
      </div>
    </footer>
  )
}
