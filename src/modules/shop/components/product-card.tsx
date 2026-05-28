import Image from 'next/image'
import type { Media, Product } from '@/payload-types'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { AddToCartButton } from './add-to-cart-button'

const formatPrice = (price?: number | null) => {
	if (!price) return null

	return new Intl.NumberFormat('ru-RU', {
		style: 'currency',
		currency: 'RUB',
		maximumFractionDigits: 0,
	}).format(price)
}

type Props = {
	product: Product
	variant?: 'default' | 'compact'
}

export const ProductCard = ({ product, variant = 'default' }: Props) => {
	const image =
		typeof product.image === 'object' ? (product.image as Media) : null
	const price = formatPrice(product.priceInRUB)
	const isCompact = variant === 'compact'

	return (
		<Link href={`/shop/${product.slug}`} className='block'>
			<article className='relative flex flex-col text-center'>
				<div
					className={cn(
						'relative z-10 mx-auto flex w-full items-end justify-center',
						isCompact
							? '-mb-20 h-53 max-w-70 sm:-mb-21 sm:h-64'
							: '-mb-21.5 h-47.5 max-w-65.5 sm:-mb-28 sm:h-60',
					)}
				>
					{image?.url && (
						<Image
							src={image.url}
							alt={image.alt}
							width={262}
							height={240}
							className='max-h-full w-full object-contain'
						/>
					)}
				</div>

				<div
					className={cn(
						'relative rounded-[18px] bg-[#efebe2] px-6 pb-6',
						isCompact ? 'pt-24 sm:px-8 sm:pt-28' : 'pt-22 sm:px-8 sm:pt-27',
					)}
				>
					<h3
						className={cn(
							'mt-3 font-extrabold text-foreground',
							isCompact
								? 'min-h-10 text-[16px] leading-5'
								: 'min-h-10.5 text-sm leading-5.25',
						)}
					>
						{product.title}
					</h3>

					{price && (
						<p
							className={cn(
								'mt-1 text-foreground/80',
								isCompact ? 'pb-5 text-[16px]' : 'pb-5 text-sm',
							)}
						>
							{price}
						</p>
					)}

					<div className='absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2'>
						<AddToCartButton productId={product.id} />
					</div>
				</div>
			</article>
		</Link>
	)
}
