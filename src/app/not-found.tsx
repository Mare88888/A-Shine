import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages, getTranslations } from 'next-intl/server'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { NotFoundContent } from '@/components/NotFoundContent'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('notFound')
  return {
    title: t('title'),
    description: t('description'),
    robots: { index: false, follow: true },
  }
}

export default async function NotFound() {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Nav />
      <main className="flex-1" id="main-content">
        <NotFoundContent />
      </main>
      <Footer />
    </NextIntlClientProvider>
  )
}
