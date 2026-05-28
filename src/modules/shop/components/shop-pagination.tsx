import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from '@/components/ui/pagination'

import { cn } from '@/lib/utils'
import { createShopHref } from '@/modules/shop/lib/create-shop-href'

interface ShopPaginationProps {
	category: string
	sort: string
	currentPage: number
	totalPages: number
	hasPrevPage?: boolean
	prevPage?: number | null
	hasNextPage?: boolean
	nextPage?: number | null
}

export const ShopPagination = ({
	category,
	sort,
	currentPage,
	totalPages,
	hasPrevPage,
	prevPage,
	hasNextPage,
	nextPage,
}: ShopPaginationProps) => {
	if (totalPages <= 1) return null

	return (
		<Pagination className='mt-14'>
			<PaginationContent className='gap-3'>
				{hasPrevPage && (
					<PaginationItem>
						<PaginationPrevious
							href={createShopHref({ category, sort, page: prevPage })}
							text='Предыдущая'
							className='text-sm text-foreground hover:text-foreground-heading'
						/>
					</PaginationItem>
				)}

				{Array.from({ length: totalPages }, (_, index) => {
					const page = index + 1
					const isActive = page === currentPage

					return (
						<PaginationItem key={page}>
							<PaginationLink
								href={createShopHref({ category, sort, page })}
								isActive={isActive}
								className={cn(
									'size-10 rounded-full border-0 text-sm font-medium shadow-none',
									isActive
										? 'bg-[#343434] text-white hover:bg-[#343434] hover:text-white'
										: 'text-foreground hover:bg-[#e9e3d8]',
								)}
							>
								{page}
							</PaginationLink>
						</PaginationItem>
					)
				})}

				{hasNextPage && (
					<PaginationItem>
						<PaginationNext
							href={createShopHref({ category, sort, page: nextPage })}
							text='Следующая'
							className='text-sm text-foreground hover:text-foreground-heading'
						/>
					</PaginationItem>
				)}
			</PaginationContent>
		</Pagination>
	)
}
