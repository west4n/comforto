import type { Payload, Where } from 'payload'

import type {
	ProductCategoryFilter,
	ProductSort,
} from '@/modules/shop/lib/search-params'

type Args = {
	payload: Payload
	category?: ProductCategoryFilter
	sort?: ProductSort
	page?: number
	limit?: number
}

const getSort = (sort: ProductSort = 'popular') => {
	switch (sort) {
		case 'new':
			return '-createdAt'

		case 'price-asc':
			return 'priceInRUB'

		case 'price-desc':
			return '-priceInRUB'

		case 'popular':
		default:
			return '-isPopular'
	}
}

export const getProducts = async ({
	payload,
	category = 'all',
	sort = 'popular',
	page = 1,
	limit = 9,
}: Args) => {
	const where: Where = {
		_status: {
			equals: 'published',
		},
	}

	if (category !== 'all') {
		where['category.slug'] = {
			equals: category,
		}
	}

	return await payload.find({
		collection: 'products',
		where,
		depth: 2,
		page,
		limit,
		sort: getSort(sort),
	})
}
