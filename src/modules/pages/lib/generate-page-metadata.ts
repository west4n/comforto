import type { Metadata } from 'next';
import { getPayload } from 'payload';

import config from '@payload-config';

import type { Media } from '@/payload-types';
import { getPageBySlug } from '@/modules/pages/server/api/get-page-by-slug';

const getBaseUrl = () => {
  return process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
}

const toAbsoluteUrl = (url?: string | null) => {
  if (!url) return undefined

  if (url.startsWith('http')) return url

  return `${getBaseUrl()}${url}`
}

export const generatePageMetadata = async (slug: string): Promise<Metadata> => {
  const payload = await getPayload({ config })
  const page = await getPageBySlug({ payload, slug })

  if (!page) return {}

  const metaImage = typeof page.meta?.image === 'object' ? (page.meta.image as Media) : null
  const canonicalUrl = slug === 'main' ? getBaseUrl() : `${getBaseUrl()}/${slug}`
  const metaImageUrl = toAbsoluteUrl(metaImage?.url)

  return {
    title: page.meta?.title || page.title,
    description: page.meta?.description || '',
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: page.meta?.title || page.title,
      description: page.meta?.description || undefined,
      url: canonicalUrl,
      images: metaImageUrl
        ? [
          {
            url: metaImageUrl,
            alt: metaImage?.alt
          }
        ]
        : undefined
    }
  }
}