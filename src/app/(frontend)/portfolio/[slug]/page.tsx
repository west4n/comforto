import { getPayload } from 'payload'

import config from '@/payload.config'
import { getPortfolioProjectBySlug } from '@/modules/portfolio/server/api/get-portfolio-project-by-slug'
import { notFound } from 'next/navigation'
import { PortfolioProjectView } from '@/modules/portfolio/views/portfolio-project-view'

interface PageParams {
	params: Promise<{ slug: string }>
}

const PortfolioProjectPage = async ({ params }: PageParams) => {
	const { slug } = await params
	const payload = await getPayload({ config })

	const project = await getPortfolioProjectBySlug({ payload, slug })

	if (!project) {
		return notFound()
	}

	return <PortfolioProjectView project={project} />
}

export default PortfolioProjectPage
