'use client'

import Image from 'next/image'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'

import { useCartUIStore } from '../store/cart-ui-store'
import { cn } from '@/lib/utils'

type Props = {
	className?: string
	badgeSize?: 'default' | 'compact'
}

export const CartTriggerButton = ({
	className,
	badgeSize = 'default',
}: Props) => {
	const { cart } = useCart()
	const openCart = useCartUIStore(state => state.openCart)

	const totalQuantity =
		cart?.items?.reduce((sum, item) => sum + Number(item.quantity ?? 0), 0) ?? 0
	const badgeClassName =
		badgeSize === 'compact'
			? '-right-1 -top-1 h-3 min-w-3 px-0.5 text-[8px] ring-2'
			: '-right-1.5 -top-1.5 h-3.5 min-w-3.5 px-1 text-[9px] ring-2'

	return (
		<button
			type='button'
			className={cn(
				'relative inline-flex size-10 shrink-0 items-center justify-center rounded-full text-foreground-heading transition-colors hover:bg-white/70',
				className,
			)}
			aria-label='Открыть корзину'
			onClick={openCart}
		>
			<span className='relative inline-flex'>
				<Image src='/cart.svg' alt='' width={25} height={25} />

				{totalQuantity > 0 && (
					<span
						className={cn(
							'absolute z-20 flex items-center justify-center rounded-full bg-[#322a27] font-bold leading-none text-white ring-white',
							badgeClassName,
						)}
					>
						{totalQuantity > 9 ? '9+' : totalQuantity}
					</span>
				)}
			</span>
		</button>
	)
}
