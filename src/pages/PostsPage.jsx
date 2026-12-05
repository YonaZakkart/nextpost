import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader.jsx'
import SectionPlaceholder from '../components/ui/SectionPlaceholder.jsx'

export default function PostsPage() {
  const { t } = useTranslation()

  return (
    <div className="shell py-14">
      <PageHeader
        eyebrow={t('posts.eyebrow')}
        title={t('posts.title')}
        description={t('posts.description')}
      />
      <SectionPlaceholder
        title={t('common.placeholderTitle')}
        description={t('common.placeholderBody')}
      />
    </div>
  )
}
