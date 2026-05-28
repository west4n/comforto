import Link from 'next/link'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

type Props = {
	activeCategory: string
	currentPage: number
	totalPages: number
	hasPrevPage?: boolean
	prevPage?: number | null
	hasNextPage?: boolean
	nextPage?: number | null
}

export const PortfolioPagination = ({
	activeCategory,
	currentPage,
	totalPages,
	hasPrevPage,
	prevPage,
	hasNextPage,
	nextPage,
}: Props) => {
	if (totalPages <= 1) return null

	return (
		<div className='mt-8 flex items-center justify-center gap-4'>
			{hasPrevPage && prevPage && (
				<Link
					href={`/portfolio?category=${activeCategory}&page=${prevPage}`}
					className='text-sm font-medium text-foreground transition-colors hover:text-foreground-heading flex items-center gap-2'
				>
					<ChevronLeftIcon className='size-4' />
					Предыдущая
				</Link>
			)}

			{Array.from({ length: totalPages }, (_, index) => {
				const page = index + 1
				const isActive = page === currentPage

				return (
					<Link
						key={page}
						href={`/portfolio?category=${activeCategory}&page=${page}`}
						className={cn(
							'flex size-10 items-center justify-center rounded-full text-sm font-medium transition-colors',
							isActive
								? 'bg-[#343434] text-white'
								: 'text-foreground hover:bg-[#e9e3d8]',
						)}
					>
						{page}
					</Link>
				)
			})}

			{hasNextPage && nextPage && (
				<Link
					href={`/portfolio?category=${activeCategory}&page=${nextPage}`}
					className='text-sm font-medium text-foreground transition-colors hover:text-foreground-heading flex items-center gap-2'
				>
					Следующая
					<ChevronRightIcon className='size-4' />
				</Link>
			)}
		</div>
	)
}
