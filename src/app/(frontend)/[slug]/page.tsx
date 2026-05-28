import { PageView } from '@/modules/pages'
import { generatePageMetadata } from '@/modules/pages/lib/generate-page-metadata'

interface PageParams {
	params: Promise<{ slug: string }>
	searchParams: Promise<{
		category?: string
		page?: string
	}>
}

export const generateMetadata = async ({ params }: PageParams) => {
	const { slug } = await params

	return generatePageMetadata(slug)
}

const SlugPage = async ({ params, searchParams }: PageParams) => {
	const { slug } = await params
	const resolvedSearchParams = await searchParams

	return <PageView slug={slug} searchParams={resolvedSearchParams} />
}

export default SlugPage
