import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import Link from 'next/link'

import config from '@payload-config'

import { getProductBySlug, getProducts } from '@/modules/shop/server/api'

import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/modules/shop/components/product-card'
import { ProductDetailsTabs } from '@/modules/shop/components/product-details-tabs'
import { ProductGallery } from '@/modules/shop/components/product-gallery'
import { createShopHref } from '@/modules/shop/lib/create-shop-href'
import {
	buildGallery,
	formatPrice,
	resolveCategory,
} from '@/modules/shop/lib/product-helpers'
import { Star } from 'lucide-react'
import { ProductPurchaseControls } from '@/modules/shop/components/product-purchase-controls'

interface ShopProductPageProps {
	params: Promise<{ slug: string }>
}

const ShopProductPage = async ({ params }: ShopProductPageProps) => {
	const { slug } = await params
	const payload = await getPayload({ config })

	const product = await getProductBySlug({ payload, slug })

	if (!product) {
		return notFound()
	}

	const category = resolveCategory(product.category)
	const categoryHref = category?.slug
		? createShopHref({ category: category.slug })
		: '/shop'

	const gallery = buildGallery(product)
	const price = formatPrice(product.priceInRUB)
	const rating = product.rating ?? 5
	const reviewsCount = product.reviewsCount ?? 0

	const similarProductsResult = await getProducts({
		payload,
		category: category?.slug as 'all',
		sort: 'popular',
		page: 1,
		limit: 8,
	})

	const similarProducts = similarProductsResult.docs
		.filter(item => item.id !== product.id)
		.slice(0, 4)

	return (
		<div className='mx-auto mt-8 w-[calc(100%-24px)] max-w-280 py-6 sm:w-[calc(100%-32px)] sm:py-8'>
			<Breadcrumb>
				<BreadcrumbList className='text-xs text-foreground sm:text-sm'>
					<BreadcrumbItem>
						<BreadcrumbLink asChild>
							<Link href='/shop'>Главная</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>

					<BreadcrumbSeparator className='text-foreground'>
						/
					</BreadcrumbSeparator>

					{category && (
						<>
							<BreadcrumbItem>
								<BreadcrumbLink asChild>
									<Link href={categoryHref}>{category.title}</Link>
								</BreadcrumbLink>
							</BreadcrumbItem>

							<BreadcrumbSeparator className='text-foreground'>
								/
							</BreadcrumbSeparator>
						</>
					)}

					<BreadcrumbItem>
						<BreadcrumbPage>{product.title}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='mt-8 grid gap-10 lg:grid-cols-[minmax(0,512px)_minmax(0,460px)] lg:items-start'>
				<div>
					<ProductGallery gallery={gallery} productTitle={product.title} />
				</div>

				<div>
					<h1 className='font-heading text-[46px] leading-none font-light text-[#322a27]'>
						{product.title}
					</h1>

					<div className='mt-4.75 flex flex-wrap items-center gap-2'>
						<span
							className='flex items-center gap-0.5 text-[#8D7963]'
							aria-hidden
						>
							{Array.from({ length: 5 }, (_, i) => (
								<Star
									key={i}
									className={`size-5 text-[#8D7963] ${i < Math.round(rating) ? 'fill-[#8D7963]' : 'fill-none'}`}
									strokeWidth={1.5}
								/>
							))}
						</span>

						<button
							type='button'
							className='font-sans text-[16px] font-normal text-[#8D7963] underline underline-offset-4'
						>
							({reviewsCount} отзыва)
						</button>
					</div>

					{price && (
						<p className='mt-7 text-[28px] text-foreground-heading sm:text-[32px]'>
							{price}
						</p>
					)}

					<p className='mt-4 text-[15px] leading-6.25 text-foreground'>
						{product.shortDescription}
					</p>

					<ProductPurchaseControls productId={product.id} />

					{category && (
						<p className='mt-6 text-sm text-foreground'>
							Категория:{' '}
							<Link
								href={categoryHref}
								className='underline underline-offset-4'
							>
								{category.title}
							</Link>
						</p>
					)}
				</div>
			</div>

			<ProductDetailsTabs
				description={product.description}
				reviewsCount={reviewsCount}
			/>

			<section className='mt-14.5 max-w-[1120px]'>
				<h2 className='text-[23px] leading-[26px] font-black text-foreground-heading sm:text-[23px]'>
					Похожие товары
				</h2>

				<div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
					{similarProducts.map(item => (
						<ProductCard key={item.id} product={item} variant='compact' />
					))}
				</div>
			</section>
		</div>
	)
}

export default ShopProductPage
