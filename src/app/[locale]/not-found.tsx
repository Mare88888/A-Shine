import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { NotFoundContent } from '@/components/NotFoundContent'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('notFound')
  return {
    title: t('title'),
    description: t('description'),
    robots: { index: false, follow: true },
  }
}

export default function NotFound() {
  return <NotFoundContent />
}
