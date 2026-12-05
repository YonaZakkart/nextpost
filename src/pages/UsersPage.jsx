import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader.jsx'
import SectionPlaceholder from '../components/ui/SectionPlaceholder.jsx'

export default function UsersPage() {
  const { t } = useTranslation()

  return (
    <div className="shell py-14">
      <PageHeader
        eyebrow={t('users.eyebrow')}
        title={t('users.title')}
        description={t('users.description')}
      />
      <SectionPlaceholder
        title={t('common.placeholderTitle')}
        description={t('common.placeholderBody')}
      />
    </div>
  )
}
