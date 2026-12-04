import { getTranslations } from 'next-intl/server'
import projectsData from "../data/projects.json"
import { ProjectPageClient } from './ProjectPageClient'
import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://herosdinao.vercel.app'

interface ProjectPageProps {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug, locale } = await params
  const t = await getTranslations({ locale, namespace: 'projects.items' })
  const projectBase = projectsData.projetos.find(p => p.slug === slug)
  if (!projectBase) return {}

  const pKey = projectBase.key
  const title = t(`${pKey}.title`)
  const subtitle = t(`${pKey}.subtitle`)

  const url = `${siteUrl}/${locale}/projetos/${slug}`
  const ogImage = locale === 'en' ? '/og-image-en.png' : '/og-image.png'

  return {
    title,
    description: subtitle,
    // Sem isto a página herdaria título e descrição genéricos do site no card de compartilhamento.
    openGraph: {
      title,
      description: subtitle,
      url,
      type: 'article',
      siteName: 'Heros Dinão Portfolio',
      locale: locale === 'en' ? 'en_US' : 'pt_BR',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: subtitle,
      images: [ogImage],
    },
    alternates: {
      canonical: url,
      languages: {
        'pt': `${siteUrl}/pt/projetos/${slug}`,
        'en': `${siteUrl}/en/projetos/${slug}`,
        'x-default': `${siteUrl}/pt/projetos/${slug}`,
      }
    }
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params

  return <ProjectPageClient slug={slug} />
}