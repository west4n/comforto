import { getPayload } from 'payload'
import Link from 'next/link'

import config from '@payload-config'

import type { ShopCatalogBlock } from '@/payload-types'

import { shopSearchParamsCache } from '@/modules/shop/lib/search-params'
import { getProducts } from '@/modules/shop/server/api'
import { ProductCard } from '@/modules/shop/components/product-card'
import { cn } from '@/lib/utils'
import { ShopSortSelect } from '@/modules/shop/components/shop-sort-select'
import { ShopPagination } from '@/modules/shop/components/shop-pagination'
import { createShopHref } from '@/modules/shop/lib/create-shop-href'

type PageSearchParams = {
	category?: string
	sort?: string
	page?: string
}

type Props = ShopCatalogBlock & {
	searchParams?: PageSearchParams
}

export const ShopCatalog = async ({
	heading,
	productsPerPage,
	searchParams,
}: Props) => {
	const { category, sort, page } = shopSearchParamsCache.parse(
		searchParams ?? {},
	)

	const payload = await getPayload({ config })
	const [products, categories] = await Promise.all([
		getProducts({
			payload,
			category,
			sort,
			page,
			limit: productsPerPage,
		}),
		payload.find({
			collection: 'categories',
			limit: 100,
			sort: 'order',
		}),
	])

	return (
		<section className='mx-auto w-[calc(100%-24px)] max-w-[1120px] py-12 sm:w-[calc(100%-32px)] sm:py-16'>
			<div className='grid gap-8 lg:grid-cols-[260px_1fr] lg:items-start'>
				<aside className='lg:sticky lg:top-28 lg:self-start'>
					<h2 className='text-[22px] font-bold leading-[31px] tracking-[-0.05px] text-foreground-heading'>
						Категории
					</h2>

					<nav className='mt-5 flex flex-col gap-2 bg-[#EFEBE2] rounded-[16px] py-7.5 px-5'>
						{[
							{ id: 'all', title: 'Все', slug: 'all' },
							...categories.docs,
						].map(item => {
							const isActive = item.slug === category
							const href = createShopHref({ category: item.slug, sort })

							return (
								<Link
									key={item.id}
									href={href}
									scroll={false}
									className={cn(
										'rounded-[8px] px-4 py-2 text-base leading-[25.2px] tracking-[-0.4px] transition-colors',
										isActive
											? 'bg-[#343434] text-white hover:text-white'
											: 'text-foreground py-0.5',
									)}
								>
									{item.title}
								</Link>
							)
						})}
					</nav>
				</aside>

				<div>
					<div className='flex items-center justify-between gap-4'>
						<h1 className='text-[26px] font-bold leading-[31px] tracking-[-0.05px] text-foreground-heading'>
							{heading}
						</h1>

						<ShopSortSelect value={sort} />
					</div>

					{products.docs.length > 0 ? (
						<div className='mt-9 grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'>
							{products.docs.map(product => (
								<ProductCard key={product.id} product={product} />
							))}
						</div>
					) : (
						<p className='mt-10 text-sm text-foreground'>Ничего не найдено</p>
					)}

					<ShopPagination
						category={category}
						sort={sort}
						currentPage={page}
						totalPages={products.totalPages}
						hasPrevPage={products.hasPrevPage}
						prevPage={products.prevPage}
						hasNextPage={products.hasNextPage}
						nextPage={products.nextPage}
					/>
				</div>
			</div>
		</section>
	)
}
