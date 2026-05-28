'use client'

import { useState } from 'react'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'

import { Button } from '@/components/ui/button'
import { useCartUIStore } from '../store/cart-ui-store'

type Props = {
	productId: number
	quantity?: number
	className?: string
}

export const AddToCartButton = ({
	productId,
	quantity = 1,
	className,
}: Props) => {
	const { addItem, isLoading } = useCart()

	const openCart = useCartUIStore(state => state.openCart)
	const [isAdding, setIsAdding] = useState(false)

	const handleAddToCart = async (
		event: React.MouseEvent<HTMLButtonElement>,
	) => {
		event.preventDefault()
		event.stopPropagation()

		setIsAdding(true)

		try {
			await addItem({ product: productId }, quantity)
			openCart()
		} finally {
			setIsAdding(false)
		}
	}

	return (
		<Button
			type='button'
			variant='cart'
			size='cart'
			className={className}
			disabled={isLoading || isAdding}
			onClick={handleAddToCart}
		>
			{isAdding ? 'Добавляем...' : 'В корзину'}
		</Button>
	)
}
