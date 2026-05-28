'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart, usePayments } from '@payloadcms/plugin-ecommerce/client/react'

import { Button } from '@/components/ui/button'
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from '@/components/ui/sheet'

import {
	CHECKOUT_DATA_STORAGE_KEY,
	YOOKASSA_PAYMENT_ID_STORAGE_KEY,
	type CheckoutData,
} from '../lib/checkout-storage'

import type { Media, Product } from '@/payload-types'
import { useCartUIStore } from '../store/cart-ui-store'
import { formatPrice } from '../lib/product-helpers'
import { useState } from 'react'

const getProduct = (product: unknown): Product | null => {
	return typeof product === 'object' && product !== null
		? (product as Product)
		: null
}

const getImage = (image: Product['image']): Media | null => {
	return typeof image === 'object' && image !== null ? (image as Media) : null
}

export const CartSheet = () => {
	const {
		cart,
		clearCart,
		decrementItem,
		incrementItem,
		isLoading,
		removeItem,
	} = useCart()
	const { initiatePayment } = usePayments()

	const [checkoutData, setCheckoutData] = useState<CheckoutData>({
		customerEmail: '',
		customerName: '',
		customerPhone: '',
		customerComment: '',
	})

	const updateCheckoutField = (field: keyof CheckoutData, value: string) => {
		setCheckoutData(prev => ({
			...prev,
			[field]: value,
		}))
	}

	const handleCheckout = async () => {
		if (!checkoutData.customerEmail || !checkoutData.customerPhone) {
			return
		}

		sessionStorage.setItem(
			CHECKOUT_DATA_STORAGE_KEY,
			JSON.stringify(checkoutData),
		)

		const response = await initiatePayment('yookassa', {
			additionalData: checkoutData,
		})

		if (
			typeof response === 'object' &&
			response !== null &&
			'confirmationURL' in response &&
			typeof response.confirmationURL === 'string'
		) {
			if ('paymentID' in response && typeof response.paymentID === 'string') {
				sessionStorage.setItem(
					YOOKASSA_PAYMENT_ID_STORAGE_KEY,
					response.paymentID,
				)
			}

			window.location.href = response.confirmationURL
		}
	}

	const isCartOpen = useCartUIStore(state => state.isCartOpen)
	const closeCart = useCartUIStore(state => state.closeCart)

	const items = cart?.items ?? []
	const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)

	return (
		<Sheet open={isCartOpen} onOpenChange={open => !open && closeCart()}>
			<SheetContent className='flex w-full flex-col border-[#eadbcc] bg-background p-0 sm:max-w-[420px]'>
				<SheetHeader className='border-b border-[#eadbcc] px-5 py-5 text-left'>
					<div>
						<SheetTitle className='font-heading text-2xl font-light text-foreground-heading'>
							Корзина
						</SheetTitle>
						<SheetDescription className='mt-1 text-sm text-foreground'>
							{totalQuantity ? `${totalQuantity} товар(а)` : 'Пока пусто'}
						</SheetDescription>
					</div>
				</SheetHeader>

				{items.length === 0 ? (
					<div className='flex flex-1 flex-col items-center justify-center px-6 text-center'>
						<p className='text-sm leading-6 text-foreground'>
							Добавьте товары из каталога, чтобы оформить заказ.
						</p>

						<SheetClose asChild>
							<Button asChild className='mt-5'>
								<Link href='/shop'>В каталог</Link>
							</Button>
						</SheetClose>
					</div>
				) : (
					<>
						<div className='flex-1 overflow-y-auto px-5 py-4'>
							<ul className='space-y-4'>
								{items.map(item => {
									const product = getProduct(item.product)
									const image = product ? getImage(product.image) : null
									const price = product ? formatPrice(product.priceInRUB) : null

									return (
										<li
											key={item.id}
											className='grid grid-cols-[72px_1fr] gap-3 rounded-lg border border-[#eadbcc] bg-white/55 p-3'
										>
											<Link
												href={product?.slug ? `/shop/${product.slug}` : '/shop'}
												className='relative size-[72px] rounded-md bg-[#efebe2'
											>
												{image?.url && (
													<Image
														src={image.url}
														alt={image.alt}
														fill
														className='object-contain p-2'
													/>
												)}
											</Link>

											<div className='min-w-0'>
												<div className='flex items-start justify-between gap-2'>
													<Link
														href={
															product?.slug ? `/shop/${product.slug}` : '/shop'
														}
														className='text-sm font-bold leading-5 text-foreground-heading'
													>
														{product?.title ?? 'Товар'}
													</Link>

													<Button
														type='button'
														variant='ghost'
														size='icon-sm'
														disabled={isLoading}
														aria-label='Удалить товар из корзины'
														onClick={() => removeItem(item.id ?? '')}
													>
														<Trash2 className='size-4' />
													</Button>
												</div>

												{price && (
													<p className='mt-1 text-sm text-foreground'>
														{price}
													</p>
												)}

												<div className='mt-3 flex items-center gap-2'>
													<Button
														type='button'
														variant='outline'
														size='icon-sm'
														disabled={isLoading}
														aria-label='Уменьшить количество'
														onClick={() => decrementItem(item.id ?? '')}
													>
														<Minus className='size-4' />
													</Button>

													<span className='min-w-7 text-center text-sm'>
														{item.quantity}
													</span>

													<Button
														type='button'
														variant='outline'
														size='icon-sm'
														disabled={isLoading}
														aria-label='Увеличить количество'
														onClick={() => incrementItem(item.id ?? '')}
													>
														<Plus className='size-4' />
													</Button>
												</div>
											</div>
										</li>
									)
								})}
							</ul>
						</div>

						<div className='border-t border-[#eadbcc] px-5 py-5'>
							<div className='flex items-center justify-between text-base font-bold text-foreground-heading'>
								<span>Итого</span>
								<span>{formatPrice(cart?.subtotal) ?? '0 ₽'}</span>
							</div>

							<div className='mt-4 grid gap-2'>
								<Button
									type='button'
									className='w-full'
									onClick={handleCheckout}
								>
									Оформить заказ
								</Button>

								<Button
									type='button'
									variant='outline'
									className='w-full'
									disabled={isLoading}
									onClick={() => clearCart()}
								>
									Очистить корзину
								</Button>
							</div>
						</div>
					</>
				)}
			</SheetContent>
		</Sheet>
	)
}
