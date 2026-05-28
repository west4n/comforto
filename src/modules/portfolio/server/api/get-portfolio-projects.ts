import type { Payload } from 'payload'

type Args = {
	payload: Payload
	category?: string
	page?: number
	limit?: number
}

export const getPortfolioProjects = async ({
	payload,
	category,
	page = 1,
	limit = 8,
}: Args) => {
	return await payload.find({
		collection: 'portfolioProjects',
		where: category
			? {
					'category.slug': {
						equals: category,
					},
				}
			: undefined,
		depth: 2,
		page,
		limit,
		sort: '-createdAt',
	})
}
