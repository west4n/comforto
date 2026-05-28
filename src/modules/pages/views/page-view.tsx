import { getPayload } from 'payload'
import { notFound } from 'next/navigation'

import config from '@/payload.config'

import { getPageBySlug } from '@/modules/pages/server/api/get-page-by-slug'

import { RefreshOnSave } from '@/shared/lib'
import { RenderBlocks } from '@/modules/pages/lib/render-blocks'

type PageSearchParams = {
	category?: string
	page?: string
}

type Props = {
	slug: string
	searchParams?: PageSearchParams
}

export const PageView = async ({ slug, searchParams }: Props) => {
	const payload = await getPayload({ config })

	const page = await getPageBySlug({ payload, slug })

	if (!page) {
		return notFound()
	}

	return (
		<>
			<RefreshOnSave />
			<RenderBlocks blocks={page.layout} searchParams={searchParams} />
		</>
	)
}
