import type { Payload } from 'payload'

import type { PortfolioProject } from '@/payload-types'

type Args = {
	payload: Payload
	slug: string
}

export const getPortfolioProjectBySlug = async ({
	payload,
	slug,
}: Args): Promise<PortfolioProject | null> => {
	const { docs } = await payload.find({
		collection: 'portfolioProjects',
		where: {
			slug: {
				equals: slug,
			},
		},
		depth: 2,
		limit: 1,
	})

	return docs[0] || null
}
