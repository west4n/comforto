import { Button } from '@/components/ui/button'
import type { FeaturedProductsBlock, Media, Product } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { AddToCartButton } from '../../components/add-to-cart-button'

const formatPrice = (price?: number | null) => {
	if (!price) return null

	return new Intl.NumberFormat('ru-RU', {
		style: 'currency',
		currency: 'RUB',
		maximumFractionDigits: 0,
	}).format(price)
}

export const FeaturedProducts = ({
	heading,
	description,
	products,
	button,
}: FeaturedProductsBlock) => {
	const resolvedProducts = products.filter(
		(product): product is Product => typeof product === 'object',
	)

	const renderHeading = (heading: string, accentWord?: string | null) => {
		if (!accentWord || !heading.includes(accentWord)) {
			return heading
		}

		const [before, after] = heading.split(accentWord)

		return (
			<>
				{before}
				<span className='text-[#8D7963]'>{accentWord}</span>
				{after}
			</>
		)
	}

	return (
		<section className='mx-auto flex w-[calc(100%-24px)] max-w-[1120px] flex-col gap-10 py-14 sm:w-[calc(100%-32px)] sm:py-16 lg:flex-row lg:gap-8 lg:py-20'>
			<div className='w-full lg:max-w-[276px]'>
				<h2 className='text-[27px] leading-[31px] font-bold tracking-[-0.05px] text-foreground-heading'>
					{renderHeading(heading, 'новинки')}
				</h2>

				<p className='mt-2 text-sm leading-[21px] text-foreground'>
					{description}
				</p>

				<Button asChild className='mt-7'>
					<Link href={button.href}>{button.label}</Link>
				</Button>
			</div>

			<div className='grid flex-1 grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3'>
				{resolvedProducts.map(product => {
					const image =
						typeof product.image === 'object' ? (product.image as Media) : null

					return (
						<article
							key={product.id}
							className='relative pt-8 text-center sm:pt-10'
						>
							<div className='rounded-[18px] bg-[#efebe2] px-6 pb-6 pt-[118px] sm:px-8 sm:pt-[150px]'>
								{image?.url && (
									<Image
										src={image.url}
										alt={image.alt}
										width={262}
										height={262}
										className='absolute left-1/2 -top-1/2 h-[190px] w-full max-w-[220px] -translate-x-1/2 translate-y-1/2 object-contain sm:h-[230px] sm:max-w-[262px]'
									/>
								)}

								<h3 className='mt-3 text-sm font-extrabold leading-[21px] text-foreground'>
									{product.title}
								</h3>

								{formatPrice(product.priceInRUB) && (
									<p className='mt-1 text-sm text-foreground/80 pb-5'>
										{formatPrice(product.priceInRUB)}
									</p>
								)}

								<div className='absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2'>
									<AddToCartButton productId={product.id} />
								</div>
							</div>
						</article>
					)
				})}
			</div>
		</section>
	)
}
