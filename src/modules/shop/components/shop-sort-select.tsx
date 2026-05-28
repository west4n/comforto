'use client'

import {
	parseAsInteger,
	parseAsString,
	parseAsStringLiteral,
	useQueryStates,
} from 'nuqs'

import {
	productSortOptions,
	type ProductSort,
} from '@/modules/shop/lib/search-params-parsers'

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

const sortLabels = {
	popular: 'По популярности',
	new: 'Сначала новые',
	'price-asc': 'Сначала дешевле',
	'price-desc': 'Сначала дороже',
} as const

const shopClientSearchParamsParsers = {
	category: parseAsString.withDefault('all'),
	sort: parseAsStringLiteral(productSortOptions).withDefault('popular'),
	page: parseAsInteger.withDefault(1),
}

type Props = {
	value: ProductSort
}

export const ShopSortSelect = ({ value }: Props) => {
	const [, setParams] = useQueryStates(shopClientSearchParamsParsers, {
		shallow: false,
		scroll: false,
	})

	return (
		<Select
			value={value}
			onValueChange={nextValue => {
				void setParams({
					sort: nextValue as ProductSort,
					page: 1,
				})
			}}
		>
			<SelectTrigger className='h-9 w-[170px] rounded-[6px] border-[#D8CEC1] bg-[#f8f7f3] px-3 text-[12px] leading-none text-foreground shadow-none [&_svg]:size-3.5'>
				<SelectValue />
			</SelectTrigger>

			<SelectContent
				position='popper'
				align='end'
				className='min-w-[170px] rounded-[8px] border-[#D8CEC1] bg-[#f8f7f3] p-1 shadow-md'
			>
				{productSortOptions.map(item => (
					<SelectItem
						key={item}
						value={item}
						className='min-h-7 rounded-[6px] py-1.5 pr-7 pl-2 text-[12px] leading-none focus:bg-[#efebe2] focus:text-foreground [&_svg]:size-3.5'
					>
						{sortLabels[item]}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
