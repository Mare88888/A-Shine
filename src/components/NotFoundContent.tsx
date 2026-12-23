import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { BRAND } from '@/config/site'
import { NotFoundTitle } from '@/components/NotFoundTitle'

export async function NotFoundContent() {
  const t = await getTranslations('notFound')

  return (
    <section className="section-padding bg-premium-black min-h-[70vh] flex items-center">
      <NotFoundTitle title={`${t('title')} | ${BRAND.seoName}`} />
      <div className="container-narrow">
        <p className="text-premium-accent text-body-sm font-semibold tracking-[0.18em] uppercase mb-4">404</p>
        <h1 className="text-h1 text-text-primary mb-4">{t('title')}</h1>
        <p className="text-body text-text-secondary max-w-xl mb-8">{t('body')}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/" className="btn-primary">
            {t('home')}
          </Link>
          <Link href="/#contact" className="btn-secondary">
            {t('book')}
          </Link>
        </div>
      </div>
    </section>
  )
}
