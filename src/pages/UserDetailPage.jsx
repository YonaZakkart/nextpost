import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader.jsx'
import SectionPlaceholder from '../components/ui/SectionPlaceholder.jsx'

export default function UserDetailPage() {
  const { t } = useTranslation()

  return (
    <div className="shell py-14">
      <PageHeader
        eyebrow={t('userDetail.eyebrow')}
        title={t('userDetail.title')}
        description={t('userDetail.description')}
      />
      <SectionPlaceholder
        title={t('common.placeholderTitle')}
        description={t('common.placeholderBody')}
      />
    </div>
  )
}
