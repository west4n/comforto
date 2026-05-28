'use client'

import { useState } from 'react'

import { AddToCartButton } from './add-to-cart-button'

type Props = {
	productId: number
}

export const ProductPurchaseControls = ({ productId }: Props) => {
	const [quantity, setQuantity] = useState(1)

	return (
		<div className='mt-8 flex flex-wrap items-center gap-3'>
			<div className='flex items-center rounded-full border border-[#eadbcc] bg-white px-2'>
				<button
					type='button'
					className='px-3 py-2 text-lg'
					aria-label='Уменьшить количество'
					onClick={() => setQuantity(value => Math.max(1, value - 1))}
				>
					-
				</button>

				<span className='min-w-8 text-center text-sm'>{quantity}</span>

				<button
					type='button'
					className='px-3 py-2 text-lg'
					aria-label='Увеличить количество'
					onClick={() => setQuantity(value => Math.max(1, value + 1))}
				>
					+
				</button>
			</div>

			<AddToCartButton productId={productId} quantity={quantity} />
		</div>
	)
}
