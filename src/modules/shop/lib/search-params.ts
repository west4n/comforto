import {
	createSearchParamsCache,
	parseAsInteger,
	parseAsString,
	parseAsStringLiteral,
} from 'nuqs/server'

import { productSortOptions } from './search-params-parsers'

export {
	productSortOptions,
	type ProductCategoryFilter,
	type ProductSort,
} from './search-params-parsers'

export const shopSearchParamsParsers = {
	category: parseAsString.withDefault('all'),
	sort: parseAsStringLiteral(productSortOptions).withDefault('popular'),
	page: parseAsInteger.withDefault(1),
}

export const shopSearchParamsCache = createSearchParamsCache(
	shopSearchParamsParsers,
)
