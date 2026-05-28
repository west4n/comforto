type Args = {
	category?: string | null
	sort?: string | null
	page?: number | null
}

export const createShopHref = ({ category, sort, page }: Args) => {
	const params = new URLSearchParams()

	if (category && category !== 'all') {
		params.set('category', category)
	}

	if (sort && sort !== 'popular') {
		params.set('sort', sort)
	}

	if (page && page > 1) {
		params.set('page', String(page))
	}

	const query = params.toString()

	return query ? `/shop?${query}` : '/shop'
}
