import type { Page } from '@/payload-types'
import type { Payload } from 'payload'

type Args = {
	payload: Payload
	slug: string
}

export const getPageBySlug = async ({
	payload,
	slug,
}: Args): Promise<Page | null> => {
	const { docs } = await payload.find({
		collection: 'pages',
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
