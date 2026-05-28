import Link from 'next/link'

import type { Category } from '@/payload-types'

import { cn } from '@/lib/utils'
import { TabsList } from '@/components/ui/tabs'

type Props = {
	categories: Category[]
	activeCategory: string
}

export const PortfolioCategoryTabs = ({
	categories,
	activeCategory,
}: Props) => {
	return (
		<TabsList className='ml-auto flex h-auto flex-wrap gap-2 bg-transparent p-0'>
			{categories.map(category => {
				const isActive = category.slug === activeCategory

				return (
					<Link
						key={category.id}
						href={`/portfolio?category=${category.slug}`}
						scroll={false}
						className={cn(
							'flex h-10 items-center justify-center rounded-[8px] px-6.5 py-3 text-[14px] leading-[18px] font-medium transition-colors',
							isActive
								? 'bg-[#343434] text-white hover:text-white'
								: 'text-[#343434] hover:text-[#343434]',
						)}
					>
						{category.title}
					</Link>
				)
			})}
		</TabsList>
	)
}
