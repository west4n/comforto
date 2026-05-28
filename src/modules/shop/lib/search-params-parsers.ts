export const productSortOptions = [
	'popular',
	'new',
	'price-asc',
	'price-desc',
] as const

export type ProductCategoryFilter = string
export type ProductSort = (typeof productSortOptions)[number]
